/**
 * @file Registration of the SillyTavern slash commands that enumerates and iterates lists.
 *
 * @see {@link ./enum-handlers.js} - Where the slash command callbacks are written.
 */

import {
    zipHandler,
} from './enum-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const shorthandListProv = EnumProviders.shorthandAndTypeEnum('all', 'list');

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-zip',
        callback: zipHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The lists to zip.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
                acceptsMultiple: true,
            }),
        ],
        splitUnnamedArgument: true,
        helpString: '',
        returns: 'The zipped list.',
    }));

};
