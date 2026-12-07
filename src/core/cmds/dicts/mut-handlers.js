/**
 * @file Handlers for the SillyTavern slash commands that mutate dicts.
 *
 * @see {@link ./mut-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

// Matches variable shorthands (`@scope`, `.local`, `$global`) — mirrors the varScope syntax of STLibs.
const SHORTHAND = /^[@.$][-_a-zA-Z]+$/;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * STscript CMD `/dict-assign` — Assigns source dicts into a target dict, and returns the mutated dict.
 *
 * The first unnamed argument is resolved from a variable shorthand
 * into a getter and setter function for retrieving and mutating the variable.
 * Literal strings are rejected, since mutations only persist on variables.
 *
 * The target dict is retrieved, and the rest of the
 * unnamed arguments are parsed into values from shorthand/string literals.
 * Every parsed source must resolve to an object.
 *
 * All the parsed sources are then assigned into the target dict with
 * `Object.assign`, and the setter function is used to mutate
 * the target dict's SillyTavern variable.
 *
 * @param {NamedArguments} args - The STscript scope.
 * @param {UnnamedArguments} vals - The target dict followed by the source dicts.
 *
 * @returns {Promise<string>} The mutated dict as a JSON string.
 *
 * @throws {TypeError} if any elements of `vals` are `SlashCommandClosure`.
 * @throws {TypeError} if `vals` does not resolve to an array.
 * @throws {TypeError} if the first unnamed argument is not a variable shorthand.
 * @throws {TypeError} if the first unnamed argument does not resolve to an object.
 * @throws {TypeError} if any source argument does not resolve to an object.
 */
export async function assignHandler(args, vals) {

    if (Array.isArray(vals)) {
        STPALib.STAssert.isStringArray(
            vals,
            extTagger('None of the unnamed args can be closures.'),
        );
    } else {

        throw new TypeError(
            extTagger('Expected at least 2 unnamed arguments.'),
        );
    }

    const target = /** @type {string} */ (vals.shift( ));

    if (!SHORTHAND.test(target)) {
        throw new TypeError(
            extTagger('The first unnamed argument must be a variable shorthand.'),
        );
    }

    const { get, set } = STParse.mutParse(target, args._scope);

    const dict = get( );
    STPALib.STAssert.isObject(
        dict,
        extTagger('The first unnamed argument must be an object.'),
    );

    const sources = vals.map((item) => {
        return STParse.varParse(item, args._scope);
    });
    sources.forEach((source) => {
        STPALib.STAssert.isObject(
            source,
            extTagger('The source arguments must be objects.'),
        );
    });

    Object.assign(dict, ...sources);
    set(dict);

    return JSON.stringify(dict);
}


/**
 * STscript CMD `/dict-set` — Sets a key in a dict to a value, and returns the mutated dict.
 *
 * The `key` named argument is resolved from a literal string into the key to write.
 * The `value` named argument is resolved from either a
 * variable shorthand or a literal string into the value to write.
 *
 * The unnamed argument is resolved from a variable shorthand
 * into a getter and setter function for retrieving and mutating the variable.
 * Literal strings are rejected, since mutations only persist on variables.
 *
 * The dict is retrieved, the key is written, and the setter function is used
 * to mutate the dict's SillyTavern variable.
 *
 * @param {NamedArguments} args - The key and value arguments, and the STscript scope.
 * @param {UnnamedArguments} val - The dict to set the key in. Must be a variable shorthand.
 *
 * @returns {Promise<string>} The mutated dict as a JSON string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if the `key` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `value` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` is not a variable shorthand.
 * @throws {TypeError} if `val` does not resolve to an object.
 */
export async function setHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.key,
        extTagger('The \'key\' argument can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.value,
        extTagger('The \'value\' argument can not be a closure.'),
    );

    if (!SHORTHAND.test(val)) {
        throw new TypeError(
            extTagger('The unnamed argument must be a variable shorthand.'),
        );
    }

    const key = /** @type {string | number} */ (STParse.parse(args.key));
    const value = STParse.varParse(args.value, args._scope);

    const { get, set } = STParse.mutParse(val, args._scope);

    const dict = /** @type {Record<string, unknown>} */ (get( ));
    STPALib.STAssert.isObject(
        dict,
        extTagger('The unnamed argument must be an object.'),
    );

    dict[key] = value;
    set(dict);

    return JSON.stringify(dict);
}


/**
 * STscript CMD `/dict-delete` — Deletes a key from a dict, and returns the removed value.
 *
 * The `key` named argument is resolved from a literal string into the key to remove.
 *
 * The unnamed argument is resolved from a variable shorthand
 * into a getter and setter function for retrieving and mutating the variable.
 * Literal strings are rejected, since mutations only persist on variables.
 *
 * The dict is retrieved, the key is removed, and the setter function is used
 * to mutate the dict's SillyTavern variable. The removed value is returned as a string.
 *
 * @param {NamedArguments} args - The key argument, and the STscript scope.
 * @param {UnnamedArguments} val - The dict to delete the key from. Must be a variable shorthand.
 *
 * @returns {Promise<string>} The removed value as a string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if the `key` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` is not a variable shorthand.
 * @throws {TypeError} if `val` does not resolve to an object.
 */
export async function deleteHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.key,
        extTagger('The \'key\' argument can not be a closure.'),
    );

    if (!SHORTHAND.test(val)) {
        throw new TypeError(
            extTagger('The unnamed argument must be a variable shorthand.'),
        );
    }

    const key = /** @type {string | number} */ (STParse.parse(args.key));

    const { get, set } = STParse.mutParse(val, args._scope);

    const dict = /** @type {Record<string, unknown>} */ (get( ));
    STPALib.STAssert.isObject(
        dict,
        extTagger('The unnamed argument must be an object.'),
    );

    const removed = dict[key];
    delete dict[key];
    set(dict);

    return typeof removed === 'string'
        ? removed
        : String(removed);
}


/**
 * STscript CMD `/dict-clear` — Empties a dict in place, and returns the empty dict.
 *
 * The unnamed argument is resolved from a variable shorthand
 * into a getter and setter function for retrieving and mutating the variable.
 * Literal strings are rejected, since mutations only persist on variables.
 *
 * The dict is retrieved, every key is deleted in place,
 * and the setter function is used to mutate the dict's SillyTavern variable.
 *
 * @param {NamedArguments} args - The STscript scope.
 * @param {UnnamedArguments} val - The dict to clear. Must be a variable shorthand.
 *
 * @returns {Promise<string>} The emptied dict as a JSON string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` is not a variable shorthand.
 * @throws {TypeError} if `val` does not resolve to an object.
 */
export async function clearHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    if (!SHORTHAND.test(val)) {
        throw new TypeError(
            extTagger('The unnamed argument must be a variable shorthand.'),
        );
    }

    const { get, set } = STParse.mutParse(val, args._scope);

    const dict = /** @type {Record<string, unknown>} */ (get( ));
    STPALib.STAssert.isObject(
        dict,
        extTagger('The unnamed argument must be an object.'),
    );

    for (const key of Object.keys(dict)) {
        delete dict[key];
    }
    set(dict);

    return JSON.stringify(dict);
}
