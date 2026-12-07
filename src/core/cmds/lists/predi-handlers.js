/**
 * @file Handlers for the SillyTavern slash commands that test predicates on lists.
 *
 * @see {@link ./predi-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

const {
    SlashCommandNamedArgumentAssignment,
    SlashCommandBreakController,
} = await getUnstableContext.category('$SlashCommand/Closures');

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */

/**
 * STscript CMD `/list-includes` — Checks if a value is in a list.
 *
 * The `includes` named argument is resolved from a literal string into a value to search for.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The result is returned as a string.
 *
 * @param {NamedArguments} args - The search argument and the STscript scope.
 * @param {UnnamedArguments} val - The list to search in.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `args.includes` is a closure.
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function includesHandler(args, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.includes,
        extTagger('The \'includes\' argument can not be a closure.'),
    );

    const includes = STParse.parse(args.includes);
    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The unnamed arg must be an array.'),
    );

    return list.includes(includes).toString( );
}


/**
 * STscript CMD `/list-isArray` — Checks if a value is an array.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into the appropriate datatype.
 *
 * `val` is checked if it is an array and the result is returned as a string.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The value to check.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 */
export async function isArrayHandler(scope, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, scope._scope);

    return Array.isArray(parsed_list).toString( );
}


/**
 * STscript CMD `/list-every` — Checks if every item in a list passes a closure.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list is iterated over, and the closure is executed for each item.
 * The closure receives the current item, its index, and the full list as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed into a boolean.
 *
 * Iteration stops at the first item that fails the check; an empty list
 * always passes. If the closure hits a break or the script is aborted,
 * the previous pipe value is returned instead.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to test each item with.
 *
 * @returns {Promise<string>} Whether every item passed, as a string.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function everyHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const list = STParse.varParse(args.list, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The \'list\' argument must be an array.'),
    );

    const closure = val;
    if (closure.argumentList.length === 0) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'item';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 1) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'index';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 2) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'list';
        closure.argumentList.push(arg);
    }

    if (closure.argumentList.length > 0) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[0].name;
        closure.providedArgumentList[0] = ass;
    }
    if (closure.argumentList.length > 1) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[1].name;
        closure.providedArgumentList[1] = ass;
    }
    if (closure.argumentList.length > 2) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[2].name;
        closure.providedArgumentList[2] = ass;
    }

    const iter = list.entries( );

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(list);
    }

    let is_every = true;
    for (const [index, item] of iter) {
        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof item === 'string'
                ? item
                : JSON.stringify(item);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = index.toString( );
        }

        closure.breakController = new SlashCommandBreakController( );

        // eslint-disable-next-line no-await-in-loop
        const result = await closure.execute( );

        if (result.isAborted || result.isBreak) return args._scope.pipe;

        const item_passed = STParse.toBoolean(result.pipe);
        if (!item_passed) {
            is_every = false;
            break;
        }
    }

    return is_every.toString( );
}


/**
 * STscript CMD `/list-some` — Checks if at least one item in a list passes a closure.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list is iterated over, and the closure is executed for each item.
 * The closure receives the current item, its index, and the full list as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed into a boolean.
 *
 * Iteration stops at the first item that passes the check; an empty list
 * never passes. If the closure hits a break or the script is aborted,
 * the previous pipe value is returned instead.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to test each item with.
 *
 * @returns {Promise<string>} Whether at least one item passed, as a string.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function someHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const list = STParse.varParse(args.list, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The \'list\' argument must be an array.'),
    );

    const closure = val;
    if (closure.argumentList.length === 0) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'item';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 1) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'index';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 2) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'list';
        closure.argumentList.push(arg);
    }

    if (closure.argumentList.length > 0) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[0].name;
        closure.providedArgumentList[0] = ass;
    }
    if (closure.argumentList.length > 1) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[1].name;
        closure.providedArgumentList[1] = ass;
    }
    if (closure.argumentList.length > 2) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[2].name;
        closure.providedArgumentList[2] = ass;
    }

    const iter = list.entries( );

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(list);
    }

    let is_some = false;
    for (const [index, item] of iter) {
        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof item === 'string'
                ? item
                : JSON.stringify(item);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = index.toString( );
        }

        closure.breakController = new SlashCommandBreakController( );

        // eslint-disable-next-line no-await-in-loop
        const result = await closure.execute( );

        if (result.isAborted || result.isBreak) return args._scope.pipe;

        const item_passed = STParse.toBoolean(result.pipe);
        if (item_passed) {
            is_some = true;
            break;
        }
    }

    return is_some.toString( );
}
