// ================= KODULAR UYGULAMA SİMÜLATÖRÜ =================
// Telefon ekranında Button / Label / TextBox bileşenleri; "when Button1.Click" kodu çalışır.
const AppSim = (() => {
  const M = { tr: { ipucu: "👆 Telefondaki butona dokunarak uygulamayı deneyin.", yeniden: "↺ Uygulamayı yeniden başlat" },
              en: { ipucu: "👆 Tap the button on the phone to try the app.", yeniden: "↺ Restart the app" } };
  function kur(kap, prog, dil) {
    const m = M[dil === "en" ? "en" : "tr"];
    const kac = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    kap.innerHTML = `<div class="mb-ipucu">${m.ipucu}</div><div class="as-telefon"><div class="as-ust">${kac(prog.baslik || "Screen1")}</div><div class="as-ekran"></div></div>
      <button type="button" class="mb-btn as-yeniden">${m.yeniden}</button>`;
    const ekran = kap.querySelector(".as-ekran");
    let degisken = {}, el = {};
    function deger(e) {
      if (typeof e !== "object") return e;
      const [t, a, b] = e;
      if (t === "get") return degisken[a];
      if (t === "text") return el[a].value;
      if (t === "+") return Number(deger(a)) + Number(deger(b));
      if (t === "-") return Number(deger(a)) - Number(deger(b));
      if (t === "join") return String(deger(a)) + String(deger(b));
      return "";
    }
    function kosul([op, a, b]) {
      const x = Number(deger(a)), y = Number(deger(b));
      return op === ">=" ? x >= y : op === ">" ? x > y : op === "<" ? x < y : op === "<=" ? x <= y : x === y;
    }
    function calistir(liste) {
      for (const a of liste) {
        if (a[0] === "set") el[a[1]].textContent = deger(a[2]);
        else if (a[0] === "var") degisken[a[1]] = deger(a[2]);
        else if (a[0] === "if") calistir(kosul(a[1]) ? a[2] : a[3] || []);
      }
    }
    function baslat() {
      degisken = { ...(prog.degiskenler || {}) }; el = {}; ekran.innerHTML = "";
      for (const b of prog.bilesenler) {
        let d;
        if (b.tip === "Button") { d = document.createElement("button"); d.type = "button"; d.className = "as-buton"; d.textContent = b.metin; d.addEventListener("click", () => calistir((prog.olaylar || {})[b.ad + ".Click"] || [])); }
        else if (b.tip === "TextBox") { d = document.createElement("input"); d.className = "as-kutu"; d.placeholder = b.ipucu || ""; d.inputMode = b.sayi ? "numeric" : "text"; }
        else { d = document.createElement("div"); d.className = "as-etiket"; d.textContent = b.metin; }
        d.title = b.ad; el[b.ad] = d; ekran.appendChild(d);
      }
    }
    kap.querySelector(".as-yeniden").addEventListener("click", baslat);
    baslat();
  }
  return { kur };
})();
