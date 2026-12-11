/**
 * @file Handlers for the SillyTavern slash commands that mutate lists.
 *
 * @see {@link ./mut-cmds.js} - Where these handlers are used to register the slash commands.
 */

import { extTagger } from '../../../utils/logging.js';

const { STParse } = STPALib;

/**
 * @typedef {import('/scripts/slash-commands/SlashCommand').NamedArguments} NamedArguments
 * @typedef {import('/scripts/slash-commands/SlashCommand').UnnamedArguments} UnnamedArguments
 */


/**
 * STscript CMD `/list-push` — Pushes values to a list, and returns the new length or list.
 *
 * The first unnamed argument is resolved from either
 * a variable shorthand or a literal string into a
 * getter and setter function for retrieving and mutating the variable.
 *
 * The target list is retrieved, and the rest of the
 * unnamed arguments `vals` are parsed into values from shorthand/string literals.
 *
 * All the other parsed arguments are then pushed into the target list,
 * and the setter function is used to mutate the target list's SillyTavern variable.
 *
 * If the `getLength` argument is set to `true`, the stringified new length of the list is returned.
 * Otherwise, the list is returned as a JSON string.
 *
 * @param {NamedArguments} args -  The getLength argument, and the STscript scope.
 * @param {UnnamedArguments} vals - The list to push to followed by the values to push.
 *
 * @returns {Promise<string>}  The stringified new length of the list or the new list as a JSON string.
 *
 * @throws {TypeError} if any elements of `vals` are `SlashCommandClosure`.
 * @throws {TypeError} if `vals` does not resolve to an array.
 * @throws {TypeError} if the `getLength` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `target` argument does not resolve to an array.
 */
export async function pushHandler(args, vals) {

    if (Array.isArray(vals)) {
        STPALib.STAssert.isStringArray(
            vals,
            extTagger('None of the unnamed args can be closures.'),
        );
    } else {

        throw new TypeError(
            extTagger('Expected at least 2 unnamed arguments.'),
        );
    }

    /** @type {boolean} */
    let get_length;

    if (typeof args.getLength !== 'undefined') {
        STPALib.STAssert.isString(
            args.getLength,
            extTagger('The \'getLength\' argument can not be a closure.'),
        );

        get_length = STParse.toBoolean(args.getLength);
    } else {
        get_length = false;
    }

    const { get, set } = STParse.mutParse(
        /** @type {string} */ (vals.shift( )),
        args._scope,
    );

    const list = get( );
    STPALib.STAssert.isArray(
        list,
        extTagger('The first unnamed argument must be an array.'),
    );

    const sources = vals.map((item) => {
        return STParse.varParse(item, args._scope);
    });

    const new_length = list.push(...sources);
    set(list);

    return get_length === true
        ? String(new_length)
        : JSON.stringify(list);
}


/**
 * STscript CMD `/list-pop` — Pops values from a list.
 *
 * The first unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string into a
 * getter and setter function for retrieving and mutating the variable.
 *
 * The list is retrieved, and values are popped from the list.
 * If the `n` argument is set and it's value is greater than `1`,
 * multiple values are popped from the list and returned as a JSON string.
 * Otherwise, a single value is popped from the list and returned as a string.
 *
 * @param {NamedArguments} args - The n argument, and the STscript scope.
 * @param {UnnamedArguments} val - The list to pop from. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified popped value(s).
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if the `n` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `val` argument does not resolve to an array.
 */
export async function popHandler(args, val) {

    /** @type {number} */
    let pop_n;

    STPALib.STAssert.isString(
        val,
        extTagger('The unnamed argument can not be a closure.'),
    );

    if (typeof args.n !== 'undefined') {
        STPALib.STAssert.isString(
            args.n,
            extTagger('The "n" argument can not be a closure.'),
        );

        pop_n = STParse.toInteger(args.n);
    } else {
        pop_n = 1;
    }

    const { get, set } = STParse.mutParse(val, args._scope);

    const list = get( );
    STPALib.STAssert.isArray(
        list,
        extTagger('The unnamed argument must be a list.'),
    );

    if (pop_n > 1) {
        if (pop_n > list.length) {
            set([ ]);

            JSON.stringify(list);
        }

        const popped = [ ];

        for (let i = 0; i < pop_n; i++) {
            popped.unshift(list.pop( ));
        }

        set(list);

        return JSON.stringify(popped);
    } else {
        const popped = list.pop( );
        set(list);

        return typeof popped === 'string'
            ? popped
            : JSON.stringify(popped);
    }
}


/**
 * STscript CMD `/list-unshift` — Un-shifts values to a list, and returns the new length or list.
 *
 * The first unnamed argument is resolved from either
 * a variable shorthand or a literal string into a
 * getter and setter function for retrieving and mutating the variable.
 *
 * The target list is retrieved, and the rest of the
 * unnamed arguments `vals` are parsed into values from shorthand/string literals.
 *
 * All the other parsed arguments are then un-shifted into the target list,
 * and the setter function is used to mutate the target list's SillyTavern variable.
 *
 * If the `getLength` argument is set to `true`, the stringified new length of the list is returned.
 * Otherwise, the list is returned as a JSON string.
 *
 * @param {NamedArguments} args -  The getLength argument, and the STscript scope.
 * @param {UnnamedArguments} vals - The list to un-shift to followed by the values to un-shift.
 *
 * @returns {Promise<string>}  The stringified new length of the list or the new list as a JSON string.
 *
 * @throws {TypeError} if any elements of `vals` are `SlashCommandClosure`.
 * @throws {TypeError} if `vals` does not resolve to an array.
 * @throws {TypeError} if the `getLength` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `target` argument does not resolve to an array.
 */
export async function unshiftHandler(args, vals) {

    if (Array.isArray(vals)) {
        STPALib.STAssert.isStringArray(
            vals,
            extTagger('None of the unnamed args can be closures.'),
        );
    } else {

        throw new TypeError(
            extTagger('Expected at least 2 unnamed arguments.'),
        );
    }

    /** @type {boolean} */
    let get_length;

    if (typeof args.getLength !== 'undefined') {
        STPALib.STAssert.isString(
            args.getLength,
            extTagger('The \'getLength\' argument can not be a closure.'),
        );

        get_length = STParse.toBoolean(args.getLength);
    } else {
        get_length = false;
    }

    const { get, set } = STParse.mutParse(
        /** @type {string} */ (vals.shift( )),
        args._scope,
    );

    const list = get( );
    STPALib.STAssert.isArray(
        list,
        extTagger('The first unnamed argument must be an array.'),
    );

    const sources = vals.map((item) => {
        return STParse.varParse(item, args._scope);
    });

    const new_length = list.unshift(...sources);
    set(list);

    return get_length === true
        ? String(new_length)
        : JSON.stringify(list);
}


/**
 * STscript CMD `/list-shift` — Shifts values from a list.
 *
 * The first unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string into a
 * getter and setter function for retrieving and mutating the variable.
 *
 * The list is retrieved, and values are shifted from the list.
 * If the `n` argument is set and it's value is greater than `1`,
 * multiple values are shifted from the list and returned as a JSON string.
 * Otherwise, a single value is shifted from the list and returned as a string.
 *
 * @param {NamedArguments} args - The n argument, and the STscript scope.
 * @param {UnnamedArguments} val - The list to shift from. Must be a literal string.
 *
 * @returns {Promise<string>} The stringified shifted value(s).
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if the `n` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `val` argument does not resolve to an array.
 */
export async function shiftHandler(args, val) {

    /** @type {number} */
    let shift_n;

    STPALib.STAssert.isString(
        val,
        extTagger('The unnamed argument can not be a closure.'),
    );

    if (typeof args.n !== 'undefined') {
        STPALib.STAssert.isString(
            args.n,
            extTagger('The "n" argument can not be a closure.'),
        );

        shift_n = STParse.toInteger(args.n);
    } else {
        shift_n = 1;
    }

    const { get, set } = STParse.mutParse(val, args._scope);

    const list = get( );
    STPALib.STAssert.isArray(
        list,
        extTagger('The unnamed argument must be a list.'),
    );

    if (shift_n > 1) {
        if (shift_n > list.length) {
            set([ ]);

            JSON.stringify(list);
        }

        const shifted = [ ];

        for (let i = 0; i < shift_n; i++) {
            shifted.push(list.shift( ));
        }

        set(list);

        return JSON.stringify(shifted);
    } else {
        const popped = list.shift( );
        set(list);

        return typeof popped === 'string'
            ? popped
            : JSON.stringify(popped);
    }
}


/**
 * STscript CMD `/list-splice` — Splices values into a list, and returns the removed values or the new list.
 *
 * The unnamed argument `val` is either a variable shorthand or an array of
 * the variable shorthand followed by the values to insert. It is resolved
 * into a getter and setter function for retrieving and mutating the variable.
 *
 * The target list is retrieved, and the `start` argument is parsed into the
 * index to start splicing at. The `del` argument is the number of values to
 * remove and defaults to `0`. If `val` is an array, the rest of the unnamed
 * arguments are parsed into values from shorthand/string literals and inserted
 * at the `start` index.
 *
 * The setter function is used to mutate the target list's SillyTavern variable.
 *
 * If the `getDel` argument is set to `true`, the removed values are returned
 * as a JSON string. Otherwise, the list is returned as a JSON string.
 *
 * @param {NamedArguments} args - The start, del and getDel arguments,
 * and the STscript scope.
 * @param {UnnamedArguments} val - The list to splice, optionally followed
 * by the values to insert.
 *
 * @returns {Promise<string>} The removed values or the new list as a JSON string.
 *
 * @throws {TypeError} if `val` or any of its elements are `SlashCommandClosure`.
 * @throws {TypeError} if the `start` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `del` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `getDel` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the list does not resolve to an array.
 */
export async function spliceHandler(args, val) {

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

    /** @type {number} */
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

    /** @type {boolean} */
    let get_del;
    if (args.getDel === undefined) {
        get_del = true;
    } else {
        STPALib.STAssert.isString(
            args.getDel,
            extTagger('The \'getDel\' argument can not be a closure.'),
        );

        get_del = STParse.toBoolean(args.getDel);
    }

    const start = STParse.toInteger(args.start);

    let mutable;
    if (is_arr) {
        mutable = STParse.mutParse(
            /** @type {string} */
            (val.shift( )),
            args._scope,
        );
    } else {
        mutable = STParse.mutParse(val, args._scope);
    }

    const list = mutable.get( );
    STPALib.STAssert.isArray(
        list,
        extTagger('The first unnamed argument must be an array.'),
    );

    /** @type {unknown[]} */
    const sources = [ ];
    if (is_arr) {
        val.forEach((item) => {
            sources.push(STParse.varParse(item, args._scope));
        });
    }

    const removed = list.splice(start, delete_count, ...sources);
    mutable.set(list);

    return get_del
        ? JSON.stringify(removed)
        : JSON.stringify(list);
}


/**
 * STscript CMD `/list-copyWithin` — Copies part of a list to another position within the same list.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string into a
 * getter and setter function for retrieving and mutating the variable.
 *
 * The `target` named argument is the index to copy to.
 * The `start` named argument is the index to start copying from
 * and defaults to the target index plus one.
 * The `end` named argument is the index to end copying at
 * and defaults to the end of the list.
 *
 * The setter function is used to mutate the target list's SillyTavern variable,
 * and the mutated list is returned as a JSON string.
 *
 * @param {NamedArguments} args - The target, start and end arguments,
 * and the STscript scope.
 * @param {UnnamedArguments} val - The list to copy within. Must be a literal string.
 *
 * @returns {Promise<string>} The mutated list as a JSON string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if the `target` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `start` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `end` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `val` argument does not resolve to an array.
 */
export async function copyWithinHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.target,
        extTagger('The \'target\' argument can not be a closure.'),
    );

    /** @type {number} */
    let start;
    if (typeof args.start !== 'undefined') {
        STPALib.STAssert.isString(
            args.start,
            extTagger('The \'start\' argument can not be a closure.'),
        );

        start = STParse.toInteger(args.start);
    } else {

        throw new Error('The \'start\' argument is required.');
    }

    /** @type {number | undefined} */
    let end;
    if (typeof args.end !== 'undefined') {
        STPALib.STAssert.isString(
            args.end,
            extTagger('The \'end\' argument can not be a closure.'),
        );

        end = STParse.toInteger(args.end);
    }

    const target = STParse.toInteger(args.target);

    const { get, set } = STParse.mutParse(val, args._scope);

    const list = get( );
    STPALib.STAssert.isArray(
        list,
        extTagger('The unnamed argument must be an array.'),
    );

    list.copyWithin(target, start, end);
    set(list);

    return JSON.stringify(list);
}


/**
 * STscript CMD `/list-fill` — Fills a section of a list with a value.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string into a
 * getter and setter function for retrieving and mutating the variable.
 *
 * The `value` named argument is the value to fill with.
 * The `start` named argument is the index to start filling at
 * and defaults to the start of the list.
 * The `end` named argument is the index to end filling at
 * and defaults to the end of the list.
 *
 * The setter function is used to mutate the target list's SillyTavern variable,
 * and the mutated list is returned as a JSON string.
 *
 * @param {NamedArguments} args - The value, start and end arguments,
 * and the STscript scope.
 * @param {UnnamedArguments} val - The list to fill. Must be a literal string.
 *
 * @returns {Promise<string>} The mutated list as a JSON string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if the `value` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `start` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `end` argument is a `SlashCommandClosure`.
 * @throws {TypeError} if the `val` argument does not resolve to an array.
 */
export async function fillHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );
    STPALib.STAssert.isString(
        args.value,
        extTagger('The \'value\' argument can not be a closure.'),
    );

    /** @type {number | undefined} */
    let start;
    if (typeof args.start !== 'undefined') {
        STPALib.STAssert.isString(
            args.start,
            extTagger('The \'start\' argument can not be a closure.'),
        );

        start = STParse.toInteger(args.start);
    }

    /** @type {number | undefined} */
    let end;
    if (typeof args.end !== 'undefined') {
        STPALib.STAssert.isString(
            args.end,
            extTagger('The \'end\' argument can not be a closure.'),
        );

        end = STParse.toInteger(args.end);
    }

    const value = STParse.varParse(args.value, args._scope);

    const { get, set } = STParse.mutParse(val, args._scope);

    const list = get( );
    STPALib.STAssert.isArray(
        list,
        extTagger('The unnamed argument must be an array.'),
    );

    list.fill(value, start, end);
    set(list);

    return JSON.stringify(list);
}


/**
 * STscript CMD `/list-reverse` — Reverses a list in place.
 *
 * The unnamed argument `val` is resolved from either
 * a variable shorthand or a literal string into a
 * getter and setter function for retrieving and mutating the variable.
 *
 * The list is retrieved, reversed in place,
 * and the setter function is used to mutate the list's SillyTavern variable.
 *
 * @param {NamedArguments} args - The STscript scope.
 * @param {UnnamedArguments} val - The list to reverse. Must be a literal string.
 *
 * @returns {Promise<string>} The reversed list as a JSON string.
 *
 * @throws {TypeError} if `val` is a `SlashCommandClosure`.
 * @throws {TypeError} if the `val` argument does not resolve to an array.
 */
export async function reverseHandler(args, val) {

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    const { get, set } = STParse.mutParse(val, args._scope);

    const list = get( );
    STPALib.STAssert.isArray(
        list,
        extTagger('The unnamed argument must be an array.'),
    );

    list.reverse( );
    set(list);

    return JSON.stringify(list);
}
