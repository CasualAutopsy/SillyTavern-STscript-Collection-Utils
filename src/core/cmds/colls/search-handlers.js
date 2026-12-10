
import { extTagger } from '../../../utils/logging.js';
import { scopeBreaker, closureArgHandler } from '../../../utils/closures.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * Gets an item from a collection — a list or a dict — by index or key.
 *
 * The `index` named argument is resolved from a literal string into
 * an integer, a string, or an array of either; a single value is
 * wrapped into a one-element path. The path is walked from left to
 * right, where an integer steps into a list and a string steps into
 * a dict.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into a list or a dict.
 *
 * The item is returned as a string — raw strings pass through,
 * everything else is stringified. When a step cannot be taken
 * against the value at that point, an empty string is returned.
 *
 * @param {NamedArguments} args - The index argument and the STscript scope.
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
 * @param {NamedArguments} args
 * @param {UnnamedArguments} val
 *
 * @returns {Promise<string>}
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
