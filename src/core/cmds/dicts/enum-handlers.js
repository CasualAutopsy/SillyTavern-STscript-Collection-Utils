/**
 * @file Handlers for the SillyTavern slash commands that enumerate dicts.
 *
 * @see {@link ./enum-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * STscript CMD `/dict-entries` — Enumerates a dict as JSON `[key, value]` pairs.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string
 * before being enumerated into a list of key and value pairs before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The dict to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified dict entries.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an object.
 */
export async function entriesHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_dict = STParse.varParse(val, scope._scope);
    STPALib.STAssert.isObject(
        parsed_dict,
        extTagger('The value must be an object.'),
    );

    return JSON.stringify(Object.entries(parsed_dict));
}


/**
 * STscript CMD `/dict-keys` — Enumerates a dict as JSON key list.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string
 * before being enumerated into a list of keys before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The dict to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified dict keys.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an object.
 */
export async function keysHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_dict = STParse.varParse(val, scope._scope);
    STPALib.STAssert.isObject(
        parsed_dict,
        extTagger('The value must be an object.'),
    );

    return JSON.stringify(Object.keys(parsed_dict));
}


/**
 * STscript CMD `/dict-values` — Enumerates a dict as JSON value list.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string
 * before being enumerated into a list of values before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The dict to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified dict values.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an object.
 */
export async function valuesHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_dict = STParse.varParse(val, scope._scope);
    STPALib.STAssert.isObject(
        parsed_dict,
        extTagger('The value must be an object.'),
    );

    return JSON.stringify(Object.values(parsed_dict));
}
