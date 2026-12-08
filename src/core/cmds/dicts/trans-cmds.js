/**
 * @file Registration of the SillyTavern slash commands that transform dicts.
 *
 * @see {@link ./trans-handlers.js} - Where the slash command callbacks are written.
 */

import {
    mapHandler,
    reduceHandler,
    fromEntriesHandler,
    groupByHandler,
} from './trans-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    SlashCommandNamedArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const shorthandListProv = EnumProviders.shorthandAndTypeEnum('all', 'list');
const shorthandDictProv = EnumProviders.shorthandAndTypeEnum('all', 'dictionary');
const shorthandAllProv = EnumProviders.shorthandAndTypeEnum('all', 'all');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-map',
        callback: mapHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'dict',
                description: 'The dict to map',
                typeList: [
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandDictProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The closure to map with',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The mapped list',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-reduce',
        callback: reduceHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'dict',
                description: 'The dict to reduce',
                typeList: [
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandDictProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'initial',
                description: 'The initial value of the accumulator',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                    ARGUMENT_TYPE.NUMBER,
                    ARGUMENT_TYPE.BOOLEAN,
                    ARGUMENT_TYPE.LIST,
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandAllProv,
                forceEnum: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The closure to reduce with',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The reduced value',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-fromEntries',
        callback: fromEntriesHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The [key, value] pairs to build the dict from',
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
        returns: 'The new dict',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-groupBy',
        callback: groupByHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'list',
                description: 'The list of items to group',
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
                description: 'The closure to compute the group keys with',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The grouped dict',
    }));

};
