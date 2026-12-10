/**
 * @file Handlers for the SillyTavern slash commands that filter collections.
 *
 * @see {@link ./filter-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';
import { scopeBreaker, closureArgHandler } from '../../../utils/closures.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand.js').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand.js').UnnamedArguments} UnnamedArguments
 */

/**
 * STscript CMD `/coll-filter` — Filters a collection with a closure, keeping the values that pass.
 *
 * The `coll` named argument is resolved from either a variable shorthand
 * or a literal string into a list or a dictionary, and is iterated over.
 * The closure receives the current value, its key, and the full collection
 * in that order, and its return value is parsed into a boolean.
 *
 * The filtered list is returned as a JSON string. A break returns the
 * previous pipe value instead; an abort returns the values kept so far.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to filter the collection with.
 *
 * @returns {Promise<string>} The filtered list as a JSON string or the previous pipe value.
 *
 * @throws {TypeError} if `args.coll` is a closure.
 * @throws {TypeError} if `args.coll` does not resolve to a list or a dictionary.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function filterHandler(args, val) {

    STPALib.STAssert.isString(
        args.coll,
        extTagger('The \'list\' argument can not be a closure.'),
    );
    STPALib.STAssert.isClosure(
        val,
        extTagger('The unnamed argument must be a closure.'),
    );

    const coll = STParse.varParse(args.coll, args._scope);
    if (typeof coll !== 'object' || coll === null)
        throw new TypeError(extTagger('The "coll" argument must be a list or a dictionary.'));


    const closure = closureArgHandler(val, 'value', 'key', 'coll');

    let iter;
    if (Array.isArray(coll)) {
        iter = coll.entries( ).toArray( );
    } else {
        iter = Object.entries(coll);
    }

    if (closure.argumentList.length > 2) {
        closure.providedArgumentList[2].value = JSON.stringify(coll);
    }

    let closure_break = false;
    const filtered_list = [ ];
    for (const [key, value] of iter) {
        if (closure.argumentList.length > 0) {
            closure.providedArgumentList[0].value = typeof value === 'string'
                ? value
                : JSON.stringify(value);
        }
        if (closure.argumentList.length > 1) {
            closure.providedArgumentList[1].value = typeof key === 'string'
                ? key
                : key.toString( );
        }

        closure.breakController = scopeBreaker( );

        // eslint-disable-next-line no-await-in-loop
        const result = await closure.execute( );

        if (result.isAborted) break;
        if (result.isBreak) {
            closure_break = true;
            break;
        }

        const keep_item = STParse.toBoolean(result.pipe);
        if (keep_item) {
            filtered_list.push(value);
        }
    }

    if (closure_break) {
        return args._scope.pipe;
    }

    return JSON.stringify(filtered_list);
}
