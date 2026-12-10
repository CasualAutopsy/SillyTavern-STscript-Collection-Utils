/**
 * @file Handlers for the SillyTavern slash commands that enumerates and iterates lists.
 *
 * @see {@link ./enum-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';

const { zip } = SillyTavern.libs.lodash;

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */

/**
 * STscript CMD `/list-zip` — Zips multiple lists together, grouping their elements by index.
 *
 * Each of the `vals` unnamed arguments is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The resolved lists are zipped together,
 * and the zipped list is returned as a JSON string.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * @param {UnnamedArguments} vals - The lists to zip.
 *
 * @returns {Promise<string>} The zipped list as a JSON string.
 *
 * @throws {Error} if fewer than 2 unnamed arguments are provided.
 * @throws {TypeError} if any of the unnamed arguments is a `SlashCommandClosure`.
 * @throws {TypeError} if any of the unnamed arguments does not resolve to an array.
 */
export async function zipHandler(scope, vals) {

    STPALib.STAssert.assert(
        typeof vals !== 'string',
        extTagger('Expected at least 2 unnamed arguments.'),
    );
    STPALib.STAssert.isStringArray(
        vals,
        extTagger('None of the unnamed arguments can be a closure.'),
    );

    const lists = vals.map((item) => {
        const parsed = STParse.varParse(item, scope._scope);

        if (!Array.isArray(parsed))
            throw new TypeError(extTagger('All unnamed arguments must be a list'));

        return parsed;
    });

    return JSON.stringify(
        zip(...lists),
    );
}
