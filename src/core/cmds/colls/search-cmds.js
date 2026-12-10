/**
 * @file Registration of the SillyTavern slash commands that search collections.
 *
 * @see {@link ./search-handlers.js} - Where the slash command callbacks are written.
 */

import {
    atHandler,
    findHandler,
} from './search-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandNamedArgument,
    SlashCommandArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;

const indexProv = EnumProviders.typeEnum('number', 'string', 'list');

const shorthandCollProv = EnumProviders.shorthandAndTypeEnum('all', 'list', 'dictionary');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'coll-at',
        aliases: ['list-at', 'dict-at'],
        callback: atHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'index',
                description: 'The index or key of the item to get',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                    ARGUMENT_TYPE.STRING,
                    ARGUMENT_TYPE.LIST,
                ],
                enumProvider: indexProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The collection to get the item from',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandCollProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: true,
        helpString: '',
        returns: 'The item at the given index or key',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'coll-find',
        aliases: ['list-find', 'dict-find'],
        callback: findHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'coll',
                description: 'The collection to search in.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandCollProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'last',
                description: '(Lists only) Search through a list in reverse order.',
                typeList: [
                    ARGUMENT_TYPE.BOOLEAN,
                ],
                isRequired: false,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The closure to search with.',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The found value or an empty string.',
    }));

};
