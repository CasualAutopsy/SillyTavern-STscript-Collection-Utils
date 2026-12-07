/**
 * @file Handlers for the SillyTavern slash commands that transform lists.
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
 * STscript CMD `/list-map` — Maps a list using a closure.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list is iterated over, and the closure is executed for each item.
 * The closure receives the current item, its index, and the full list as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed and collected into
 * the mapped list.
 *
 * If the map command hits a break, it returns the previous pipe value instead of the mapped list.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to map with.
 *
 * @returns {Promise<string>} The mapped list as a JSON string or the previous pipe value.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function mapHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const list = STParse.varParse(args.list, args._scope);
    STPALib.STAssert.isArray(
        list,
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

    const iter = list.entries( );

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(list);
    }

    let closure_break = false;
    const mapped_list = [ ];
    for (const [index, item] of iter) {
        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof item === 'string'
                ? item
                : JSON.stringify(item);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = index.toString( );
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
 * STscript CMD `/list-flat` — Flattens a list up to a given depth.
 *
 * The unnamed argument `val` is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The optional `depth` named argument is resolved from a
 * literal string into an integer and defaults to 1.
 * A negative depth flattens nothing.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The list to flatten.
 *
 * @returns {Promise<string>} The flattened list as a JSON string.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `args.depth` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 * @throws {Error} if `args.depth` is not a valid integer.
 */
export async function flatHandler(args, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    let depth = 1;
    if (args.depth !== undefined) {
        STPALib.STAssert.isString(
            args.depth,
            extTagger('The \'depth\' argument can not be a closure.'),
        );

        depth = STParse.toInteger(args.depth);
    }

    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(list.flat(depth));
}

/**
 * STscript CMD `/list-flatMap` — Maps a list and flattens the results into a single list.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list is iterated over, and the closure is executed for each item.
 * The closure receives the current item, its index, and the full list as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed and must be an array;
 * its items are appended to the flattened list, one level deep.
 *
 * If the flatMap command hits a break, it returns the previous pipe value instead of the flattened list.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to map and flatten with.
 *
 * @returns {Promise<string>} The flattened list as a JSON string or the previous pipe value.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 * @throws {TypeError} if the closure's return value was not parsed into an array.
 */
export async function flatMapHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const list = STParse.varParse(args.list, args._scope);
    STPALib.STAssert.isArray(
        list,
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

    const iter = list.entries( );

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(list);
    }

    let closure_break = false;
    const flattened_list = [ ];
    for (const [index, item] of iter) {
        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof item === 'string'
                ? item
                : JSON.stringify(item);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = index.toString( );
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
        if (Array.isArray(mapped_item)) {
            flattened_list.push(...mapped_item);
        } else {
            flattened_list.push(mapped_item);
        }
    }

    if (closure_break) {
        return args._scope.pipe;
    }

    return JSON.stringify(flattened_list);
}

/**
 * STscript CMD `/list-reduce` — Reduces a list to a single value using a closure.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The optional `initial` named argument is resolved from either a
 * variable shorthand or a literal string into the accumulator's starting
 * value. If it is omitted, the first item of the list is used as the
 * starting value instead, and an empty list throws.
 *
 * The list is iterated over from left to right, and the closure is executed
 * for each item. The closure receives the accumulator, the current item,
 * its index, and the full list as arguments, in that order; the names can be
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
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.initial` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 * @throws {Error} if the list is empty and `initial` was not provided.
 */
export async function reduceHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const list = STParse.varParse(args.list, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The \'list\' argument must be an array.'),
    );

    let acc;
    let start_index = 0;
    if (args.initial !== undefined) {
        STPALib.STAssert.isString(
            args.initial,
            extTagger('The \'initial\' argument can not be a closure.'),
        );

        acc = STParse.parse(args.initial);
    } else {
        if (list.length === 0) {
            throw new Error(extTagger('Can not reduce an empty list without an initial value.'));
        }

        acc = list[0];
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
        arg.name = 'item';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 2) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'index';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 3) {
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
    if (closure.argumentList.length > 3) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[3].name;
        closure.providedArgumentList[3] = ass;
    }

    if (closure.argumentList.length > 3) {
        closure.providedArgumentList[3].value = JSON.stringify(list);
    }

    let closure_break = false;
    for (let index = start_index; index < list.length; index++) {
        const item = list[index];

        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof acc === 'string'
                ? acc
                : JSON.stringify(acc);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = typeof item === 'string'
                ? item
                : JSON.stringify(item);
        }
        if (closure.argumentList.length > 2) {
            closure.providedArgumentList[2].value = index.toString( );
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
 * STscript CMD `/list-reduceRight` — Reduces a list to a single value using a closure, iterating from right to left.
 *
 * The `list` named argument is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The optional `initial` named argument is resolved from either a
 * variable shorthand or a literal string into the accumulator's starting
 * value. If it is omitted, the last item of the list is used as the
 * starting value instead, and an empty list throws.
 *
 * The list is iterated over from right to left, and the closure is executed
 * for each item. The closure receives the accumulator, the current item,
 * its index, and the full list as arguments, in that order; the names can be
 * changed via the closure's own argument list. The closure's return value
 * is parsed and becomes the next accumulator value.
 *
 * If the reduceRight command hits a break, it returns the previous pipe value instead of the reduced value.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to reduce with.
 *
 * @returns {Promise<string>} The reduced value or the previous pipe value.
 *
 * @throws {TypeError} if `args.list` is a closure.
 * @throws {TypeError} if `args.initial` is a closure.
 * @throws {TypeError} if `args.list` was not parsed into an array.
 * @throws {TypeError} if `val` is not a closure.
 * @throws {Error} if the list is empty and `initial` was not provided.
 */
export async function reduceRightHandler(args, val) {

    STPALib.STAssert.isString(
        args.list,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const list = STParse.varParse(args.list, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The \'list\' argument must be an array.'),
    );

    let acc;
    let end_index;
    if (args.initial !== undefined) {
        STPALib.STAssert.isString(
            args.initial,
            extTagger('The \'initial\' argument can not be a closure.'),
        );

        acc = STParse.parse(args.initial);
        end_index = list.length - 1;
    } else {
        if (list.length === 0) {
            throw new Error(extTagger('Can not reduce an empty list without an initial value.'));
        }

        acc = list[list.length - 1];
        end_index = list.length - 2;
    }

    const closure = val;
    if (closure.argumentList.length === 0) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'acc';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 1) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'item';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 2) {
        const arg = new SlashCommandNamedArgumentAssignment( );
        arg.name = 'index';
        closure.argumentList.push(arg);
    }
    if (closure.argumentList.length === 3) {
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
    if (closure.argumentList.length > 3) {
        const ass = new SlashCommandNamedArgumentAssignment( );
        ass.name = closure.argumentList[3].name;
        closure.providedArgumentList[3] = ass;
    }

    if (closure.argumentList.length > 3) {
        closure.providedArgumentList[3].value = JSON.stringify(list);
    }

    let closure_break = false;
    for (let index = end_index; index >= 0; index--) {
        const item = list[index];

        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof acc === 'string'
                ? acc
                : JSON.stringify(acc);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = typeof item === 'string'
                ? item
                : JSON.stringify(item);
        }
        if (closure.argumentList.length > 2) {
            closure.providedArgumentList[2].value = index.toString( );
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
 * STscript CMD `/list-join` — Joins the elements of a list into a string.
 *
 * The unnamed argument `val` is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The optional `separator` named argument is the string to separate
 * the elements with and defaults to a comma.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The list to join.
 *
 * @returns {Promise<string>} The joined string.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `args.separator` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function joinHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    let separator = ',';
    if (typeof args.separator !== 'undefined') {
        STPALib.STAssert.isString(
            args.separator,
            extTagger('The \'separator\' argument can not be a closure.'),
        );

        separator = args.separator;
    }

    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The value must be an array.'),
    );

    return list.join(separator);
}

/**
 * STscript CMD `/list-slice` — Extracts a section of a list, from start up to, but not including, end.
 *
 * The unnamed argument `val` is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The optional `start` named argument is the index to start extracting at
 * and defaults to the start of the list.
 * The optional `end` named argument is the index to end extracting at
 * and defaults to the end of the list.
 * Negative indices count back from the end of the list.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The list to slice.
 *
 * @returns {Promise<string>} The sliced list as a JSON string.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `args.start` is a closure.
 * @throws {TypeError} if `args.end` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 * @throws {Error} if `args.start` is not a valid integer.
 * @throws {Error} if `args.end` is not a valid integer.
 */
export async function sliceHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    let start;
    if (typeof args.start !== 'undefined') {
        STPALib.STAssert.isString(
            args.start,
            extTagger('The \'start\' argument can not be a closure.'),
        );

        start = STParse.toInteger(args.start);
    }

    let end;
    if (typeof args.end !== 'undefined') {
        STPALib.STAssert.isString(
            args.end,
            extTagger('The \'end\' argument can not be a closure.'),
        );

        end = STParse.toInteger(args.end);
    }

    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(list.slice(start, end));
}

/**
 * STscript CMD `/list-toReversed` — Reverses a list, and returns a new reversed list.
 *
 * The unnamed argument `val` is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The list itself is not mutated; the reversed copy is returned as a JSON string.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The list to reverse.
 *
 * @returns {Promise<string>} The reversed list as a JSON string.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an array.
 */
export async function toReversedHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(list.toReversed( ));
}

/**
 * STscript CMD `/list-toSpliced` — Splices values into a list, and returns a new list with the changes applied.
 *
 * The unnamed argument `val` is either a variable shorthand or an array of
 * the variable shorthand followed by the values to insert.
 *
 * The target list is resolved, and the `start` argument is parsed into the
 * index to start splicing at. The `del` argument is the number of values to
 * remove and defaults to `0`. If `val` is an array, the rest of the unnamed
 * arguments are parsed into values from shorthand/string literals and inserted
 * at the `start` index.
 *
 * The list itself is not mutated; the new list is returned as a JSON string.
 *
 * @param {NamedArguments} args - The start and del arguments,
 * and the STscript scope.
 * @param {UnnamedArguments} val - The list to splice, optionally followed
 * by the values to insert.
 *
 * @returns {Promise<string>} The new list as a JSON string.
 *
 * @throws {TypeError} if `val` or any of its elements are `SlashCommandClosure`.
 * @throws {TypeError} if the `start` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `del` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the list does not resolve to an array.
 * @throws {Error} if `args.start` is not a valid integer.
 * @throws {Error} if `args.del` is not a valid integer.
 */
export async function toSplicedHandler(args, val) {

    const is_arr = Array.isArray(val);

    if (is_arr) {
        STPALib.STAssert.isStringArray(
            val,
            extTagger('None of the unnamed args can be closures.'),
        );
    } else {
        STPALib.STAssert.isString(
            val,
            extTagger('The value can not be a closure.'),
        );
    }

    STPALib.STAssert.isString(
        args.start,
        extTagger('The \'start\' argument can not be a closure.'),
    );

    let delete_count;
    if (args.del === undefined) {
        delete_count = 0;
    } else {
        STPALib.STAssert.isString(
            args.del,
            extTagger('The \'del\' argument can not be a closure.'),
        );

        delete_count = STParse.toInteger(args.del);
    }

    const start = STParse.toInteger(args.start);

    let list;
    if (is_arr) {
        list = STParse.varParse(
            /** @type {string} */
            (val.shift( )),
            args._scope,
        );
    } else {
        list = STParse.varParse(val, args._scope);
    }
    STPALib.STAssert.isArray(
        list,
        extTagger('The first unnamed argument must be an array.'),
    );

    /** @type {unknown[ ]} */
    const sources = [ ];
    if (is_arr) {
        val.forEach((item) => {
            sources.push(STParse.varParse(item, args._scope));
        });
    }

    return JSON.stringify(list.toSpliced(start, delete_count, ...sources));
}

/**
 * STscript CMD `/list-with` — Replaces the element at an index, and returns a new list.
 *
 * The unnamed argument `val` is resolved from either a
 * variable shorthand or a literal string into a list.
 *
 * The `index` named argument is the index of the element to replace,
 * and negative indices count back from the end of the list.
 * The `value` named argument is resolved from either a
 * variable shorthand or a literal string into the replacement value.
 *
 * The list itself is not mutated; the new list is returned as a JSON string.
 *
 * @param {NamedArguments} args - The index and value arguments,
 * and the STscript scope.
 * @param {UnnamedArguments} val - The list to replace the element in.
 *
 * @returns {Promise<string>} The new list as a JSON string.
 *
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if the `index` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `value` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if `val` does not resolve to an array.
 * @throws {Error} if `args.index` is not a valid integer.
 */
export async function withHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.index,
        extTagger('The \'index\' argument can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.value,
        extTagger('The \'value\' argument can not be a closure.'),
    );

    const index = STParse.toInteger(args.index);
    const value = STParse.varParse(args.value, args._scope);

    const list = STParse.varParse(val, args._scope);
    STPALib.STAssert.isArray(
        list,
        extTagger('The value must be an array.'),
    );

    return JSON.stringify(list.with(index, value));
}

/**
 * STscript CMD `/list-of` — Creates a new list from the values of the unnamed arguments.
 *
 * The unnamed arguments `vals` are parsed into values from
 * shorthand/string literals and collected into the new list.
 *
 * @param {NamedArguments} args - The STscript scope.
 * @param {UnnamedArguments} vals - The values to collect into the list.
 *
 * @returns {Promise<string>} The new list as a JSON string.
 *
 * @throws {TypeError} if any elements of `vals` are `SlashCommandClosure`.
 * @throws {TypeError} if `vals` is not an array of unnamed arguments.
 */
export async function ofHandler(args, vals) {

    if (Array.isArray(vals)) {
        STPALib.STAssert.isStringArray(
            vals,
            extTagger('None of the unnamed args can be closures.'),
        );
    } else {
        throw new TypeError(
            extTagger('Expected at least 1 unnamed argument.'),
        );
    }

    const sources = vals.map((item) => {
        return STParse.varParse(item, args._scope);
    });

    return JSON.stringify(sources);
}

/**
 * STscript CMD `/list-concat` — Concatenates values to a list, and returns a new list.
 *
 * The unnamed argument `val` is either a variable shorthand or an array of
 * the variable shorthand followed by the values to concatenate.
 *
 * The target list is resolved, and if `val` is an array, the rest of the
 * unnamed arguments are parsed into values from shorthand/string literals
 * and concatenated to the end of the list. Values that resolve to arrays
 * are flattened into the list one level deep.
 *
 * The list itself is not mutated; the new list is returned as a JSON string.
 *
 * @param {NamedArguments} args - The STscript scope.
 * @param {UnnamedArguments} val - The list to concatenate to, optionally
 * followed by the values to concatenate.
 *
 * @returns {Promise<string>} The new list as a JSON string.
 *
 * @throws {TypeError} if `val` or any of its elements are `SlashCommandClosure`.
 * @throws {TypeError} if the list does not resolve to an array.
 */
export async function concatHandler(args, val) {

    const is_arr = Array.isArray(val);

    if (is_arr) {
        STPALib.STAssert.isStringArray(
            val,
            extTagger('None of the unnamed args can be closures.'),
        );
    } else {
        STPALib.STAssert.isString(
            val,
            extTagger('The value can not be a closure.'),
        );
    }

    let list;
    if (is_arr) {
        list = STParse.varParse(
            /** @type {string} */
            (val.shift( )),
            args._scope,
        );
    } else {
        list = STParse.varParse(val, args._scope);
    }
    STPALib.STAssert.isArray(
        list,
        extTagger('The first unnamed argument must be an array.'),
    );

    /** @type {unknown[ ]} */
    const sources = [ ];
    if (is_arr) {
        val.forEach((item) => {
            sources.push(STParse.varParse(item, args._scope));
        });
    }

    return JSON.stringify(list.concat(...sources));
}
