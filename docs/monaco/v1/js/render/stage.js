export const CHANNEL_NAME = 'monaco-json-studio';
export const STORAGE_KEY = 'monaco-json-studio:payload';

export function buildPayload(text, meta = {}) {
    let json = null;
    try {
        json = JSON.parse(text);
    } catch {
        json = null;
    }

    return {
        text,
        json,
        source: meta.source ?? '',
        sourceKind: meta.sourceKind ?? '',
        timestamp: Date.now()
    };
}

/**
 * Default plain-HTML stage renderer shared by split-render and new-window modes.
 * Plug custom renderers (e.g. json-to-dom) here in later phases.
 */
export function renderStage(container, payload) {
    if (!container || !payload) return;

    const metaBar = document.createElement('div');
    metaBar.className = 'stage-meta';

    const sourceLabel = document.createElement('strong');
    sourceLabel.textContent = payload.source || 'Monaco Editor';

    const timeLabel = document.createElement('span');
    timeLabel.textContent = payload.timestamp
        ? new Date(payload.timestamp).toLocaleTimeString()
        : '';

    metaBar.append(sourceLabel, timeLabel);

    const outputPre = document.createElement('pre');
    outputPre.className = 'stage-json';
    outputPre.textContent = payload.json !== null
        ? JSON.stringify(payload.json, null, 2)
        : String(payload.text ?? '');

    container.replaceChildren(metaBar, outputPre);
}
