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
    STPALib.STAssert.isArray(list, extTagger('The first unnamed argument must be an array.'));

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

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    /** @type {number} */
    let pop_n;
    if (typeof args.n !== 'undefined') {
        STPALib.STAssert.isString(
            args.n,
            extTagger('The \'n\' argument can not be a closure.'),
        );

        pop_n = STParse.toNumber(args.n);
    } else {
        pop_n = 1;
    }

    const { get, set } = STParse.mutParse(val, args._scope);

    const list = get( );
    STPALib.STAssert.isArray(list, extTagger('The unnamed argument must be an array.'));

    if (pop_n > 1) {
        if (pop_n > list.length) {
            pop_n = list.length;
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
            : String(popped);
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

    STPALib.STAssert.isString(
        val,
        extTagger('The value can not be a closure.'),
    );

    /** @type {number} */
    let pop_n;
    if (typeof args.n !== 'undefined') {
        STPALib.STAssert.isString(
            args.n,
            extTagger('The \'n\' argument can not be a closure.'),
        );

        pop_n = STParse.toNumber(args.n);
    } else {
        pop_n = 1;
    }

    const { get, set } = STParse.mutParse(val, args._scope);

    const list = get( );
    STPALib.STAssert.isArray(
        list,
        extTagger('The unnamed argument must be an array.'),
    );

    if (pop_n > 1) {
        if (pop_n > list.length) {
            pop_n = list.length;
        }

        const popped = [ ];

        for (let i = 0; i < pop_n; i++) {
            popped.unshift(list.shift( ));
        }

        set(list);

        return JSON.stringify(popped);
    } else {
        const popped = list.shift( );
        set(list);

        return typeof popped === 'string'
            ? popped
            : String(popped);
    }
}
