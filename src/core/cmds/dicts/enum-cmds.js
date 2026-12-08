/**
 * @file Registration of the SillyTavern slash commands that enumerate dicts.
 *
 * @see {@link ./enum-handlers.js} - Where the slash command callbacks are written.
 */

import {
    entriesHandler,
    keysHandler,
    valuesHandler,
} from './enum-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    ARGUMENT_TYPE,
    t,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const shorthandDictProv = EnumProviders.shorthandAndTypeEnum('all', 'dictionary');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-entries',
        callback: entriesHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The dict to get entries from',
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
        helpString: t`Enumerates a dict as a JSON array of <code>[key, value]</code> pairs. The dict can be a variable shorthand (<code>@scope_var</code>, <code>.local_var</code>, <code>$global_var</code>) or a literal JSON object.`,
        returns: 'A tuple of a dict\'s keys and values',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-keys',
        callback: keysHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The dict to get keys from',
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
        helpString: t`Enumerates a dict as a JSON array of its keys. The dict can be a variable shorthand (<code>@scope_var</code>, <code>.local_var</code>, <code>$global_var</code>) or a literal JSON object.`,
        returns: 'A list of a dict\'s keys',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'dict-values',
        callback: valuesHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The dict to get values from',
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
        helpString: t`Enumerates a dict as a JSON array of its values. The dict can be a variable shorthand (<code>@scope_var</code>, <code>.local_var</code>, <code>$global_var</code>) or a literal JSON object.`,
        returns: 'A list of a dict\'s values',
    }));

};
