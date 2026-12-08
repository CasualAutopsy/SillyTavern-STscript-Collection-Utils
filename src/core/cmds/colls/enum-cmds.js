/**
 * @file Registration of the SillyTavern slash commands that enumerate collections.
 *
 * @see {@link ./enum-handlers.js} - Where the slash command callbacks are written.
 */

import {
    entriesHandler,
    keysHandler,
    valuesHandler,
} from './enum-handlers.js';

import {
    simpleHelp,
} from '../../../utils/help-strings.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const shorthandCollProv = EnumProviders.shorthandAndTypeEnum('all', 'list', 'dictionary');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'coll-entries',
        aliases: ['list-entries', 'dict-entries'],
        callback: entriesHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The collection to get entries from',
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
        splitUnnamedArgument: false,
        helpString: simpleHelp([
            'Enumerates a collection — a list or a dict — as a JSON array of pairs.',
            'Lists are enumerated as <code>[index, value]</code> pairs; dicts as <code>[key, value]</code> pairs.',
            'The collection can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a literal JSON array or object.',
        ]),
        returns: 'A tuple of the collection\'s indices or keys and their values',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'coll-keys',
        aliases: ['list-keys', 'dict-keys'],
        callback: keysHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The collection to get keys from',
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
        splitUnnamedArgument: false,
        helpString: simpleHelp([
            'Enumerates a collection — a list or a dict — as a JSON array.',
            'Lists are enumerated as their indices; dicts as their keys.',
            'The collection can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a literal JSON array or object.',
        ]),
        returns: 'A list of the collection\'s indices or keys',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'coll-values',
        aliases: ['list-values', 'dict-values'],
        callback: valuesHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The collection to get values from',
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
        splitUnnamedArgument: false,
        helpString: simpleHelp([
            'Enumerates a collection — a list or a dict — as a JSON array of its values.',
            'The collection can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a literal JSON array or object.',
        ]),
        returns: 'A list of the collection\'s values',
    }));

};
