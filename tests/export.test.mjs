import test from 'node:test';
import assert from 'node:assert/strict';
import { formatTab, formatList } from '../list-tab-extension/export.mjs';

test('titles are single-line labels and favicon metadata is discarded', () => {
    const row = formatTab({
        title: 'A [b](c)\\\n</script>',
        url: 'https://example.test/',
        favIconUrl: '" onerror="unexpected'
    });
    assert.equal(row.markdown, '[A \\[b\\]\\(c\\)\\\\ \\</script\\>](<https://example.test/>)');
    assert.ok(!Object.hasOwn(row, 'favIconUrl'));
});

test('web destinations contain unmatched parentheses and escape entities', () => {
    const row = formatTab({ title: 'T', url: 'https://example.test/a) b>?k=1&copy;=2' });
    assert.equal(row.markdown, '[T](<https://example.test/a)%20b%3E?k=1\\&copy;=2>)');
});

test('non-web addresses stay literal even with embedded backticks', () => {
    for (const url of ['edge://settings', 'chrome://newtab', 'file:///a', 'javascript:x', 'data:text/html,x', 'bad url']) {
        const row = formatTab({ url: url + '``' });
        assert.equal(row.href, null);
        assert.equal(row.markdown, 'Untitled — ``` ' + url + '`` ```');
    }
});

test('missing and pending URLs preserve list order', () => {
    const rows = [{}, { pendingUrl: 'http://example.test' }].map(formatTab);
    assert.equal(formatList(rows, 'now'),
        '# Open Tabs - now\n\n- Untitled — ` URL unavailable `\n- [Untitled](<http://example.test/>)');
});

test('control characters cannot split one record across list items', () => {
    for (let i = 0; i < 256; i++) {
        const value = 'a' + String.fromCharCode(i) + 'b';
        const row = formatTab({ title: value, url: value });
        assert.doesNotMatch(row.markdown, /[\r\n]/);
    }
});
