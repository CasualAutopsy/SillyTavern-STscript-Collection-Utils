/**
 * @file Handlers for the SillyTavern slash commands that enumerate lists.
 *
 * @see {@link ./enum-cmds.js} - Where these handlers are used to register the slash commands.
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
 * STscript CMD `/list-entries` — Enumerates a list as JSON `[index, value]` pairs.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string
 * before being enumerated into a list of index and value pairs before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The list to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified list entries.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function entriesHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, scope._scope);
    STPALib.STAssert.isArray(
        parsed_list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(parsed_list.entries( ).toArray( ));
}


/**
 * STscript CMD `/list-keys` — Enumerates a list as JSON index list.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string
 * before being enumerated into a list of indices before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The list to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified list indices.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function keysHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, scope._scope);
    STPALib.STAssert.isArray(
        parsed_list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(parsed_list.keys( ).toArray( ));
}


/**
 * STscript CMD `/list-values` — Enumerates a list as JSON value list.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string
 * before being enumerated into a list of values before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The list to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified list values.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function valuesHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, scope._scope);
    STPALib.STAssert.isArray(
        parsed_list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(parsed_list.values( ).toArray( ));
}


/**
 * STscript CMD `/list-forEach` — Executes a closure for each item in a list.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list is iterated over, and the closure is executed for each item.
 * The closure receives the current item, its index, and the full list as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is ignored.
 *
 * Iteration stops early if the closure hits a break or the script is aborted.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to execute for each item.
 *
 * @returns {Promise<string>} The previous pipe value.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function forEachHandler(args, val) {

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

        if (result.isAborted || result.isBreak) break;
    }

    return args._scope.pipe;
}
