/**
 * @file Handlers for the SillyTavern slash commands that search dicts.
 *
 * @see {@link ./search-cmds.js} - Where these handlers are used to register the slash commands.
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
 * STscript CMD `/dict-find` — Gets the first value in a dict that passes a closure.
 *
 * The `dict` named argument is resolved from either a
 * variable shorthand or a literal string into a dict.
 *
 * The dict is iterated over, and the closure is executed for each value.
 * The closure receives the current value, its key, and the full dict as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed into a boolean.
 *
 * if a boolean value is passed to the `last` argument, the dict is
 * iterated from the end and the last matching value is returned instead.
 *
 * Iteration stops at the first value that passes the check. If the closure
 * hits a break or the script is aborted, the previous pipe value is
 * returned instead.
 *
 * The value is returned as a string.
 * an empty string is returned if no value in the dict matched the closure.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to test each value with.
 *
 * @returns {Promise<string>} The found value as a string.
 *
 * @throws {TypeError} if `args.dict` is a closure.
 * @throws {TypeError} if `args.last` is a closure.
 * @throws {TypeError} if `args.dict` was not parsed into an object.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function findHandler(args, val) {

    STPALib.STAssert.isString(
        args.dict,
        extTagger('The \'dict\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    let find_last = false;
    if (args.last !== undefined) {
        STPALib.STAssert.isString(
            args.last,
            extTagger('The \'last\' argument can not be a closure.'),
        );

        find_last = STParse.toBoolean(args.last);
    }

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

    const iter = find_last
        ? Object.entries(dict).reverse( )
        : Object.entries(dict);

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(dict);
    }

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

        if (result.isAborted || result.isBreak) return args._scope.pipe;

        const value_passed = STParse.toBoolean(result.pipe);
        if (value_passed) {
            return typeof value === 'string'
                ? value
                : JSON.stringify(value);
        }
    }

    return '';
}
