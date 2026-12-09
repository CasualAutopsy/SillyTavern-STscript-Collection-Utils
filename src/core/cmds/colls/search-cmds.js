/**
 * @file Registration of the SillyTavern slash commands that search collections.
 *
 * @see {@link ./search-handlers.js} - Where the slash command callbacks are written.
 */

import {
    atHandler,
} from './search-handlers.js';

import {
    simpleHelp,
} from '../../../utils/help-strings.js';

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
        helpString: simpleHelp([
            'Gets an item from a collection — a list or a dict — by index or key.',
            'The !%index/% named argument takes an integer index into a list, a string key into a dict, or a JSON array of either as a path walked from left to right.',
            'The collection can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a literal JSON array or object.',
        ]),
        returns: 'The item at the given index or key',
    }));

};
