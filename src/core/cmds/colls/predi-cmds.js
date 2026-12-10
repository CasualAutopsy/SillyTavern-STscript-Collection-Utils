/**
 * @file Registration of the SillyTavern slash commands that test predicates on collections.
 *
 * @see {@link ./predi-handlers.js} - Where the slash command callbacks are written.
 */

import {
    everyHandler,
    someHandler,
} from './predi-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    SlashCommandNamedArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const shorthandCollProv = EnumProviders.shorthandAndTypeEnum('all', 'list', 'dictionary');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'coll-every',
        aliases: ['list-every', 'dict-every'],
        callback: everyHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'coll',
                description: 'The collection to test against.',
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
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The closure to test with.',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'Whether a collection\'s values satisfies a predication closure.',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'coll-some',
        aliases: ['list-some', 'dict-some'],
        callback: someHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'coll',
                description: 'The collection to test against.',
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
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The closure to test with',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'Whether a collection\'s values satisfies a predication closure.',
    }));

};
