// JS mashqlari alohida oqimda ishlaydi: cheksiz sikl sahifani qotirib qo'ymaydi.
importScripts("./sinov.js");
self.prompt = () => null;
self.confirm = () => true;
self.alert = (x) => postMessage({ tur: "log", daraja: "log", matn: "alert: " + Sinov.korinish(x) });
self.onunhandledrejection = (e) => { e.preventDefault(); postMessage({ tur: "xato", nom: e.reason?.name || "Xato", xabar: String(e.reason?.message ?? e.reason), izoh: Sinov.izohla(e.reason), qator: null }); };
self.onmessage = (e) => Sinov.ishlat(e.data, (m) => postMessage(m));
