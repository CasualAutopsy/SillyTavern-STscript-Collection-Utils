/**
 * @file Handlers for the SillyTavern slash commands that transform collections.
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
 * STscript CMD `/coll-map` — Maps a collection with a closure, returning a list of the mapped items.
 *
 * The `coll` named argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary, and is iterated over.
 * The closure receives the current value, its key, and the full collection
 * in that order, and its return value is parsed into the mapped item.
 *
 * The mapped list is returned as a JSON string. A break returns the
 * previous pipe value instead; an abort returns the items mapped so far.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to map with.
 *
 * @returns {Promise<string>} The mapped list as a JSON string or the previous pipe value.
 *
 * @throws {TypeError} if `args.coll` is a closure.
 * @throws {TypeError} if `args.coll` does not resolve to a list or a dictionary.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function mapHandler(args, val) {

    STPALib.STAssert.isString(
        args.coll,
        extTagger('The \'coll\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const coll = STParse.varParse(args.coll, args._scope);
    if (typeof coll !== 'object' || coll === null)
        throw new TypeError(extTagger('The "coll" argument must be a list or a dictionary.'));


    const closure = closureArgHandler(val, 'value', 'key', 'coll');

    let iter;
    if (Array.isArray(coll)) {
        iter = coll.entries( ).toArray( );
    } else {
        iter = Object.entries(coll);
    }

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(coll);
    }

    let closure_break = false;
    const mapped_list = [ ];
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

        if (result.isAborted) break;
        if (result.isBreak) {
            closure_break = true;
            break;
        }

        const mapped_item = STParse.parse(result.pipe);
        mapped_list.push(mapped_item);
    }

    if (closure_break) {
        return args._scope.pipe;
    }

    return JSON.stringify(mapped_list);
}

/**
 * STscript CMD `/coll-reduce` — Reduces a collection to a single value using a closure.
 *
 * The `coll` named argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary. The optional `initial`
 * named argument is resolved the same way into the accumulator's starting
 * value; without it, the first entry seeds the accumulator, and an empty
 * collection throws.
 *
 * The closure receives the accumulator, the current value, its key, and
 * the full collection in that order, and its return value becomes the
 * next accumulator value. The reduced value is returned as a string.
 * A break returns the previous pipe value; an abort returns the
 * accumulator so far.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to reduce with.
 *
 * @returns {Promise<string>} The reduced value or the previous pipe value.
 *
 * @throws {TypeError} if `args.coll` is a closure.
 * @throws {TypeError} if `args.initial` is a closure.
 * @throws {TypeError} if `args.coll` does not resolve to a list or a dictionary.
 * @throws {TypeError} if `val` is not a closure.
 * @throws {Error} if the collection is empty and `initial` was not provided.
 */
export async function reduceHandler(args, val) {

    STPALib.STAssert.isString(
        args.coll,
        extTagger('The \'coll\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const coll = STParse.varParse(args.coll, args._scope);
    if (typeof coll !== 'object' || coll === null)
        throw new TypeError(extTagger('The "coll" argument must be a list or a dictionary.'));

    let iter;
    if (Array.isArray(coll)) {
        iter = coll.entries( ).toArray( );
    } else {
        iter = Object.entries(coll);
    }

    let acc;
    let start_index = 0;
    if (args.initial !== undefined) {
        STPALib.STAssert.isString(
            args.initial,
            extTagger('The \'initial\' argument can not be a closure.'),
        );

        acc = STParse.parse(args.initial);
    } else {
        if (iter.length === 0) {
            throw new Error(extTagger('Can not reduce an empty list without an initial value.'));
        }

        acc = iter[0][1];
        start_index = 1;
    }

    const closure = closureArgHandler(val, 'acc', 'value', 'key', 'coll');

    if (closure.argumentList.length > 3) {
        closure.providedArgumentList[3].value = JSON.stringify(coll);
    }

    let closure_break = false;
    for (let index = start_index; index < iter.length; index++) {
        const [entry_key, value] = iter[index];

        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof acc === 'string'
                ? acc
                : JSON.stringify(acc);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = typeof value === 'string'
                ? value
                : JSON.stringify(value);
        }
        if (closure.argumentList.length > 2) {
            closure.providedArgumentList[2].value = typeof entry_key === 'string'
                ? entry_key
                : entry_key.toString( );
        }

        closure.breakController = scopeBreaker( );

        // eslint-disable-next-line no-await-in-loop
        const result = await closure.execute( );

        if (result.isAborted) break;
        if (result.isBreak) {
            closure_break = true;
            break;
        }

        acc = STParse.parse(result.pipe);
    }

    if (closure_break) {
        return args._scope.pipe;
    }

    return typeof acc === 'string'
        ? acc
        : JSON.stringify(acc);
}
