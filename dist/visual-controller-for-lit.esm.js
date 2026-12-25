import e from "ask-for-promise";
// src/main.js
function t(t = {}) {
	let n = {}, r = /* @__PURE__ */ new Set(), i = {}, a = (
	// src/dim.js
	function() {
		let e = {}, t = {};
		return {
			set: function(n, ...r) {
				let i = document.createTextNode(""), a = document.createTextNode(""), o = n({
					start: i,
					end: a
				}, ...r);
				if (!i.parentNode || !a.parentNode) throw Error("dim.set: callback must attach both \"start\" and \"end\" markers to the DOM");
				let s = document.createRange();
				s.setStartAfter(i), s.setEndBefore(a);
				let c = {
					isEmpty() {
						return !i.isConnected || !a.isConnected || (s.setStartAfter(i), s.setEndBefore(a), s.collapsed);
					},
					getContext() {
						return i.isConnected && a.isConnected ? s.commonAncestorContainer : null;
					},
					destroy() {
						i.isConnected && i.parentNode.removeChild(i), a.isConnected && a.parentNode.removeChild(a);
					}
				};
				o && (t[o] = c), e[Object.keys(e).length] = c;
			},
			get: function(n) {
				if (typeof n == "string" || Array.isArray(n)) return typeof n == "string" && n.includes(",") && (n = n.split(",").map((e) => e.trim())), Array.isArray(n) ? n.map((n) => t[n] || e[n]) : t[n] || e[n];
			},
			reset: function() {
				let n = /* @__PURE__ */ new Set();
				for (let t of Object.values(e)) n.add(t);
				for (let e of Object.values(t)) n.add(e);
				for (let e of n) e.destroy();
				for (let t of Object.keys(e)) delete e[t];
				for (let e of Object.keys(t)) delete t[e];
			},
			aliases: function() {
				return Object.keys(t);
			}
		};
	})();
	function o(e) {
		if (e === void 0) {
			let e = 0;
			for (let t of Object.keys(n)) o(t), e++;
			return e;
		}
		if (Array.isArray(e)) {
			let t = 0;
			for (let r of e) typeof r == "string" && n[r] && (o(r), t++);
			return t;
		}
		if (typeof e != "string") return console.error("Error: destroy() expects a string alias or an array of strings"), !1;
		let t = n[e];
		return t ? (t.app && t.app.parentNode && t.app.parentNode.removeChild(t.app), t.mountSpan.parentNode && t.mountSpan.parentNode.removeChild(t.mountSpan), delete n[e], !0) : !1;
	}
	return {
		set: function(e, ...t) {
			let n = null, o = null;
			a.set((t, ...r) => {
				o = t;
				let i = e(t, ...r);
				return typeof i == "string" && (n = i), i;
			}, ...t), n && (r.add(n), i[n] = o);
		},
		publish: function(r, a, s = {}, c = {}) {
			let l = e();
			if (!a) return console.error("Error: Component is undefined"), l.done(!1), l.promise;
			if (!r || typeof r != "string") return console.error("Error: Alias is missing or invalid"), l.done(!1), l.promise;
			let u = i[r];
			if (!u || !u.start.isConnected || !u.end.isConnected) return console.error(`Error: Region "${r}" was not defined or its markers are orphaned. Call html.set(...) first.`), l.done(!1), l.promise;
			n[r] && o(r);
			let d = [], f = u.start.nextSibling;
			for (; f && f !== u.end;) d.push(f), f = f.nextSibling;
			let p, m = !1;
			if (d.length === 0) p = document.createElement("span"), p.style.display = "contents", u.end.parentNode.insertBefore(p, u.end), m = !1;
			else if (d.length === 1 && d[0].nodeType === 1) p = d[0], m = !0;
			else {
				let e = document.createElement("span");
				e.style.display = "contents", u.end.parentNode.insertBefore(e, u.end), d.forEach((t) => e.appendChild(t)), p = e, m = !0;
			}
			let h = {
				app: null,
				mountSpan: p,
				setupUpdates: {}
			};
			n[r] = h;
			let g = {
				dependencies: t,
				data: s,
				setupUpdates: (e) => {
					h.setupUpdates = e;
				}
			}, _ = a.is || a.tagName || `lit-app-${r}-${Math.random().toString(36).slice(2, 8)}`;
			if (!customElements.get(_)) try {
				customElements.define(_, a);
			} catch {}
			let v = document.createElement(_);
			v.dependencies = g.dependencies, Object.keys(g.data || {}).forEach((e) => {
				v[e] = g.data[e];
			}), v.setupUpdates = g.setupUpdates, m || p.appendChild(v), h.app = v;
			let y = e();
			return requestAnimationFrame(() => y.done()), y.onComplete(() => l.done(h.setupUpdates)), l.promise;
		},
		destroy: o,
		has: function(e) {
			return !!n[e];
		},
		getApp: function(e) {
			let t = n[e];
			return t ? t.setupUpdates : (console.error(`App with alias: "${e}" was not found.`), !1);
		},
		isEmpty: function(e) {
			if (!e || typeof e != "string") {
				console.error("Error: Alias is missing or invalid");
				return;
			}
			let t = a.get(e);
			if (!t) console.error(`Region "${e}" was not defined. Call html.set(...) first.`);
			else return t.isEmpty();
		},
		list: function() {
			return Array.from(r);
		},
		reset: function() {
			for (let e of Object.keys(n)) o(e);
			r.clear();
			for (let e of Object.keys(i)) delete i[e];
			a.reset();
		}
	};
}
export { t as default };
