/**
 * @file Handlers for the SillyTavern slash commands that test predicates on dicts.
 *
 * @see {@link ./predi-cmds.js} - Where these handlers are used to register the slash commands.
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
 * STscript CMD `/dict-every` — Checks if every value in a dict passes a closure.
 *
 * The `dict` named argument is resolved from either a
 * variable shorthand or a literal string into a dict.
 *
 * The dict is iterated over, and the closure is executed for each value.
 * The closure receives the current value, its key, and the full dict as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed into a boolean.
 *
 * Iteration stops at the first value that fails the check; an empty dict
 * always passes. If the closure hits a break or the script is aborted,
 * the previous pipe value is returned instead.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to test each value with.
 *
 * @returns {Promise<string>} Whether every value passed, as a string.
 *
 * @throws {TypeError} if `args.dict` is a closure.
 * @throws {TypeError} if `args.dict` was not parsed into an object.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function everyHandler(args, val) {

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

    let is_every = true;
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
        if (!value_passed) {
            is_every = false;
            break;
        }
    }

    return is_every.toString( );
}


/**
 * STscript CMD `/dict-some` — Checks if at least one value in a dict passes a closure.
 *
 * The `dict` named argument is resolved from either a
 * variable shorthand or a literal string into a dict.
 *
 * The dict is iterated over, and the closure is executed for each value.
 * The closure receives the current value, its key, and the full dict as
 * arguments, in that order; the names can be changed via the closure's own
 * argument list. The closure's return value is parsed into a boolean.
 *
 * Iteration stops at the first value that passes the check; an empty dict
 * never passes. If the closure hits a break or the script is aborted,
 * the previous pipe value is returned instead.
 *
 * @param {NamedArguments} args - Named arguments and STscript scope.
 * @param {UnnamedArguments} val - The closure to test each value with.
 *
 * @returns {Promise<string>} Whether at least one value passed, as a string.
 *
 * @throws {TypeError} if `args.dict` is a closure.
 * @throws {TypeError} if `args.dict` was not parsed into an object.
 * @throws {TypeError} if `val` is not a closure.
 */
export async function someHandler(args, val) {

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

    let is_some = false;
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
            is_some = true;
            break;
        }
    }

    return is_some.toString( );
}


/**
 * STscript CMD `/dict-includes` — Checks if a value is in a dict.
 *
 * The `includes` named argument is resolved from a literal string into a value to search for.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into a dict.
 *
 * The dict's values are checked for membership; key membership is checked by `/dict-has`.
 *
 * The result is returned as a string.
 *
 * @param {NamedArguments} args - The search argument and the STscript scope.
 * @param {UnnamedArguments} val - The dict to search in.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `args.includes` is a closure.
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an object.
 */
export async function includesHandler(args, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.includes,
        extTagger('The \'includes\' argument can not be a closure.'),
    );

    const includes = STParse.parse(args.includes);
    const dict = STParse.varParse(val, args._scope);
    STPALib.STAssert.isObject(
        dict,
        extTagger('The unnamed arg must be a dictionary.'),
    );

    return Object.values(dict).includes(includes).toString( );
}


/**
 * STscript CMD `/dict-has` — Checks if a dict has a key.
 *
 * The `key` named argument is resolved from a literal string into the key to search for.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into a dict.
 *
 * The result is returned as a string.
 *
 * @param {NamedArguments} args - The key argument and the STscript scope.
 * @param {UnnamedArguments} val - The dict to search in.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `args.key` is a closure.
 * @throws {TypeError} if `val` is a closure.
 * @throws {TypeError} if `val` does not resolve to an object.
 */
export async function hasHandler(args, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.key,
        extTagger('The \'key\' argument can not be a closure.'),
    );

    const key = STParse.parse(args.key);
    const dict = STParse.varParse(val, args._scope);
    STPALib.STAssert.isObject(
        dict,
        extTagger('The unnamed arg must be a dictionary.'),
    );

    return Object.hasOwn(dict, key).toString( );
}


/**
 * STscript CMD `/dict-isDict` — Checks if a value is a dict.
 *
 * The `val` unnamed argument is resolved from either a
 * variable shorthand or a literal string into the appropriate datatype.
 *
 * `val` is checked if it is an object that is not an array, and the result is returned as a string.
 *
 * @param {NamedArguments} scope - Named arguments and STscript scope.
 * Only the scope is used for parsing scope variable shorthands.
 * @param {UnnamedArguments} val - The value to check.
 *
 * @returns {Promise<string>} The result as a string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 */
export async function isDictHandler(scope, val) {
    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const parsed_dict = STParse.varParse(val, scope._scope);

    const is_dict = typeof parsed_dict === 'object'
        && parsed_dict !== null
        && !Array.isArray(parsed_dict);

    return is_dict.toString( );
}
