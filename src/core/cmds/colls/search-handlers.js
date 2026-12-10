/**
 * @file Handlers for the SillyTavern slash commands that search collections.
 *
 * @see {@link ./search-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';
import { scopeBreaker, closureArgHandler } from '../../../utils/closures.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * STscript CMD `/coll-at` — Gets the item at the given index or key in a collection.
 *
 * The `index` named argument is resolved from a literal string into a
 * number, a string, or a list of numbers and strings, and `val` from
 * either a variable shorthand or a literal string into a list or a
 * dictionary. The collection is walked step by step: each number
 * indexes into a list, and each string looks up a key in a dictionary.
 *
 * The item is returned as a string: a string item as-is, anything else
 * as a JSON string. An empty string is returned if a step of the walk
 * does not match the collection.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The collection to get the item from.
 *
 * @returns {Promise<string>} The item at the given index or key as a string.
 *
 * @throws {TypeError} if `args.index` is a closure.
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to a list or a dictionary.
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

    const index = STParse.parse(args.index);

    /** @type {unknown[]} */
    let index_list = [ ];
    if (!Array.isArray(index)) {
        index_list.push(index);
    } else {
        index_list = index;
    }

    const coll = STParse.varParse(val, args._scope);
    if (typeof coll !== 'object' || coll === null)
        throw new TypeError(extTagger('The unnamed argument must be a list or a dictionary.'));

    /** @type {unknown} */
    let result = /** @type {Record<string, unknown>|unknown[]} */(coll);
    while (index_list.length > 0) {
        const ci = index_list.shift( );

        if (Array.isArray(result) && typeof ci === 'number') {

            result = result.slice(ci)[0];

        } else if (typeof result === 'object' && result !== null && typeof ci === 'string') {

            result = /** @type {Record<string, unknown>} */(result)[ci];

        } else {

            return '';
        }
    }

    return typeof result === 'string'
        ? result
        : JSON.stringify(result);
}

/**
 * STscript CMD `/coll-find` — Finds the first item in a collection that passes a closure.
 *
 * The `coll` named argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary, and is iterated over,
 * from the end if `last` is true. The closure receives the current value,
 * its key, and the full collection in that order, and its return value is
 * parsed into a boolean.
 *
 * Iteration stops at the first passing item; a break or an abort returns
 * the previous pipe value instead. The found value is returned as a
 * string, or an empty string if nothing matched.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to search with.
 *
 * @returns {Promise<string>} The found value as a string.
 *
 * @throws {TypeError} if `args.coll` is a closure.
 * @throws {TypeError} if `args.last` is a closure.
 * @throws {TypeError} if `args.coll` does not resolve to a list or a dictionary.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function findHandler(args, val) {

    STPALib.STAssert.isString(
        args.coll,
        extTagger('The "coll" argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    let find_last = false;
    if (args.last !== undefined) {
        STPALib.STAssert.isString(
            args.last,
            extTagger('The "last" argument can not be a closure.'),
        );

        find_last = STParse.toBoolean(args.last);
    }

    const coll = STParse.varParse(args.coll, args._scope);
    if (typeof coll !== 'object' || coll === null)
        throw new TypeError(extTagger('The "coll" argument must be a list or a dictionary.'));


    const closure = closureArgHandler(val, 'value', 'key', 'coll');

    let iter;
    if (Array.isArray(coll)) {
        iter = find_last
            ? coll.entries( ).toArray( ).toReversed( )
            : coll.entries( ).toArray( );
    } else {
        iter = Object.entries(coll);
    }

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(coll);
    }

    for (const [key, value] of iter) {
        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof value === 'string'
                ? value
                : JSON.stringify(value);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = typeof key === 'string'
                ? key
                : key.toString( );
        }

        closure.breakController = scopeBreaker( );

        // eslint-disable-next-line no-await-in-loop
        const result = await closure.execute( );

        if (result.isAborted || result.isBreak) return args._scope.pipe;

        const item_passed = STParse.toBoolean(result.pipe);
        if (item_passed) {
            return typeof value === 'string'
                ? value
                : JSON.stringify(value);
        }
    }

    return '';
}
