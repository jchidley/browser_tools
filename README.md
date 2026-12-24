# Browser Tools

Simple browser utilities for tab management and link copying.

## Tab Lister Extension

Tab Lister opens a snapshot of accessible tabs across windows, excluding the new report itself. Reload the report to refresh it. **Copy** exports one row, **Copy All** exports the full Markdown list, and **Download .md** saves the same list. If clipboard access fails, select and copy from the manual text box.

The report is a packaged Manifest V3 page. It renders titles as text, ignores site favicons and does not embed tab data in scripts. Only HTTP(S) addresses become links. Other addresses, including browser settings and local files, appear as text and export as Markdown code spans.

This is experimental, not a guarantee of safety for untrusted metadata or every Markdown renderer. Do not use arbitrary untrusted pages or a personal browsing profile to test it. Exported titles/URLs may contain private data and tokens; protect downloaded files and clipboard contents.

## Blank New Tab Extension

Replaces the default new-tab page with an empty page that follows the browser's light or dark color scheme. See [details](blank-new-tab-extension/README.md).

## Loading either extension for testing (Edge or Chrome)

Use an explicitly approved disposable test profile with synthetic tabs.

1. Open `edge://extensions/` or `chrome://extensions/`.
2. Enable **Developer mode** and click **Load unpacked**.
3. Select `list-tab-extension` or `blank-new-tab-extension`. Repeat for the other extension.
4. Click Tab Lister in the extensions menu or pin it to the toolbar. For Blank New Tab, open a new tab and confirm the override if prompted.

Run `node --test tests/export.test.mjs` for the synthetic formatting checks. These do not exercise the browser, clipboard or downloads.

## MarkLink Bookmarklet

Attempts to copy the current page's title and URL; the Simple variant prompts for manual copying. Modern clipboard rejection prompts in the main variant, while a failed legacy copy can incorrectly show success. Do not equate a toast with verified clipboard contents.

### Installation (Microsoft Edge on Windows)

1. Press `Ctrl+Shift+B` to show the Favorites Bar
2. Add any bookmark to the bar (Ctrl+D)
3. Right-click the bookmark, select Edit
4. Replace the URL with the code from `markdown-link-favourite/README.md`
5. Press Enter to save

See the README in `markdown-link-favourite` folder for the bookmarklet code.

## License

Dual-licensed under MIT and Apache 2.0.
