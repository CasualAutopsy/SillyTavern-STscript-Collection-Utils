/**
 * @file Registration of the SillyTavern slash commands that enumerate lists.
 *
 * @see {@link ./enum-handlers.js} - Where the slash command callbacks are written.
 */

import {
    forEachHandler,
} from './enum-handlers.js';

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
        name: 'list-forEach',
        callback: forEachHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'list',
                description: 'The list to iterate over',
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
                description: 'The closure to execute for each item',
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
                    'Executes a closure for each item in a list.',
                    'The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array.',
                ],
                [
                    'The closure receives the current item, its index and the full list, in that order.',
                    'Inside the closure, they are available as !%{{var::item}}/%, !%{{var::index}}/% and !%{{var::list}}/%;',
                    'the names can be changed via the closure\'s own argument list (!%{: it= i= :}/%).',
                ],
                'The closure\'s return value is ignored. Use !%/break/% to stop the iteration early.',
            ],
            [
                [
                    `
/list-forEach list=["a","b","c"] {:
    /echo {{var::index}}: {{var::item}} |
    /echo {{var::list}} |
:}|
                    `.trim( ),
                    'Echos the current item and it\'s index along with the list the command is iterating over.',
                ],
                [
                    `
/let num_list [1,2,3] |
/let new_list [] |

/list-forEach list=@num_list {:
    /list-push @new_list {{var::item}} |
:}|

/echo {{var::new_list}} |
                    `.trim( ),
                    'Pushes each value from "num_list" to "new_list", then echos the new list.',
                ],
            ],
        ),
        returns: 'void',
    }));

};
