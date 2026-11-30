export function updateCursor(editor, pane, globalId = 'cursorPos') {
    const position = editor.getPosition();
    if (!position) return;

    const globalEl = document.getElementById(globalId);
    if (globalEl) {
        globalEl.textContent = `${pane.label} | Ln ${position.lineNumber}, Col ${position.column}`;
    }

    const paneEl = document.getElementById(`paneCursor${pane.paneNumber}`);
    if (paneEl) {
        paneEl.textContent = `Ln ${position.lineNumber}, Col ${position.column}`;
    }
}

export function updateStats(text, statsId = 'footerStats1', validId = 'footerValid1') {
    const statsEl = document.getElementById(statsId);
    if (statsEl) {
        const lines = text ? text.split('\n').length : 0;
        statsEl.textContent = `Lines: ${lines} · Chars: ${text.length}`;
    }

    const validEl = document.getElementById(validId);
    if (validEl) {
        try {
            JSON.parse(text);
            validEl.textContent = 'Valid JSON';
        } catch {
            validEl.textContent = 'Invalid JSON';
        }
    }
}
