

/**
 *
 * @param {string|string[]} str
 *
 * @returns {string}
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
 *
 * @param {HelpDescription} description
 * @param {HelpExamples} examples
 *
 * @returns {string}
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
