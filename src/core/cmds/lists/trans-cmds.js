/**
 * @file Registration of the SillyTavern slash commands that transform lists.
 *
 * @see {@link ./trans-handlers.js} - Where the slash command callbacks are written.
 */

import {
    concatHandler,
    flatHandler,
    flatMapHandler,
    joinHandler,
    mapHandler,
    ofHandler,
    reduceHandler,
    reduceRightHandler,
    sliceHandler,
    toReversedHandler,
    toSplicedHandler,
    withHandler,
} from './trans-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandNamedArgument,
    SlashCommandArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const numProv = EnumProviders.typeEnum('number');

const shorthandListProv = EnumProviders.shorthandAndTypeEnum('all', 'list');
const shorthandAllProv = EnumProviders.shorthandAndTypeEnum('all', 'all');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-map',
        callback: mapHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'list',
                description: 'The list to map',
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
        name: 'list-flat',
        callback: flatHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'depth',
                description: 'The maximum depth to flatten to',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to flatten',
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
        returns: 'The flattened list',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-flatMap',
        callback: flatMapHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'list',
                description: 'The list to map and flatten',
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
                description: 'The closure to map and flatten with',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: '',
        returns: 'The flattened mapped list',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-reduce',
        callback: reduceHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'list',
                description: 'The list to reduce',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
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
        name: 'list-reduceRight',
        callback: reduceRightHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'list',
                description: 'The list to reduce from the right',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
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
        name: 'list-join',
        callback: joinHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'separator',
                description: 'The string to separate the elements with',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                ],
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to join',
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
        returns: 'The joined string',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-slice',
        callback: sliceHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'start',
                description: 'The index to start slicing at',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'end',
                description: 'The index to end slicing at',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to slice',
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
        returns: 'The sliced list',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-toReversed',
        callback: toReversedHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to reverse',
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
        returns: 'The reversed list',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-toSpliced',
        callback: toSplicedHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'start',
                description: 'The index to start splicing at',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'del',
                description: 'The number of values to remove',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to splice',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandArgument.fromProps({
                description: 'The values to insert',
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
                acceptsMultiple: true,
            }),
        ],
        splitUnnamedArgument: true,
        helpString: '',
        returns: 'The new list',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-with',
        callback: withHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'index',
                description: 'The index of the element to replace',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'value',
                description: 'The value to replace the element with',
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
                description: 'The list to replace the element in',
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
        returns: 'The new list',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-of',
        callback: ofHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The values to collect into the list',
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
        returns: 'The new list',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-concat',
        callback: concatHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to concatenate to',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandArgument.fromProps({
                description: 'The values to concatenate',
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
                acceptsMultiple: true,
            }),
        ],
        splitUnnamedArgument: true,
        helpString: '',
        returns: 'The new list',
    }));

};
