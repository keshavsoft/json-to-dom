// src/v42/register/meta.js
var e = {
	version: "42.1.4",
	name: "json-to-dom"
}, t = (t) => {
	t && (globalThis.ks ??= {}, globalThis.ks.jsonToDom = {
		meta: e,
		appendToDom: t
	});
}, n = {
	version: "1.13.1",
	description: "JSON-to-DOM engine powered by decoupled external-action traversal engine"
}, r = (e) => {
	if (typeof globalThis > "u" || typeof e != "function") return;
	globalThis.ks ??= {};
	let t = {
		meta: n,
		buildSpecElement: e
	};
	globalThis.ks["json-to-tag"] = t, globalThis.ks.jsonToTag = t;
}, i = ({ inItems: e, inFunc: t }) => {
	let n = e, r = t;
	return Array.isArray(n) ? n.map((e) => o({
		inSpec: e,
		inFunc: r
	})).flat(1e400).filter(Boolean) : [];
}, a = ({ inSpec: e, inFunc: t }) => {
	let n = e, r = t;
	if (!n || typeof n != "object" || Array.isArray(n)) return null;
	let a = typeof r == "function" ? r(n) : null;
	if (Array.isArray(n.children)) {
		let e = i({
			inItems: n.children,
			inFunc: r
		});
		if (a && typeof a.append == "function" && Array.isArray(e)) {
			let t = e.filter(Boolean);
			t.length && a.append(...t);
		}
	}
	return a;
}, o = ({ inSpec: e, inFunc: t }) => {
	let n = e, r = t;
	return n == null ? null : typeof Node < "u" && n instanceof Node ? n : Array.isArray(n) ? i({
		inItems: n,
		inFunc: r
	}) : typeof n == "object" ? a({
		inSpec: n,
		inFunc: r
	}) : typeof n == "string" || typeof n == "number" ? typeof document < "u" ? document.createTextNode(String(n)) : String(n) : null;
}, s = "http://www.w3.org/2000/svg", c = /* @__PURE__ */ new Set(/* @__PURE__ */ "svg.path.symbol.use.g.circle.ellipse.rect.line.polyline.polygon.text.tspan.defs.clippath.mask.pattern.marker.lineargradient.radialgradient.stop.image.filter.fegaussianblur.femerge.femergenode".split(".")), l = ({ inTagName: e }) => {
	let t = e?.toLowerCase();
	if (!t) return null;
	if (t === "checkbox") {
		let e = document.createElement("input");
		return e.type = "checkbox", e;
	}
	return c.has(t) ? document.createElementNS(s, t) : document.createElement(t);
}, u = ({ inElement: e, inTextContent: t }) => (!e || t == null || (e.textContent = t), e), d = ({ inElement: e, inProperties: t }) => (e && t && typeof t == "object" && Object.assign(e, t), e), f = "http://www.w3.org/1999/xlink", p = ({ inElement: e, inAttributes: t }) => {
	let n = e, r = t;
	if (!n || !r || typeof r != "object") return n;
	let i = typeof SVGElement < "u" ? n instanceof SVGElement : n.namespaceURI === "http://www.w3.org/2000/svg";
	return Object.entries(r).forEach(([e, t]) => {
		if (e === "class") i ? n.setAttribute("class", String(t)) : n.className = t;
		else if (e === "xlink:href" || e === "href") {
			if (t != null) {
				let e = String(t);
				if (i) try {
					n.setAttributeNS(f, "href", e);
				} catch {}
				n.setAttribute("href", e), n.setAttribute("xlink:href", e);
			}
		} else typeof t == "boolean" ? t ? n.setAttribute(e, "") : n.removeAttribute(e) : t != null && n.setAttribute(e, String(t));
	}), n;
}, m = ({ inElement: e, inClassList: t }) => {
	if (!e || !t) return e;
	let n = typeof t == "string" ? t.split(/\s+/).filter(Boolean) : Array.isArray(t) ? t.filter((e) => typeof e == "string" && e.trim()) : [];
	return n.length && e.classList.add(...n), e;
}, h = (e) => {
	if (!e || typeof e != "object" || Array.isArray(e) || !e.tagName) return null;
	let t = l({ inTagName: e.tagName });
	return t ? (u({
		inElement: t,
		inTextContent: e.textContent,
		inTagName: e.tagName
	}), d({
		inElement: t,
		inProperties: e.properties
	}), p({
		inElement: t,
		inAttributes: e.attributes
	}), m({
		inElement: t,
		inClassList: e.classList
	}), t) : null;
}, g = (e = {}) => o({
	inSpec: e?.spec ?? e?.inSpec ?? e,
	inFunc: h
});
r(g);
// node_modules/spec-to-dom/src/v2/register/meta.js
var _ = {
	version: "2.1.1",
	name: "spec-to-dom"
}, v = (e) => {
	e && (globalThis.ks ??= {}, globalThis.ks.specToDom = {
		meta: _,
		appendToDom: e
	});
}, y = ({ buildSpec: e, targetHtmlId: t, appendPosition: n, showLog: r }) => {
	let i = e, a = t, o = n, s = r;
	s && console.log("renderToDom 1 (content):", i);
	let c = document.getElementById(a);
	return c ? (Array.isArray(i) || i instanceof NodeList || i instanceof HTMLCollection ? o === "prepend" ? c.prepend(...i) : c.append(...i) : o === "prepend" ? c.prepend(i) : (c.innerHTML = "", c.append(i)), s && console.log("renderToDom 2 (mounted):", c), c) : null;
};
v(y);
// src/v42/index.js
var b = ({ jsonSpec: e, targetHtmlId: t, appendPosition: n, showLog: r }) => y({
	buildSpec: g(e),
	targetHtmlId: t,
	appendPosition: n,
	showLog: r
});
t(b);
export { b as default };
