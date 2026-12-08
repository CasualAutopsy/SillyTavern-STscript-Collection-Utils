const {
    SlashCommandBreakController,
    SlashCommandNamedArgumentAssignment,
} = await getUnstableContext.category('$SlashCommand/Closures');

/**
 * @typedef {import('/scripts/slash-commands/SlashCommandBreakController.js').SlashCommandBreakController} SlashCommandBreakController
 * @typedef {import('/scripts/slash-commands/SlashCommandClosure.js').SlashCommandClosure} SlashCommandClosure
 */

/**
 *
 * @returns {SlashCommandBreakController}
 */
export function scopeBreaker( ) {
    return new SlashCommandBreakController( );
}

/**
 *
 * @param {SlashCommandClosure} closure
 * @param  {...string} args
 *
 * @returns {SlashCommandClosure}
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
