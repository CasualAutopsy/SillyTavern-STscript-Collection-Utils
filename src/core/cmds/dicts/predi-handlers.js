/**
 * @file Handlers for the SillyTavern slash commands that test predicates on dicts.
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
 * STscript CMD `/dict-includes` — Checks if a value is in a dict.
 *
 * The `includes` named argument is resolved from a literal string into a value to search for.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into a dict.
 *
 * The dict's values are checked for membership; key membership is checked by `/dict-has`.
 *
 * The result is returned as a string.
 *
 * @param {NamedArguments} args - The search argument and the STscript scope.
 * @param {UnnamedArguments} val - The dict to search in.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `args.includes` is a closure.
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an object.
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
    const dict = STParse.varParse(val, args._scope);
    STPALib.STAssert.isObject(
        dict,
        extTagger('The unnamed arg must be a dictionary.'),
    );

    return Object.values(dict).includes(includes).toString( );
}


/**
 * STscript CMD `/dict-has` — Checks if a dict has a key.
 *
 * The `key` named argument is resolved from a literal string into the key to search for.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into a dict.
 *
 * The result is returned as a string.
 *
 * @param {NamedArguments} args - The key argument and the STscript scope.
 * @param {UnnamedArguments} val - The dict to search in.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `args.key` is a closure.
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an object.
 */
export async function hasHandler(args, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.key,
        extTagger('The \'key\' argument can not be a closure.'),
    );

    const key = STParse.parse(args.key);
    const dict = STParse.varParse(val, args._scope);
    STPALib.STAssert.isObject(
        dict,
        extTagger('The unnamed arg must be a dictionary.'),
    );

    return Object.hasOwn(dict, key).toString( );
}


/**
 * STscript CMD `/dict-isDict` — Checks if a value is a dict.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into the appropriate datatype.
 *
 * `val` is checked if it is an object that is not an array, and the result is returned as a string.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The value to check.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 */
export async function isDictHandler(scope, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_dict = STParse.varParse(val, scope._scope);

    const is_dict = typeof parsed_dict === 'object'
        && parsed_dict !== null
        && !Array.isArray(parsed_dict);

    return is_dict.toString( );
}
