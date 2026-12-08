/**
 * @file Registration of the SillyTavern slash commands that enumerate lists.
 *
 * @see {@link ./enum-handlers.js} - Where the slash command callbacks are written.
 */

import {
    entriesHandler,
    forEachHandler,
    keysHandler,
    valuesHandler,
} from './enum-handlers.js';

import {
    simpleHelp,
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


const shorthandEnum = EnumProviders.shorthandEnum('all');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-entries',
        callback: entriesHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to get entries from',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandEnum,
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: simpleHelp([
            'Enumerates a list as a JSON array of <code>[index, value]</code> pairs.',
            'The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array.',
        ]),
        returns: 'A tuple of a list\'s indices and values',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-keys',
        callback: keysHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to get keys from',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandEnum,
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: simpleHelp([
            'Enumerates a list as a JSON array of its indices.',
            'The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array.',
        ]),
        returns: 'A list of a list\'s indices',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-values',
        callback: valuesHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to get values from',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandEnum,
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: simpleHelp([
            'Enumerates a list as a JSON array of its values.',
            'The list can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a JSON array.',
        ]),
        returns: 'A list of a list\'s values',
    }));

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
                enumProvider: shorthandEnum,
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
:} |
                    `.trim( ),
                    'Echoes each item of the "my_list" chat variable with its index.',
                ],
            ],
        ),
        returns: 'void',
    }));

};
