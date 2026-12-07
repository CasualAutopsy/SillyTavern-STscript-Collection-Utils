/**
 * @file Handlers for the SillyTavern slash commands that search lists.
 *
 * @see {@link ./search-cmds.js} - Where these handlers are used to register the slash commands.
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
 * STscript CMD `/list-at` — Gets an item from a list by index.
 *
 * The `index` named argument is resolved from a literal string into an integer.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The item at the given index is returned as a string.
 *
 * @param {NamedArguments} args - The index argument and the STscript scope.
 * @param {UnnamedArguments} val - The list to get the item from.
 *
 * @returns {Promise<string>} The item at the given index as a string.
 *
 * @throws {TypeError} if `args.index` is a closure.
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 * @throws {Error} if the index is out of bounds.
 */
export async function atHandler(args, val) {
    STPALib.STAssert.isString(
        args.index,
        extTagger('The \'index\' argument can not be a closure.'),
    );
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const index = STParse.toInteger(args.index);
    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The value must be an array.'),
    );


    if (index >= list.length) {
        throw new Error(extTagger('Index is out of bounds.'));
    }

    const item = list.at(index);

    return typeof item === 'string'
        ? item
        : JSON.stringify(item);
}

/**
 * STscript CMD `/list-indexOf` — Gets the index of an item in a list.
 *
 * The `search` named argument is resolved from a literal string into a value to search for.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * if a boolean value is passed to the `last` argument,
 * the last occurrence of the item's index is returned.
 *
 * The index of the item is returned as a string.
 *
 * @param {NamedArguments} args - The search argument and the STscript scope.
 * @param {UnnamedArguments} val - The list to search in.
 *
 * @returns {Promise<string>} The index of the item as a string.
 *
 * @throws {TypeError} if `args.search` is a closure.
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function indexOfHandler(args, val) {
    STPALib.STAssert.isString(
        args.search,
        extTagger('The \'search\' argument can not be a closure.'),
    );
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    let find_last = false;
    if (args.last !== undefined) {
        STPALib.STAssert.isString(
            args.last,
            extTagger('The \'last\' argument can not be a closure.'),
        );

        find_last = STParse.toBoolean(args.last);
    }

    const search = STParse.parse(args.search);
    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The value must be an array.'),
    );

    const index = find_last
        ? list.lastIndexOf(search)
        : list.indexOf(search);

    return index.toString( );
}

/**
 * STscript CMD `/list-find` — Gets the first item in a list that passes a closure.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list is iterated over, and the closure is executed for each item.
 * The closure receives the current item, its index, and the full list as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed into a boolean.
 *
 * if a boolean value is passed to the `last` argument, the list is
 * iterated from the end and the last matching item is returned instead.
 *
 * Iteration stops at the first item that passes the check. If the closure
 * hits a break or the script is aborted, the previous pipe value is
 * returned instead.
 *
 * The item is returned as a string.
 * an empty string is returned if no item in the list matched the closure.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to test each item with.
 *
 * @returns {Promise<string>} The found item as a string.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.last` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function findHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    let find_last = false;
    if (args.last !== undefined) {
        STPALib.STAssert.isString(
            args.last,
            extTagger('The \'last\' argument can not be a closure.'),
        );

        find_last = STParse.toBoolean(args.last);
    }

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

    const iter = find_last
        ? Array.from(list.entries( )).reverse( )
        : list.entries( );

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

        if (result.isAborted || result.isBreak) return args._scope.pipe;

        const item_passed = STParse.toBoolean(result.pipe);
        if (item_passed) {
            return typeof item === 'string'
                ? item
                : JSON.stringify(item);
        }
    }

    return '';
}

/**
 * STscript CMD `/list-findIndex` — Gets the index of the first item in a list that passes a closure.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list is iterated over, and the closure is executed for each item.
 * The closure receives the current item, its index, and the full list as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed into a boolean.
 *
 * if a boolean value is passed to the `last` argument, the list is
 * iterated from the end and the index of the last matching item is
 * returned instead.
 *
 * Iteration stops at the first item that passes the check. If the closure
 * hits a break or the script is aborted, the previous pipe value is
 * returned instead.
 *
 * The index of the item is returned as a string.
 * `-1` is returned if no item in the list matched the closure.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to test each item with.
 *
 * @returns {Promise<string>} The index of the item as a string.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.last` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function findIndexHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    let find_last = false;
    if (args.last !== undefined) {
        STPALib.STAssert.isString(
            args.last,
            extTagger('The \'last\' argument can not be a closure.'),
        );

        find_last = STParse.toBoolean(args.last);
    }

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

    const iter = find_last
        ? Array.from(list.entries( )).reverse( )
        : list.entries( );

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(list);
    }

    let found_index = -1;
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
            found_index = index;
            break;
        }
    }

    return found_index.toString( );
}
