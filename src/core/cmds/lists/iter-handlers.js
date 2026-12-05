import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * STscript CMD `/list-entries` — Enumerates a list as JSON `[index, value]` pairs.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string
 * before being enumerated into a list of index and value pairs before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The list to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified list entries.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function entriesHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, scope._scope);
    STPALib.STAssert.isArray(
        parsed_list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(parsed_list.entries( ));
}


/**
 * STscript CMD `/list-keys` — Enumerates a list as JSON index list.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string
 * before being enumerated into a list of indices before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The list to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified list indices.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function keysHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, scope._scope);
    STPALib.STAssert.isArray(
        parsed_list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(parsed_list.keys( ));
}


/**
 * STscript CMD `/list-values` — Enumerates a list as JSON value list.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string
 * before being enumerated into a list of values before being stringified.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The list to enumerate. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified list values.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function valuesHandler(scope, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, scope._scope);
    STPALib.STAssert.isArray(
        parsed_list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(parsed_list.values( ));
}
