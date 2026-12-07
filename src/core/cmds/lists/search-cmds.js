/**
 * @file Registration of the SillyTavern slash commands that search lists.
 *
 * @see {@link ./search-handlers.js} - Where the slash command callbacks are written.
 */

import {
    atHandler,
    indexOfHandler,
} from './search-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    SlashCommandNamedArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-at',
        callback: atHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'index',
                description: 'The index of the item to get.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to get the item from.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: true,
        helpString: '',
        returns: 'The item at the given index.',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-indexOf',
        callback: indexOfHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'search',
                description: 'The item to search for.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                    ARGUMENT_TYPE.NUMBER,
                    ARGUMENT_TYPE.BOOLEAN,
                ],
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'last',
                description: 'If set to true, the last occurrence of the an item\'s index is returned.',
                typeList: [
                    ARGUMENT_TYPE.BOOLEAN,
                ],
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to search in.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: true,
        helpString: '',
        returns: 'The index of the item.',
    }));

};
