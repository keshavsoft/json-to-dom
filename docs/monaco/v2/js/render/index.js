import { buildPayload, CHANNEL_NAME, STORAGE_KEY } from './stage.js';

let outputWindow = null;

export function renderOutput(text, meta = {}) {
    const payload = buildPayload(text, meta);

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
        // Ignore storage errors in restricted contexts
    }

    if (typeof BroadcastChannel === 'function') {
        const channel = new BroadcastChannel(CHANNEL_NAME);
        channel.postMessage(payload);
        channel.close();
    }

    if (!outputWindow || outputWindow.closed) {
        outputWindow = window.open('./output.html', 'monaco-json-studio-output');
    } else if (typeof outputWindow.focus === 'function') {
        outputWindow.focus();
    }

    return payload;
}
