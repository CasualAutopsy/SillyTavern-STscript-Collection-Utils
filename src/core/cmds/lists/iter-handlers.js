import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * CMD list entries handler.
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
