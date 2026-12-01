import meta from "./meta.js";

export const registerGlobal = (appendToDom) => {
    if (!appendToDom) return;

    globalThis.ks ??= {};
    globalThis.ks.jsonToDom ??= {};

    globalThis.ks.jsonToDom.meta = meta;
    globalThis.ks.jsonToDom.appendToDom = appendToDom;
};

export default registerGlobal;