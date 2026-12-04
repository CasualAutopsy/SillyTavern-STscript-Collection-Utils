/**
 * @file Extension logging utilities.
 */

/** @import { } from '../../global' */

/**
 * Extension logging methods.
 *
 * Use in cases where the logged info is only useful to the developer,
 * contributor, or modders.
 */
export const extLogger = {
    /**
     * Log a debug message.
     */
    debug: console.debug.bind(console, '[Coll-Utils] '),
    /**
     * Log an info message.
     */
    info: console.info.bind(console, '[Coll-Utils] '),
    /**
     * Log a message.
     */
    log: console.log.bind(console, '[Coll-Utils] '),
    /**
     * Log a warning message.
     */
    warn: console.warn.bind(console, '[Coll-Utils] '),
    /**
     * Log an error message.
     */
    error: console.error.bind(console, '[Coll-Utils] '),
};

/**
 * Toastr notification display methods.
 *
 * Use in cases where the logged info would be useful for the user,
 * or if it's an issue that they are likely to be able to handle themselves.
 */
export const extNotify = {
    /**
     * Display an info message.
     */// @ts-expect-error - Core SillyTavern typing issue.
    info: toastr.info.bind(toastr, '[Coll-Utils] '),
    /**
     * Display a success message.
     */// @ts-expect-error - Core SillyTavern typing issue.
    success: toastr.success.bind(toastr, '[Coll-Utils] '),
    /**
     * Display a warning message.
     */// @ts-expect-error - Core SillyTavern typing issue.
    warning: toastr.warning.bind(toastr, '[Coll-Utils] '),
    /**
     * Display an error message.
     */// @ts-expect-error - Core SillyTavern typing issue.
    error: toastr.error.bind(toastr, '[Coll-Utils] '),
};

/**
 * Tags a string with the extension logging prefix.
 *
 * @param {string} string - The string to tag.
 *
 * @returns {string} The tagged string.
 */
export function extTagger(string) {
    return `[Coll-Utils] ${string}`;
}
