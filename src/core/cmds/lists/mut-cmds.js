import {
    pushHandler,
    popHandler,
    unshiftHandler,
    shiftHandler,
} from './mut-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    SlashCommandNamedArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-push',
        callback: pushHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'getLength',
                description: 'If set to true, the new length of the list is returned instead of the list.',
                typeList: [
                    ARGUMENT_TYPE.BOOLEAN,
                ],
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to push to.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
            SlashCommandArgument.fromProps({
                description: 'The values to push.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                    ARGUMENT_TYPE.NUMBER,
                    ARGUMENT_TYPE.BOOLEAN,
                    ARGUMENT_TYPE.LIST,
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                isRequired: true,
                acceptsMultiple: true,
            }),
        ],
        splitUnnamedArgument: true,
        helpString: '',
        returns: 'The list\'s new length or the new list',
    }));


    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-pop',
        callback: popHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'n',
                description: 'The number of values to pop.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to pop from.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
        ],
        helpString: '',
        returns: 'The popped value(s)',
    }));


    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-unshift',
        callback: unshiftHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'getLength',
                description: 'If set to true, the new length of the list is returned instead of the list.',
                typeList: [
                    ARGUMENT_TYPE.BOOLEAN,
                ],
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to un-shift from.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
            SlashCommandArgument.fromProps({
                description: 'The values to un-shift.',
                typeList: [
                    ARGUMENT_TYPE.STRING,
                    ARGUMENT_TYPE.NUMBER,
                    ARGUMENT_TYPE.BOOLEAN,
                    ARGUMENT_TYPE.LIST,
                    ARGUMENT_TYPE.DICTIONARY,
                    'variable shorthand',
                ],
                isRequired: true,
                acceptsMultiple: true,
            }),
        ],
        splitUnnamedArgument: true,
        helpString: '',
        returns: 'The list\'s new length or the new list',
    }));


    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-shift',
        callback: shiftHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'n',
                description: 'The number of values to shift.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to shift from.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
        ],
        helpString: '',
        returns: 'The shifted value(s)',
    }));

};
