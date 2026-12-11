/**
 * @file Registration of the SillyTavern slash commands that mutate lists.
 *
 * @see {@link ./mut-handlers.js} - Where the slash command callbacks are written.
 */

import {
    complexHelp,
} from '../../../utils/help-strings.js';

import {
    pushHandler,
    popHandler,
    unshiftHandler,
    shiftHandler,
    spliceHandler,
    copyWithinHandler,
    fillHandler,
    reverseHandler,
} from './mut-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandArgument,
    SlashCommandNamedArgument,
    ARGUMENT_TYPE,
} = SillyTavern.getContext( );

const { EnumProviders } = STPALib;


const numProv = EnumProviders.typeEnum('number');

const shorthandListProv = EnumProviders.shorthandAndTypeEnum('all', 'list');
const shorthandAllProv = EnumProviders.shorthandAndTypeEnum('all', 'all');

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
                enumProvider: shorthandListProv,
                forceEnum: true,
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
                enumProvider: shorthandAllProv,
                forceEnum: true,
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
                enumProvider: numProv,
                forceEnum: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to pop from.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        helpString: complexHelp(
            [
                'Mutably removes the last element(s) of a list and returns it/them',
                [
                    'Mutability is only available if you provide a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%).',
                    'If an integer value greater than 1 is provided to the !%n/% argument, then the values are returned in a list.',
                    '!%n/% values that are greater than the provided list return the list as is and mutates variables to an empty one.',
                ],
                'For the immutable version of this command, see !%/list-first/%.',
            ],
            [
                [
                    `
/list-pop [1,2,3] |

/echo {{pipe}} | // Output: 3 |
                    `.trim( ),
                    'Popped values are sent down the pipe.',
                ],
                [
                    `
/let x ["a","b","c"] |

/list-pop @x |

/echo {{pipe}} | // Output: "c" |
/echo {{var::x}} | // Output: ["a","b"] |
                    `.trim( ),
                    'Using shorthand variables allows mutability.',
                ],
                [
                    `
/let x [1,2,3,4,5] |

/list-pop n=3 @x |

/echo {{pipe}} | // Output: [3,4,5] |
/echo {{var::x}} | // Output: [1,2] |
                    `.trim( ),
                    'The !%n/% argument allows popping more than 1 value at once.',
                ],
            ],
        ),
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
                enumProvider: shorthandListProv,
                forceEnum: true,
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
                enumProvider: shorthandAllProv,
                forceEnum: true,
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
                enumProvider: numProv,
                forceEnum: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to shift from.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        helpString: complexHelp(
            [
                'Mutably removes the first element(s) of a list and returns it/them',
                [
                    'Mutability is only available if you provide a variable shorthand (!%@scope_var/%, !%.local_var/%, !%$global_var/%).',
                    'if an integer value greater than 1 is provided to the !%n/% argument, then the values are returned in a list.',
                    '!%n/% values that are greater than the provided list return the list as is and mutates variables to an empty one.',
                ],
                'For the immutable version of this command, see !%list-last/%.',
            ],
            [
                [
                    `
/list-shift [1,2,3] |

/echo {{pipe}} | // Output: 1 |
                    `.trim( ),
                    'Shifted values are sent down the pipe.',
                ],
                [
                    `
/let x ["a","b","c"] |

/list-shift @x |

/echo {{pipe}} | // Output: "a" |
/echo {{var::x}} | //Output: ["b","c"] |
                    `.trim( ),
                    'Using shorthand variables allows mutability.',
                ],
                [
                    `
/let x [1,2,3,4,5] |

/list-shift n=3 @x |

/echo {{pipe}} | // Output: [1,2,3] |
/echo {{var::x}} | // Output: [4,5] |
                    `.trim( ),
                    'The !%n/% argument allows shifting more than 1 value at once.',
                ],
            ],
        ),
        returns: 'The shifted value(s)',
    }));


    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-splice',
        callback: spliceHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'start',
                description: 'The index to start splicing at.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'del',
                description: 'The number of values to remove.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'getDel',
                description: 'If set to true, the removed values are returned instead of the list.',
                typeList: [
                    ARGUMENT_TYPE.BOOLEAN,
                ],
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to splice.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandArgument.fromProps({
                description: 'The values to replace with.',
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
        returns: 'The removed value(s) or the mutated list',
    }));


    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-copyWithin',
        callback: copyWithinHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'target',
                description: 'The index to copy to.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
                isRequired: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'start',
                description: 'The index to start copying from.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'end',
                description: 'The index to end copying at.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to copy within.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        helpString: '',
        returns: 'The new list',
    }));


    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-fill',
        callback: fillHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'value',
                description: 'The value to fill with.',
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
            SlashCommandNamedArgument.fromProps({
                name: 'start',
                description: 'The index to start filling at.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
            }),
            SlashCommandNamedArgument.fromProps({
                name: 'end',
                description: 'The index to end filling at.',
                typeList: [
                    ARGUMENT_TYPE.NUMBER,
                ],
                enumProvider: numProv,
                forceEnum: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to fill.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        helpString: '',
        returns: 'The filled list',
    }));


    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-reverse',
        callback: reverseHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to reverse.',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                enumProvider: shorthandListProv,
                forceEnum: true,
                isRequired: true,
            }),
        ],
        helpString: '',
        returns: 'The reversed list',
    }));

};
