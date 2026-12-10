import { extTagger } from '../../../utils/logging.js';

const { zip } = SillyTavern.libs.lodash;

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */

/**
 * @param {NamedArguments} scope
 * @param {UnnamedArguments} vals
 *
 * @returns {Promise<string>}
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
