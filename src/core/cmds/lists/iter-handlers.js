import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * CMD list entries handler.
 * Converts a list into a tuple of it's indices and values.
 *
 * @param {NamedArguments} _ - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - Unnamed arguments.
 *
 * @returns {Promise<string>} The stringified list entries.
 */
export async function entriesHandler(_, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, _._scope);
    STPALib.STAssert.isArray(
        parsed_list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(parsed_list.entries( ));
}

/**
 * CMD list keys handler.
 * Converts a list into a list of it's indices.
 *
 * @param {NamedArguments} _ - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - Unnamed arguments.
 *
 * @returns {Promise<string>} The stringified list indices.
 */
export async function keysHandler(_, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, _._scope);
    STPALib.STAssert.isArray(
        parsed_list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(parsed_list.keys( ));
}

/**
 * CMD list values handler.
 * Converts a list into a list of it's values.
 *
 * @param {NamedArguments} _ - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - Unnamed arguments.
 *
 * @returns {Promise<string>} The stringified list values.
 */
export async function valuesHandler(_, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_list = STParse.varParse(val, _._scope);
    STPALib.STAssert.isArray(
        parsed_list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(parsed_list.values( ));
}
