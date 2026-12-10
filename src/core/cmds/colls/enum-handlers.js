/**
 * @file Handlers for the SillyTavern slash commands that enumerate and iterate collections.
 *
 * @see {@link ./enum-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';
import { scopeBreaker, closureArgHandler } from '../../../utils/closures.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * STscript CMD `/coll-entries` — Gets the [key, value] entries of a collection.
 *
 * The `val` unnamed argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary. The entries pair each
 * value with its list index or dictionary key.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The collection to get the entries from.
 *
 * @returns {Promise<string>} The entries as a JSON string of [key, value] tuples.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to a list or a dictionary.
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
 * STscript CMD `/coll-keys` — Gets the indices or keys of a collection.
 *
 * The `val` unnamed argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary. A list yields its
 * indices, and a dictionary its keys.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The collection to get the keys from.
 *
 * @returns {Promise<string>} The indices or keys as a JSON string.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to a list or a dictionary.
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
 * STscript CMD `/coll-values` — Gets the values of a collection.
 *
 * The `val` unnamed argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The collection to get the values from.
 *
 * @returns {Promise<string>} The values as a JSON string.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to a list or a dictionary.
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
 * STscript CMD `/coll-forEach` — Runs a closure for each entry in a collection.
 *
 * The `coll` named argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary, and is iterated over.
 * The closure receives the current value, its key, and the full collection
 * in that order.
 *
 * The previous pipe value is returned; a break or an abort stops the
 * iteration early.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to execute for each item.
 *
 * @returns {Promise<string>} The previous pipe value.
 *
 * @throws {TypeError} if `args.coll` is a closure.
 * @throws {TypeError} if `args.coll` does not resolve to a list or a dictionary.
 * @throws {TypeError} if `val` is not a closure.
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
