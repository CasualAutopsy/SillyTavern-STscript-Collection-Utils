/**
 * @file Handlers for the SillyTavern slash commands that transform dicts.
 *
 * @see {@link ./trans-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';
import { scopeBreaker, closureArgHandler } from '../../../utils/closures.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * STscript CMD `/dict-fromEntries` — Builds a new dict from [key, value] pairs.
 *
 * The unnamed argument is resolved from either a
 * variable shorthand or a literal string into a list of pairs.
 * Every entry must be a two-element array; malformed entries are rejected.
 *
 * The pairs are collected into a fresh dict with `Object.fromEntries`;
 * the input list is not modified.
 *
 * @param {NamedArguments} args - The STscript scope.
 * @param {UnnamedArguments} val - The [key, value] pairs to build the dict from.
 *
 * @returns {Promise<string>} The new dict as a JSON string.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 * @throws {TypeError} if any entry is not a [key, value] pair.
 */
export async function fromEntriesHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const pairs = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        pairs,
        extTagger('The value must be an array.'),
    );

    pairs.forEach((entry) => {
        STPALib.STAssert.isArray(
            entry,
            extTagger('Each entry must be a [key, value] pair.'),
        );

        if (entry.length !== 2) {
            throw new TypeError(
                extTagger('Each entry must be a [key, value] pair.'),
            );
        }
    });

    const dict = Object.fromEntries(pairs);

    return JSON.stringify(dict);
}


/**
 * STscript CMD `/dict-groupBy` — Groups list items by a closure-computed key.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list is iterated over, and the closure is executed for each item.
 * The closure receives the current item and its index as arguments,
 * in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed and coerced into
 * the group key, mirroring `Object.groupBy`.
 *
 * The items are collected into a fresh dict whose keys are the group keys
 * and whose values are the arrays of grouped items; the input list is not modified.
 *
 * If the group command hits a break, it returns the previous pipe value
 * instead of the grouped dict.
 *
 * @param {NamedArguments} args - The list argument and the STscript scope.
 * @param {UnnamedArguments} val - The closure to compute the group keys with.
 *
 * @returns {Promise<string>} The grouped dict as a JSON string or the previous pipe value.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function groupByHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const items = STParse.varParse(args.list, args._scope);
    STPALib.STAssert.isArray(
        items,
        extTagger('The \'list\' argument must be an array.'),
    );

    const closure = closureArgHandler(val, 'item', 'index', 'list');

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(items);
    }

    let closure_break = false;
    /** @type {Record<string, unknown[]>} */
    const grouped = { };
    for (let i = 0; i < items.length; i++) {
        const item = items[i];

        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof item === 'string'
                ? item
                : JSON.stringify(item);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = String(i);
        }

        closure.breakController = scopeBreaker( );

        // eslint-disable-next-line no-await-in-loop
        const result = await closure.execute( );

        if (result.isAborted) break;
        if (result.isBreak) {
            closure_break = true;
            break;
        }

        const group_key = String(STParse.parse(result.pipe));
        if (!Object.hasOwn(grouped, group_key)) {
            grouped[group_key] = [ ];
        }
        grouped[group_key].push(item);
    }

    if (closure_break) {
        return args._scope.pipe;
    }

    return JSON.stringify(grouped);
}
