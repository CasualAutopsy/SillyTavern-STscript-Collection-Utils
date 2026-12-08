/**
 * @file Helpers that build the help strings shown by the
 * STscript slash commands auto-complete menu.
 */

/**
 * Builds a simple help string for a slash command.
 *
 * The help text is wrapped in a `<p>` element, and the `!%` and `/%`
 * markers are replaced with `<code>` and `</code>`.
 *
 * @param {string|string[]} str - The help text, or the lines of help text joined with newlines.
 *
 * @returns {string} The help string as HTML.
 */
export function simpleHelp(str) {
    let help_string = '<p>';
    if (Array.isArray(str)) {

        help_string += str.join('\n')
            .replaceAll(/!%/g, '<code>')
            .replaceAll(/\/%/g, '</code>');
    } else {

        help_string += str
            .replaceAll(/!%/g, '<code>')
            .replaceAll(/\/%/g, '</code>');
    }
    help_string += '</p>';

    return help_string;
}

/**
 * @typedef {(string|string[])[]} HelpDescription
 * @typedef {[script: string, desc: string][]} HelpExamples
 */

/**
 * Builds a complex help string for a slash command.
 *
 * The description paragraphs are wrapped in `<p>` elements inside a `<div>`,
 * and the examples are rendered as a list of `<pre><code>` blocks with their
 * descriptions. The `!%` and `/%` markers in the description and in the example
 * descriptions are replaced with `<code>` and `</code>`.
 *
 * @param {HelpDescription} description - The help text paragraphs; each entry is either a single string or an array of lines joined with newlines.
 * @param {HelpExamples} examples - The examples as `[script, description]` pairs; the script is shown verbatim in a code block.
 *
 * @returns {string} The help string as HTML.
 */
export function complexHelp(description, examples) {

    let help_desc = '<div>';
    for (const text of description) {

        if (Array.isArray(text)) {
            help_desc += /* html */`<p>${text.join('\n')}</p>`
                .replaceAll(/!%/g, '<code>')
                .replaceAll(/\/%/g, '</code>');

        } else {
            help_desc += /* html */`<p>${text}</p>`
                .replaceAll(/!%/g, '<code>')
                .replaceAll(/\/%/g, '</code>');
        }
    }
    help_desc += '</div>';

    let help_ex = '<div><strong>Example:</strong><ul>';
    for (const texts of examples) {
        const script_sec = /* html */`<pre><code class="language-stscript">${texts[0]}</code></pre>`;
        const desc_sec = /* html */`<span>${texts[1]}</span>`
            .replaceAll(/!%/g, '<code>')
            .replaceAll(/\/%/g, '</code>');

        help_ex += /* html */`<li>${script_sec}${desc_sec}</li>`;
    }
    help_ex += '</ul></div>';

    return help_desc + help_ex;
}
