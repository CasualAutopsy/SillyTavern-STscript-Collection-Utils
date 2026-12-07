/**
 * @file Registration of the SillyTavern slash commands that enumerate lists.
 *
 * @see {@link ./enum-handlers.js} - Where the slash command callbacks are written.
 */

import {
    entriesHandler,
    forEachHandler,
    keysHandler,
    valuesHandler,
} from './enum-handlers.js';

const {
    SlashCommand,
    SlashCommandParser,
    SlashCommandNamedArgument,
    SlashCommandArgument,
    ARGUMENT_TYPE,
    t,
} = SillyTavern.getContext( );

export default async ( ) => {

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-entries',
        callback: entriesHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to get entries from',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: t`Enumerates a list as a JSON array of <code>[index, value]</code> pairs. The list can be a variable shorthand (<code>@scope_var</code>, <code>.local_var</code>, <code>$global_var</code>) or a literal JSON array.`,
        returns: 'A tuple of a list\'s indices and values',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-keys',
        callback: keysHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to get keys from',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: t`Enumerates a list as a JSON array of its indices. The list can be a variable shorthand (<code>@scope_var</code>, <code>.local_var</code>, <code>$global_var</code>) or a literal JSON array.`,
        returns: 'A list of a list\'s indices',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-values',
        callback: valuesHandler,
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The list to get values from',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: t`Enumerates a list as a JSON array of its values. The list can be a variable shorthand (<code>@scope_var</code>, <code>.local_var</code>, <code>$global_var</code>) or a literal JSON array.`,
        returns: 'A list of a list\'s values',
    }));

    SlashCommandParser.addCommandObject(SlashCommand.fromProps({
        name: 'list-forEach',
        callback: forEachHandler,
        namedArgumentList: [
            SlashCommandNamedArgument.fromProps({
                name: 'list',
                description: 'The list to iterate over',
                typeList: [
                    ARGUMENT_TYPE.LIST,
                    'variable shorthand',
                ],
                isRequired: true,
            }),
        ],
        unnamedArgumentList: [
            SlashCommandArgument.fromProps({
                description: 'The closure to execute for each item',
                typeList: [
                    ARGUMENT_TYPE.CLOSURE,
                ],
                isRequired: true,
            }),
        ],
        splitUnnamedArgument: false,
        helpString: /* html */`
            <div>
                ${t`Executes a closure for each item in a list.`}
                ${t`The list can be a variable shorthand (<code>@name</code>, <code>.name</code>, <code>$name</code>) or a literal JSON array.`}
                ${t`The closure receives the current item, its index and the full list, in that order. Inside the closure, they are available as <code>{{var::item}}</code>, <code>{{var::index}}</code> and <code>{{var::list}}</code>; the names can be changed via the closure's own argument list (<code>{: it= i= :}</code>).`}
                ${t`The closure's return value is ignored. Use <code>/break</code> to stop the iteration early.`}
                ${t`Returns the previous pipe value.`}
            </div>
            <div>
                <strong>${t`Example:`}</strong>
                <ul>
                    <li>
                        <pre><code class="language-stscript">/list-forEach list=["a","b","c"] {:
    /echo {{var::index}}: {{var::item}} |
    /echo {{var::list}} |
:}</code></pre>
                        ${t`Echoes each item of the "my_list" chat variable with its index.`}
                    </li>
                </ul>
            </div>
        `,
        returns: 'The previous pipe value',
    }));

};
