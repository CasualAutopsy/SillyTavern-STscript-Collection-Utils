/**
 * @file Registration of the SillyTavern slash commands that test predicates on dicts.
 *
 * @see {@link ./predi-handlers.js} - Where the slash command callbacks are written.
 */

import {
    everyHandler,
    someHandler,
    includesHandler,
    hasHandler,
    isDictHandler,
} from './predi-handlers.js';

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
        name: 'dict-every',
        callback: everyHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'dict',
                description: 'The dict to test every value of.',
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
                description: 'The closure to test each value with.',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'Whether every value passed the closure.',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-some',
        callback: someHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'dict',
                description: 'The dict to test the values of.',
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
                description: 'The closure to test each value with.',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'Whether at least one value passed the closure.',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-includes',
        callback: includesHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'includes',
                description: 'The value to search for in the dict.',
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
                description: 'The dict to search in.',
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
        returns: 'Whether the value is in the dict.',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-has',
        callback: hasHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'key',
                description: 'The key to search for in the dict.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                ],
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The dict to search in.',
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
        returns: 'Whether the dict has the key.',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-isDict',
        callback: isDictHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The value to check.',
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
        returns: 'Whether the value is a dict.',
    }));
};
