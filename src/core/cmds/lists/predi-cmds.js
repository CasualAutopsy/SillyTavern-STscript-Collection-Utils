/**
 * @file Registration of the SillyTavern slash commands that test predicates on lists.
 *
 * @see {@link ./predi-handlers.js} - Where the slash command callbacks are written.
 */

import {
    includesHandler,
    isArrayHandler,
} from './predi-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    SlashCommandNamedArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const shorthandListProv = EnumProviders.shorthandAndTypeEnum('all', 'list');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-includes',
        callback: includesHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'includes',
                description: 'The item to search for in the list.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                    ARGUMENT_TYPE.NUMBER,
                    ARGUMENT_TYPE.BOOLEAN,
                ],
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to search in.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'Whether the item is in the list.',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-isList',
        callback: isArrayHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The value to check.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'Whether the value is a list.',
    }));

};
