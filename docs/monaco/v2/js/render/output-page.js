import { CHANNEL_NAME, STORAGE_KEY, renderStage } from './stage.js';

const stage = document.getElementById('renderOutput');

function hydrateFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (!raw) return;
        const jsonSpec = JSON.parse(raw);
        console.log("jsonSpec : ", jsonSpec.json);

        window.ks.jsonToDom.appendToDom({
            jsonSpec: jsonSpec.json,
            targetHtmlId: "renderOutput",
            appendPosition: "replace"
        });
        //renderStage(stage, JSON.parse(raw));
    } catch {
        // Ignore invalid stored payload
    }
}

hydrateFromStorage();