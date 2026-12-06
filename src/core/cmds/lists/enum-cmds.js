import {
    entriesHandler,
    forEachHandler,
    keysHandler,
    valuesHandler,
} from './enum-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandNamedArgument,
    SlashCommandArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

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
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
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
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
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
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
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
        helpString: '',
        returns: 'The previous pipe value',
    }));

};
