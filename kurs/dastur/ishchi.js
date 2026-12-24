// JS mashqlari alohida oqimda ishlaydi: cheksiz sikl sahifani qotirib qo'ymaydi.
importScripts("./sinov.js", "./server.js");
self.prompt = () => null;
self.confirm = () => true;
self.alert = (x) => console.log("alert: " + Sinov.korinish(x));
self.onunhandledrejection = (e) => { e.preventDefault(); postMessage({ tur: "xato", nom: e.reason?.name || "Xato", xabar: String(e.reason?.message ?? e.reason), izoh: Sinov.izohla(e.reason), qator: null }); };
self.onmessage = (e) => (e.data.qadam ? Sinov.qadamla(e.data, (m) => postMessage(m)) : Sinov.ishlat(e.data, (m) => postMessage(m)));
