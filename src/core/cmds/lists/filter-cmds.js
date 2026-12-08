/**
 * @file Registration of the SillyTavern slash commands that filter lists.
 *
 * @see {@link ./filter-handlers.js} - Where the slash command callbacks are written.
 */

import {
    filterHandler,
} from './filter-handlers.js';

import {
    complexHelp,
} from '../../../utils/help-strings.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandNamedArgument,
    SlashCommandArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const shorthandListProv = EnumProviders.shorthandAndTypeEnum('all', 'list');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-filter',
        callback: filterHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'list',
                description: 'The list to filter',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The closure to filter with',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: complexHelp(
            [
                [
                    'Filters a list down to the items for which a closure returns a truthy value.',
                    'The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array.',
                ],
                [
                    'The closure receives the current item, its index and the full list, in that order.',
                    'Inside the closure, they are available as !%{{var::item}}/%, !%{{var::index}}/% and !%{{var::list}}/%;',
                    'the names can be changed via the closure\'s own argument list (!%{: it= i= :}/%).',
                ],
                'The closure\'s return value is interpreted as a boolean: items for which it returns a truthy value (!%true%/, !%on%/) are kept, the rest are removed.',
                'Use !%/break/% inside the closure to stop the filtering early; the previous pipe value is returned instead of the filtered list.',
            ],
            [
                [
                    `
/list-filter list=["apple","banana","cherry"] {:
    /list-includes ["apple","cherry"] includes={{var::item}}
:}
                    `.trim( ),
                    'Keeps only the items that are also present in the "apple"/"cherry" list.',
                ],
            ],
        ),
        returns: 'The filtered list',
    }));

};
