/**
 * @file Handlers for the SillyTavern slash commands that enumerate collections.
 */

import { extTagger } from '../../../utils/logging.js';
import { scopeBreaker, closureArgHandler } from '../../../utils/closures.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * Enumerates a collection — a list or a dict — as JSON `[index, value]` pairs.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string,
 * then enumerated into a list of index and value pairs when it resolves to a list,
 * or key and value pairs when it resolves to a dict, before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The collection to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified collection entries.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array or an object.
 */
export async function entriesHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_coll = STParse.varParse(val, scope._scope);

    if (Array.isArray(parsed_coll)) {
        return JSON.stringify(parsed_coll.entries( ).toArray( ));
    }

    STPALib.STAssert.isObject(
        parsed_coll,
        extTagger('The value must be an array or an object.'),
    );

    return JSON.stringify(Object.entries(parsed_coll));
}


/**
 * Enumerates a collection — a list or a dict — as a JSON index or key list.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string,
 * then enumerated into a list of indices when it resolves to a list,
 * or keys when it resolves to a dict, before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The collection to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified collection keys.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array or an object.
 */
export async function keysHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_coll = STParse.varParse(val, scope._scope);

    if (Array.isArray(parsed_coll)) {
        return JSON.stringify(parsed_coll.keys( ).toArray( ));
    }

    STPALib.STAssert.isObject(
        parsed_coll,
        extTagger('The value must be an array or an object.'),
    );

    return JSON.stringify(Object.keys(parsed_coll));
}


/**
 * Enumerates a collection — a list or a dict — as a JSON value list.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string,
 * then enumerated into a list of values before being stringified,
 * regardless of whether it resolves to a list or a dict.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The collection to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified collection values.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array or an object.
 */
export async function valuesHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_coll = STParse.varParse(val, scope._scope);

    if (Array.isArray(parsed_coll)) {
        return JSON.stringify(parsed_coll.values( ).toArray( ));
    }

    STPALib.STAssert.isObject(
        parsed_coll,
        extTagger('The value must be an array or an object.'),
    );

    return JSON.stringify(Object.values(parsed_coll));
}

/**
 * @param {NamedArguments} args
 * @param {UnnamedArguments} val
 *
 * @returns {Promise<string>}
 */
export async function forEachHandler(args, val) {

    STPALib.STAssert.isString(
        args.coll,
        extTagger('The \'list\' argument can not be a closure.'),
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

        if (result.isAborted || result.isBreak) break;
    }

    return args._scope.pipe;
}
