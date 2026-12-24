import { formatTab, formatList } from './export.mjs';

const summary = document.querySelector('#summary');
const status = document.querySelector('#status');
const manual = document.querySelector('textarea');

async function copy(markdown) {
    manual.hidden = true;
    manual.value = '';
    try {
        await navigator.clipboard.writeText(markdown);
        status.textContent = 'Copied.';
    } catch {
        status.textContent = 'Automatic copy failed. Copy the selected Markdown manually.';
        manual.value = markdown;
        manual.hidden = false;
        manual.focus();
        manual.select();
    }
}

function download(markdown, date) {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'open_tabs_' + date.toISOString().replaceAll(':', '-') + '.md';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

function renderRow({ title, address, href, markdown }) {
    const row = document.createElement('tr');
    const group = document.createElement('div');
    group.className = 'title-cell';
    const button = document.createElement('button');
    button.className = 'copy-btn';
    button.textContent = 'Copy';
    button.addEventListener('click', () => copy(markdown));
    group.append(title, button);
    row.insertCell().append(group);

    const cell = row.insertCell();
    if (href) {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        cell.append(link);
    } else {
        cell.textContent = address;
    }
    return row;
}

async function load() {
    const current = await chrome.tabs.getCurrent();
    const tabs = await chrome.tabs.query({});
    const rows = tabs.filter(tab => tab.id !== current.id).map(formatTab);
    const date = new Date();
    const timestamp = date.toLocaleString();
    const markdown = formatList(rows, timestamp);
    const body = document.querySelector('tbody');
    for (const row of rows) body.append(renderRow(row));

    summary.textContent = rows.length + ' tabs • ' + timestamp;
    const copyAll = document.querySelector('#copy');
    const save = document.querySelector('#download');
    copyAll.addEventListener('click', () => copy(markdown));
    save.addEventListener('click', () => download(markdown, date));
    copyAll.disabled = save.disabled = false;
}

load().catch(error => {
    console.error('Could not list tabs:', error);
    summary.textContent = 'Could not list tabs. Reload this page to retry.';
});
