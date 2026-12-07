/**
 * @file Handlers for the SillyTavern slash commands that test predicates on lists.
 *
 * @see {@link ./predi-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */

/**
 * STscript CMD `/list-includes` — Checks if a value is in a list.
 *
 * The `includes` named argument is resolved from a literal string into a value to search for.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The result is returned as a string.
 *
 * @param {NamedArguments} args - The search argument and the STscript scope.
 * @param {UnnamedArguments} val - The list to search in.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `args.includes` is a closure.
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function includesHandler(args, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.includes,
        extTagger('The \'includes\' argument can not be a closure.'),
    );

    const includes = STParse.parse(args.includes);
    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The unnamed arg must be an array.'),
    );

    return list.includes(includes).toString( );
}


/**
 * STscript CMD `/list-isArray` — Checks if a value is an array.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into the appropriate datatype.
 *
 * `val` is checked if it is an array and the result is returned as a string.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The value to check.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 */
export async function isArrayHandler(scope, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, scope._scope);

    return Array.isArray(parsed_list).toString( );
}
