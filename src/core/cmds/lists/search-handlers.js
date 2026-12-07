/**
 * @file Handlers for the SillyTavern slash commands that search lists.
 *
 * @see {@link ./search-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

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
