/**
 * @file Handlers for the SillyTavern slash commands that test predicates on collections.
 *
 * @see {@link ./predi-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';
import { scopeBreaker, closureArgHandler } from '../../../utils/closures.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * STscript CMD `/coll-every` — Checks if every value in a collection passes a closure.
 *
 * The `coll` named argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary, and is iterated over.
 * The closure receives the current value, its key, and the full collection
 * in that order, and its return value is parsed into a boolean.
 *
 * The result is returned as the string `'true'` or `'false'`; an empty
 * collection returns `'true'`. A break or an abort returns the previous
 * pipe value instead.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to test with.
 *
 * @returns {Promise<string>} Whether every value passed the closure, as a string.
 *
 * @throws {TypeError} if `args.coll` is a closure.
 * @throws {TypeError} if `args.coll` does not resolve to a list or a dictionary.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function everyHandler(args, val) {

    STPALib.STAssert.isString(
        args.coll,
        extTagger('The "coll" argument can not be a closure.'),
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

    let is_every = true;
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
        if (!item_passed) {
            is_every = false;
            break;
        }
    }

    return is_every.toString( );
}


/**
 * STscript CMD `/coll-some` — Checks if any value in a collection passes a closure.
 *
 * The `coll` named argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary, and is iterated over.
 * The closure receives the current value, its key, and the full collection
 * in that order, and its return value is parsed into a boolean.
 *
 * The result is returned as the string `'true'` or `'false'`; an empty
 * collection returns `'false'`. A break or an abort returns the previous
 * pipe value instead.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to test with.
 *
 * @returns {Promise<string>} Whether any value passed the closure, as a string.
 *
 * @throws {TypeError} if `args.coll` is a closure.
 * @throws {TypeError} if `args.coll` does not resolve to a list or a dictionary.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function someHandler(args, val) {

    STPALib.STAssert.isString(
        args.coll,
        extTagger('The "coll" argument can not be a closure.'),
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

    let is_some = false;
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
            is_some = true;
            break;
        }
    }

    return is_some.toString( );
}
