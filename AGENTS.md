# Browser tools

Require explicit authorization before installing extensions, using a personal browser profile or real tab data, changing browser settings, bookmarks, clipboard, or dependencies, or modifying remote/published state.

## Development

- Check JS syntax with `node --check <file>` (no package manager, build, or test harness).
- Regenerate icons only when requested, from `list-tab-extension/` with Inkscape already installed: run `inkscape icon.svg -w <size> -h <size> -o icon<size>.png` for sizes 128, 48, 32, 16 in PowerShell on Windows, or `bash export-icons.sh` on WSL. Verify and inspect each PNG (the script overwrites all four and always exits 0 / prints success).
- Test extension changes in Edge using an explicitly approved disposable profile with synthetic tabs.

## Boundaries and invariants

- Do not remove security warnings or claim the generated Tab Lister page or Markdown output is safe for untrusted tab metadata until a separately validated hardening change fixes unescaped `favIconUrl`, unescaped `</script>` in inline JSON, and raw Markdown URL destinations.
- Preserve an Edge fallback if `data:` URL tab creation fails in `list-tab-extension/background.js` (replace `URL.createObjectURL` with a working MV3 approach if refactoring), without claiming the current `URL.createObjectURL` path works in a service worker until verified in Edge.
- Preserve Markdown title escaping (`[]()` and `\`) and Tab Lister's `prefers-color-scheme` styling.
- Do not claim browser/service-worker compatibility, URL safety, visual quality, or clipboard success from syntax checks, mocked tests, or UI toasts; report changed paths, actual checks, and remaining runtime/security/untested-browser limits.
