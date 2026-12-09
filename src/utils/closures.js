/**
 * @file Closure utilities for driving STscript closures from list and dict commands.
 */

const {
    SlashCommandBreakController,
    SlashCommandNamedArgumentAssignment,
} = await getUnstableContext.category('$SlashCommand/Closures');

/**
 * @typedef {import('/scripts/slash-commands/SlashCommandBreakController.js').SlashCommandBreakController} SlashCommandBreakController
 * @typedef {import('/scripts/slash-commands/SlashCommandClosure.js').SlashCommandClosure} SlashCommandClosure
 */

/**
 * Creates a fresh closure break controller.
 *
 * Assign the result to a closure's `breakController` before executing
 * the closure, so that the closure can signal a break to the driving loop.
 *
 * @returns {SlashCommandBreakController} A new break controller.
 */
export function scopeBreaker( ) {
    return new SlashCommandBreakController( );
}

/**
 * Pads a closure with default-named argument assignments.
 *
 * For each provided name, a name-only `SlashCommandNamedArgumentAssignment`
 * is created at that index: appended to the closure's `argumentList` if the
 * list is shorter, and written into `providedArgumentList` (replacing any
 * existing entry) so the caller can set values on it afterwards.
 *
 * @param {SlashCommandClosure} closure - The closure to pad.
 * @param {...string} args - The default argument names, e.g. `'item'`, `'index'`, `'list'`.
 *
 * @returns {SlashCommandClosure} The same closure, with its argument lists padded.
 */
export function closureArgHandler(closure, ...args) {
    const args_iter = args.entries( );

    for (const [index, item] of args_iter) {
        if (closure.argumentList.length === index) {
            const arg = new SlashCommandNamedArgumentAssignment( );
            arg.name = item;
            closure.argumentList.push(arg);
        }

        if (closure.argumentList.length > index) {
            const ass = new SlashCommandNamedArgumentAssignment( );
            ass.name = closure.argumentList[index].name;
            closure.providedArgumentList[index] = ass;
        }
    }

    return closure;
}
