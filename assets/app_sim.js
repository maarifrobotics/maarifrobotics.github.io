// ================= KODULAR UYGULAMA SİMÜLATÖRÜ =================
// Telefon ekranında Button / Label / TextBox / ListView / Image bileşenleri ve görünmeyen bileşenler
// (TinyDB, Sound, AccelerometerSensor, Camera, LocationSensor). Olaylar: Click, AfterPicking, Initialize, Shaking, AfterPicture.
const AppSim = (() => {
  const M = {
    tr: { ipucu: "👆 Telefondaki bileşenlere dokunarak uygulamayı deneyin.", yeniden: "↺ Uygulamayı yeniden başlat", salla: "📳 Telefonu salla",
          gorunmez: "Görünmeyen bileşenler", db: "TinyDB'de kayıtlı", bos: "(boş)", kapat: "Uygulamayı kapatıp yeniden açtığınızda TinyDB'deki kayıt silinmez." },
    en: { ipucu: "👆 Tap the components on the phone to try the app.", yeniden: "↺ Restart the app", salla: "📳 Shake the phone",
          gorunmez: "Non-visible components", db: "Stored in TinyDB", bos: "(empty)", kapat: "When you close and reopen the app, the TinyDB record is kept." },
  };
  function kur(kap, prog, dil) {
    const m = M[dil === "en" ? "en" : "tr"];
    const kac = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    const gizli = (prog.bilesenler || []).filter((b) => ["TinyDB", "Sound", "AccelerometerSensor", "Camera", "LocationSensor"].includes(b.tip));
    const salla = gizli.some((b) => b.tip === "AccelerometerSensor");
    const dbVar = gizli.some((b) => b.tip === "TinyDB");
    kap.innerHTML = `<div class="mb-ipucu">${m.ipucu}</div><div class="as-telefon"><div class="as-ust">${kac(prog.baslik || "Screen1")}</div><div class="as-ekran"></div></div>
      ${gizli.length ? `<div class="as-gizli"><b>${m.gorunmez}:</b> ${gizli.map((b) => `<span>${kac(b.ad)}</span>`).join(" ")}</div>` : ""}
      ${dbVar ? `<div class="as-db"></div>` : ""}
      <div class="as-dugmeler">${salla ? `<button type="button" class="mb-btn as-salla">${m.salla}</button>` : ""}<button type="button" class="mb-btn as-yeniden">${m.yeniden}</button></div>
      ${dbVar ? `<div class="mb-ipucu">${m.kapat}</div>` : ""}`;
    const tel = kap.querySelector(".as-telefon"), ekran = kap.querySelector(".as-ekran"), dbKutu = kap.querySelector(".as-db");
    const TinyDB = {}; // yeniden başlatmada korunur
    let degisken = {}, el = {}, olayParam = {};
    const yazi = (v) => (Array.isArray(v) ? `(${v.join(" ")})` : v);
    function deger(e) {
      if (typeof e !== "object" || e === null) return e;
      const [t, a, b, c] = e;
      if (t === "get") return a in olayParam ? olayParam[a] : degisken[a];
      if (t === "text") return el[a].value;
      if (t === "sel") return el[a].secilen || 0;
      if (t === "list") return [];
      if (t === "len") return (deger(a) || []).length;
      if (t === "db") return a in TinyDB ? JSON.parse(JSON.stringify(TinyDB[a])) : deger(b);
      if (t === "rnd") { const x = Number(deger(a)), y = Number(deger(b)); return x + Math.floor(Math.random() * (y - x + 1)); }
      if (t === "konum") return a === "lat" ? 39.9334 : 32.8597;
      if (t === "+") return Number(deger(a)) + Number(deger(b));
      if (t === "-") return Number(deger(a)) - Number(deger(b));
      if (t === "join") return e.slice(1).map((x) => yazi(deger(x))).join("");
      return "";
    }
    function kosul([op, a, b]) {
      if (op === "!=" || op === "==") { const x = String(deger(a)), y = String(deger(b)); return op === "!=" ? x !== y : x === y; }
      const x = Number(deger(a)), y = Number(deger(b));
      return op === ">=" ? x >= y : op === ">" ? x > y : op === "<" ? x < y : op === "<=" ? x <= y : x === y;
    }
    function listeCiz(ad) {
      const d = el[ad]; d.innerHTML = "";
      (d.ogeler || []).forEach((o, i) => {
        const s = document.createElement("div"); s.className = "as-oge"; s.textContent = o;
        s.addEventListener("click", () => { d.secilen = i + 1; olay(ad + ".AfterPicking"); });
        d.appendChild(s);
      });
    }
    function dbGoster() {
      if (!dbKutu) return;
      const k = Object.keys(TinyDB);
      dbKutu.innerHTML = `<b>${m.db}:</b> ${k.length ? k.map((x) => `${kac(x)} = ${kac(JSON.stringify(TinyDB[x]))}`).join(", ") : m.bos}`;
    }
    function calistir(liste) {
      for (const a of liste) {
        if (a[0] === "set") el[a[1]].textContent = yazi(deger(a[2]));
        else if (a[0] === "var") degisken[a[1]] = deger(a[2]);
        else if (a[0] === "if") calistir(kosul(a[1]) ? a[2] : a[3] || []);
        else if (a[0] === "ekle") degisken[a[1]].push(deger(a[2]));
        else if (a[0] === "sil") { const i = Number(deger(a[2])); if (i >= 1) degisken[a[1]].splice(i - 1, 1); }
        else if (a[0] === "ogeler") { el[a[1]].ogeler = [...(deger(a[2]) || [])]; listeCiz(a[1]); }
        else if (a[0] === "kutu") el[a[1]].value = deger(a[2]);
        else if (a[0] === "kaydet") { TinyDB[a[1]] = JSON.parse(JSON.stringify(deger(a[2]))); dbGoster(); }
        else if (a[0] === "titret") { tel.classList.remove("as-titre"); void tel.offsetWidth; tel.classList.add("as-titre"); }
        else if (a[0] === "foto") { olayParam = { image: "📷" }; olay(a[1] + ".AfterPicture"); olayParam = {}; }
        else if (a[0] === "resim") { el[a[1]].textContent = "🏞️"; el[a[1]].classList.add("dolu"); }
      }
    }
    const olay = (ad) => calistir((prog.olaylar || {})[ad] || []);
    function baslat() {
      degisken = {};
      for (const [k, v] of Object.entries(prog.degiskenler || {})) degisken[k] = deger(v);
      el = {}; ekran.innerHTML = "";
      for (const b of prog.bilesenler) {
        let d;
        if (b.tip === "Button") { d = document.createElement("button"); d.type = "button"; d.className = "as-buton"; d.textContent = b.metin; d.addEventListener("click", () => olay(b.ad + ".Click")); }
        else if (b.tip === "TextBox") { d = document.createElement("input"); d.className = "as-kutu"; d.placeholder = b.ipucu || ""; d.inputMode = b.sayi ? "numeric" : "text"; }
        else if (b.tip === "ListView") { d = document.createElement("div"); d.className = "as-liste"; d.ogeler = []; }
        else if (b.tip === "Image") { d = document.createElement("div"); d.className = "as-resim"; d.textContent = "🖼️"; }
        else if (b.tip === "Label") { d = document.createElement("div"); d.className = "as-etiket"; d.textContent = b.metin; }
        else continue;
        d.title = b.ad; el[b.ad] = d; ekran.appendChild(d);
      }
      olay("Screen1.Initialize");
      dbGoster();
    }
    kap.querySelector(".as-yeniden").addEventListener("click", baslat);
    const sb = kap.querySelector(".as-salla");
    if (sb) sb.addEventListener("click", () => { const a = gizli.find((b) => b.tip === "AccelerometerSensor"); olay(a.ad + ".Shaking"); });
    baslat();
  }
  return { kur };
})();
