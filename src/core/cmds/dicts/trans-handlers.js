/**
 * @file Handlers for the SillyTavern slash commands that transform dicts.
 *
 * @see {@link ./trans-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

const {
    SlashCommandNamedArgumentAssignment,
    SlashCommandBreakController,
} = await getUnstableContext.category('$SlashCommand/Closures');

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * STscript CMD `/dict-map` — Maps a dict using a closure.
 *
 * The `dict` named argument is resolved from either a
 * variable shorthand or a literal string into a dict.
 *
 * The dict is iterated over, and the closure is executed for each value.
 * The closure receives the current value, its key, and the full dict as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed and collected into
 * the mapped list.
 *
 * The result is a list of the mapped values, not a dict.
 *
 * If the map command hits a break, it returns the previous pipe value instead of the mapped list.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to map with.
 *
 * @returns {Promise<string>} The mapped list as a JSON string or the previous pipe value.
 *
 * @throws {TypeError} if `args.dict` is a closure.
 * @throws {TypeError} if `args.dict` was not parsed into an object.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function mapHandler(args, val) {

    STPALib.STAssert.isString(
        args.dict,
        extTagger('The \'dict\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const dict = STParse.varParse(args.dict, args._scope);
    STPALib.STAssert.isObject(
        dict,
        extTagger('The \'dict\' argument must be a dictionary.'),
    );

    const closure = val;
    if (closure.argumentList.length === 0) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'value';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 1) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'key';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 2) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'dict';
        closure.argumentList.push(arg);
    }

    if (closure.argumentList.length > 0) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[0].name;
        closure.providedArgumentList[0] = ass;
    }
    if (closure.argumentList.length > 1) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[1].name;
        closure.providedArgumentList[1] = ass;
    }
    if (closure.argumentList.length > 2) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[2].name;
        closure.providedArgumentList[2] = ass;
    }

    const iter = Object.entries(dict);

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(dict);
    }

    let closure_break = false;
    const mapped_list = [ ];
    for (const [key, value] of iter) {
        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof value === 'string'
                ? value
                : JSON.stringify(value);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = key;
        }

        closure.breakController = new SlashCommandBreakController( );

        // eslint-disable-next-line no-await-in-loop
        const result = await closure.execute( );

        if (result.isAborted) break;
        if (result.isBreak) {
            closure_break = true;
            break;
        }

        const mapped_item = STParse.parse(result.pipe);
        mapped_list.push(mapped_item);
    }

    if (closure_break) {
        return args._scope.pipe;
    }

    return JSON.stringify(mapped_list);
}

/**
 * STscript CMD `/dict-reduce` — Reduces a dict to a single value using a closure.
 *
 * The `dict` named argument is resolved from either a
 * variable shorthand or a literal string into a dict.
 *
 * The optional `initial` named argument is resolved from either a
 * variable shorthand or a literal string into the accumulator's starting
 * value. If it is omitted, the first value of the dict is used as the
 * starting value instead, and an empty dict throws.
 *
 * The dict is iterated over from left to right, and the closure is executed
 * for each value. The closure receives the accumulator, the current value,
 * its key, and the full dict as arguments, in that order; the names can be
 * changed via the closure's own argument list. The closure's return value
 * is parsed and becomes the next accumulator value.
 *
 * If the reduce command hits a break, it returns the previous pipe value instead of the reduced value.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to reduce with.
 *
 * @returns {Promise<string>} The reduced value or the previous pipe value.
 *
 * @throws {TypeError} if `args.dict` is a closure.
 * @throws {TypeError} if `args.initial` is a closure.
 * @throws {TypeError} if `args.dict` was not parsed into an object.
 * @throws {TypeError} if `val` is not a closure.
 * @throws {Error} if the dict is empty and `initial` was not provided.
 */
export async function reduceHandler(args, val) {

    STPALib.STAssert.isString(
        args.dict,
        extTagger('The \'dict\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const dict = STParse.varParse(args.dict, args._scope);
    STPALib.STAssert.isObject(
        dict,
        extTagger('The \'dict\' argument must be a dictionary.'),
    );

    const iter = Object.entries(dict);

    let acc;
    let start_index = 0;
    if (args.initial !== undefined) {
        STPALib.STAssert.isString(
            args.initial,
            extTagger('The \'initial\' argument can not be a closure.'),
        );

        acc = STParse.parse(args.initial);
    } else {
        if (iter.length === 0) {
            throw new Error(extTagger('Can not reduce an empty dict without an initial value.'));
        }

        acc = iter[0][1];
        start_index = 1;
    }

    const closure = val;
    if (closure.argumentList.length === 0) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'acc';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 1) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'value';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 2) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'key';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 3) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'dict';
        closure.argumentList.push(arg);
    }

    if (closure.argumentList.length > 0) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[0].name;
        closure.providedArgumentList[0] = ass;
    }
    if (closure.argumentList.length > 1) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[1].name;
        closure.providedArgumentList[1] = ass;
    }
    if (closure.argumentList.length > 2) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[2].name;
        closure.providedArgumentList[2] = ass;
    }
    if (closure.argumentList.length > 3) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[3].name;
        closure.providedArgumentList[3] = ass;
    }

    if (closure.argumentList.length > 3) {
        closure.providedArgumentList[3].value = JSON.stringify(dict);
    }

    let closure_break = false;
    for (let index = start_index; index < iter.length; index++) {
        const [key, value] = iter[index];

        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof acc === 'string'
                ? acc
                : JSON.stringify(acc);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = typeof value === 'string'
                ? value
                : JSON.stringify(value);
        }
        if (closure.argumentList.length > 2) {
            closure.providedArgumentList[2].value = key;
        }

        closure.breakController = new SlashCommandBreakController( );

        // eslint-disable-next-line no-await-in-loop
        const result = await closure.execute( );

        if (result.isAborted) break;
        if (result.isBreak) {
            closure_break = true;
            break;
        }

        acc = STParse.parse(result.pipe);
    }

    if (closure_break) {
        return args._scope.pipe;
    }

    return typeof acc === 'string'
        ? acc
        : JSON.stringify(acc);
}


/**
 * STscript CMD `/dict-fromEntries` — Builds a new dict from [key, value] pairs.
 *
 * The unnamed argument is resolved from either a
 * variable shorthand or a literal string into a list of pairs.
 * Every entry must be a two-element array; malformed entries are rejected.
 *
 * The pairs are collected into a fresh dict with `Object.fromEntries`;
 * the input list is not modified.
 *
 * @param {NamedArguments} args - The STscript scope.
 * @param {UnnamedArguments} val - The [key, value] pairs to build the dict from.
 *
 * @returns {Promise<string>} The new dict as a JSON string.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 * @throws {TypeError} if any entry is not a [key, value] pair.
 */
export async function fromEntriesHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const pairs = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        pairs,
        extTagger('The value must be an array.'),
    );

    pairs.forEach((entry) => {
        STPALib.STAssert.isArray(
            entry,
            extTagger('Each entry must be a [key, value] pair.'),
        );

        if (entry.length !== 2) {
            throw new TypeError(
                extTagger('Each entry must be a [key, value] pair.'),
            );
        }
    });

    const dict = Object.fromEntries(pairs);

    return JSON.stringify(dict);
}


/**
 * STscript CMD `/dict-groupBy` — Groups list items by a closure-computed key.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list is iterated over, and the closure is executed for each item.
 * The closure receives the current item and its index as arguments,
 * in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed and coerced into
 * the group key, mirroring `Object.groupBy`.
 *
 * The items are collected into a fresh dict whose keys are the group keys
 * and whose values are the arrays of grouped items; the input list is not modified.
 *
 * If the group command hits a break, it returns the previous pipe value
 * instead of the grouped dict.
 *
 * @param {NamedArguments} args - The list argument and the STscript scope.
 * @param {UnnamedArguments} val - The closure to compute the group keys with.
 *
 * @returns {Promise<string>} The grouped dict as a JSON string or the previous pipe value.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function groupByHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const items = STParse.varParse(args.list, args._scope);
    STPALib.STAssert.isArray(
        items,
        extTagger('The \'list\' argument must be an array.'),
    );

    const closure = val;
    if (closure.argumentList.length === 0) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'item';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 1) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'index';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 2) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'list';
        closure.argumentList.push(arg);
    }

    if (closure.argumentList.length > 0) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[0].name;
        closure.providedArgumentList[0] = ass;
    }
    if (closure.argumentList.length > 1) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[1].name;
        closure.providedArgumentList[1] = ass;
    }
    if (closure.argumentList.length > 2) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[2].name;
        closure.providedArgumentList[2] = ass;
    }

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(items);
    }

    let closure_break = false;
    /** @type {Record<string, unknown[]>} */
    const grouped = { };
    for (let i = 0; i < items.length; i++) {
        const item = items[i];

        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof item === 'string'
                ? item
                : JSON.stringify(item);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = String(i);
        }

        closure.breakController = new SlashCommandBreakController( );

        // eslint-disable-next-line no-await-in-loop
        const result = await closure.execute( );

        if (result.isAborted) break;
        if (result.isBreak) {
            closure_break = true;
            break;
        }

        const group_key = String(STParse.parse(result.pipe));
        if (!Object.hasOwn(grouped, group_key)) {
            grouped[group_key] = [ ];
        }
        grouped[group_key].push(item);
    }

    if (closure_break) {
        return args._scope.pipe;
    }

    return JSON.stringify(grouped);
}
