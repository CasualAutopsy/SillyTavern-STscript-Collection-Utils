/**
 * @file Registration of the SillyTavern slash commands that mutate dicts.
 *
 * @see {@link ./mut-handlers.js} - Where the slash command callbacks are written.
 */

import {
    assignHandler,
    setHandler,
    deleteHandler,
    clearHandler,
} from './mut-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    SlashCommandNamedArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const shorthandDictProv = EnumProviders.shorthandAndTypeEnum('all', 'dictionary');
const shorthandAllProv = EnumProviders.shorthandAndTypeEnum('all', 'all');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-assign',
        callback: assignHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The dict to assign into.',
                typeList: [
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandDictProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandArgument.fromProps({
                description: 'The source dicts to assign.',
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
                isRequired: true,
                acceptsMultiple: true,
            }),
        ],
        splitUnnamedArgument: true,
        helpString: '',
        returns: 'The mutated dict',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-set',
        callback: setHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'key',
                description: 'The key to write.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                ],
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'value',
                description: 'The value to write.',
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
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The dict to set the key in.',
                typeList: [
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandDictProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The mutated dict',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-delete',
        callback: deleteHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'key',
                description: 'The key to remove.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                ],
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The dict to delete the key from.',
                typeList: [
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandDictProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The removed value',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-clear',
        callback: clearHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The dict to clear.',
                typeList: [
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                enumProvider: shorthandDictProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The emptied dict',
    }));

};
