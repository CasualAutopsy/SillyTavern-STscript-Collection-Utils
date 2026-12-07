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
