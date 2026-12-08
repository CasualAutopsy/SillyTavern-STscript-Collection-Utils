/**
 * @file Registration of the SillyTavern slash commands that search dicts.
 *
 * @see {@link ./search-handlers.js} - Where the slash command callbacks are written.
 */

import { findHandler } from './search-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    SlashCommandNamedArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const shorthandDictProv = EnumProviders.shorthandAndTypeEnum('all', 'dictionary');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-find',
        callback: findHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'dict',
                description: 'The dict to find a matching value in.',
                typeList: [
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandDictProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'last',
                description: 'If set to true, the last matching value is returned instead of the first.',
                typeList: [
                    ARGUMENT_TYPE.BOOLEAN,
                ],
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The closure to test each value with.',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The first matching value.',
    }));

};
