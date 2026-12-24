function singleLine(value = '') {
    return value.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, ' ').trim();
}

function webLink(value) {
    try {
        const url = new URL(value);
        return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
    } catch {
        return null;
    }
}

// Use a delimiter longer than any run of backticks in the address.
function codeSpan(value) {
    const width = Array.from(value.matchAll(/`+/g), match => match[0].length)
        .reduce((max, length) => Math.max(max, length), 0);
    const fence = '`'.repeat(width + 1);
    return fence + ' ' + value + ' ' + fence;
}

export function formatTab(tab) {
    const title = singleLine(tab.title) || 'Untitled';
    const address = singleLine(tab.url || tab.pendingUrl) || 'URL unavailable';
    const href = webLink(address);
    const label = title.replace(/[\\[\]()<>`~*_&!|#.+\-]/g, '\\$&');
    // Angle delimiters contain unmatched parentheses. Escape Markdown
    // backslashes and entity openers without changing query parameters.
    const markdown = href
        ? '[' + label + '](<' + href.replace(/[\\&]/g, '\\$&') + '>)'
        : label + ' — ' + codeSpan(address);
    return { title, address, href, markdown };
}

export function formatList(rows, timestamp) {
    return ['# Open Tabs - ' + timestamp, '', ...rows.map(row => '- ' + row.markdown)].join('\n');
}
