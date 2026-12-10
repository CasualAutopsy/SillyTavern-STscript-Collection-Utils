/**
 * @file Registration of the SillyTavern slash commands that transform collections.
 *
 * @see {@link ./trans-handlers.js} - Where the slash command callbacks are written.
 */

import {
    mapHandler,
    reduceHandler,
} from './trans-handlers.js';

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


const shorthandCollProv = EnumProviders.shorthandAndTypeEnum('all', 'list', 'dictionary');
const shorthandAllProv = EnumProviders.shorthandAndTypeEnum('all', 'all');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'coll-map',
        aliases: ['list-map', 'dict-map'],
        callback: mapHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'coll',
                description: 'The collection to map',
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
                description: 'The closure to map with',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: simpleHelp([
            'Maps a collection — a list or a dict — with a closure, always returning a list of the mapped items.',
            'The closure receives the current item, its index or key, and the full collection, in that order; the names can be changed via the closure\'s own argument list.',
            'The collection can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a literal JSON array or object.',
        ]),
        returns: 'The mapped list',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'coll-reduce',
        aliases: ['list-reduce', 'dict-reduce'],
        callback: reduceHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'coll',
                description: 'The collection to reduce',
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
        helpString: simpleHelp([
            'Reduces a collection — a list or a dict — with a closure, returning the accumulated value.',
            'The closure receives the accumulator, the current item, its index or key, and the full collection, in that order; the names can be changed via the closure\'s own argument list.',
            'Without the !%initial/% named argument, the first entry seeds the accumulator; reducing an empty collection without !%initial/% throws.',
            'The collection can be a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%) or a literal JSON array or object.',
        ]),
        returns: 'The reduced value',
    }));

};
