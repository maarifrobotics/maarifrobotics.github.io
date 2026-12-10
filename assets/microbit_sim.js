// ================= micro:bit SİMÜLATÖRÜ =================
// MakeCode kodlarının küçük bir benzetimi: 5x5 LED ekran, A/B tuşları, sallama, P0 pini ve radyo.
const MicrobitSim = (() => {
  const M = {
    tr: { kart: "Kart", baslat: "Kartı yeniden başlat", salla: "Salla", p0: "P0'a dokun", ab: "A+B", ipucu: "👆 Kartın tuşlarına basarak kodu deneyin.", grup: "Radyo grubu" },
    en: { kart: "Board", baslat: "Restart the board", salla: "Shake", p0: "Touch P0", ab: "A+B", ipucu: "👆 Press the board's buttons to try the code.", grup: "Radio group" },
  };
  const SIMGE = {
    mutlu: "0000001010000001000101110", uzgun: "0000001010000000111010001", saskin: "0101000000001000101000100",
    kalp: "0101011111111110111000100", kucukkalp: "0000001010011100010000000", tik: "0000000001000101010001000",
    kucukkare: "0000001110010100111000000", kare: "1111110001100011000111111", makas: "1100111010001001101011001",
  };
  const aktifler = [];

  // Metni 5 satırlık bir piksel şeridine çevirir (tarayıcının yazı tipinden örnekleyerek)
  function metinSeridi(metin) {
    const c = document.createElement("canvas"), h = 7;
    const x = c.getContext("2d");
    x.font = "bold 7px monospace";
    const w = Math.ceil(x.measureText(metin).width) + 2;
    c.width = w; c.height = h;
    x.font = "bold 7px monospace"; x.fillStyle = "#000"; x.textBaseline = "top";
    x.fillText(metin, 0, 0);
    const d = x.getImageData(0, 0, w, h).data, sutunlar = [];
    for (let i = 0; i < w; i++) {
      const s = [];
      for (let r = 0; r < 5; r++) {
        const y = Math.min(h - 1, Math.round(r * 1.25 + 0.4));
        s.push(d[(y * w + i) * 4 + 3] > 110 ? 1 : 0);
      }
      sutunlar.push(s);
    }
    return sutunlar;
  }

  function hepsiniDurdur() { while (aktifler.length) aktifler.pop()(); }
  function kur(kap, prog, dil) {
    const m = M[dil === "en" ? "en" : "tr"];
    const kartSayisi = prog.kartlar || 1;
    const olaylar = Object.keys(prog.olaylar || {});
    kap.innerHTML = `<div class="mb-ipucu">${m.ipucu}</div><div class="mb-kartlar"></div>`;
    const alan = kap.querySelector(".mb-kartlar");
    const kartlar = [];
    let bitti = false;

    for (let k = 0; k < kartSayisi; k++) {
      const el = document.createElement("div");
      el.className = "mb-kart";
      el.innerHTML = `${kartSayisi > 1 ? `<div class="mb-ad">${m.kart} ${k + 1}</div>` : ""}
        <div class="mb-govde"><button type="button" class="mb-tus mb-a" aria-label="A">A</button>
        <div class="mb-ekran">${"<i></i>".repeat(25)}</div>
        <button type="button" class="mb-tus mb-b" aria-label="B">B</button></div>
        <div class="mb-pinler"><span>0</span><span>1</span><span>2</span><span>3V</span><span>GND</span></div>
        <div class="mb-denetim">
          ${olaylar.includes("AB") ? `<button type="button" class="mb-btn" data-o="AB">${m.ab}</button>` : ""}
          ${olaylar.includes("salla") ? `<button type="button" class="mb-btn" data-o="salla">📳 ${m.salla}</button>` : ""}
          ${olaylar.includes("P0") ? `<button type="button" class="mb-btn" data-o="P0">👆 ${m.p0}</button>` : ""}
          <button type="button" class="mb-btn mb-yeniden" title="${m.baslat}">↺</button>
        </div>`;
      alan.appendChild(el);
      const ledler = [...el.querySelectorAll(".mb-ekran i")];
      const kart = { el, ledler, degisken: {}, kuyruk: Promise.resolve(), surum: 0, sahne: "0".repeat(25) };
      kartlar.push(kart);
      const goster = (desen) => { kart.sahne = desen; ledler.forEach((l, i) => l.classList.toggle("yan", desen[i] === "1")); };
      kart.goster = goster;
      const olay = (ad, veri) => { if (prog.olaylar[ad]) calistir(kart, prog.olaylar[ad], veri); };
      kart.olay = olay;
      el.querySelector(".mb-a").addEventListener("click", () => olay("A"));
      el.querySelector(".mb-b").addEventListener("click", () => olay("B"));
      el.querySelectorAll(".mb-btn[data-o]").forEach((b) => b.addEventListener("click", () => {
        if (b.dataset.o === "salla") { el.classList.remove("mb-sallaniyor"); void el.offsetWidth; el.classList.add("mb-sallaniyor"); }
        olay(b.dataset.o);
      }));
      el.querySelector(".mb-yeniden").addEventListener("click", () => baslat(kart));
    }

    const uyu = (ms, kart, surum) => new Promise((r) => setTimeout(r, ms)).then(() => { if (bitti || kart.surum !== surum) throw "dur"; });
    function deger(kart, e, veri) {
      if (typeof e === "number" || typeof e === "string") return e;
      if (e[0] === "rastgele") return e[1] + Math.floor(Math.random() * (e[2] - e[1] + 1));
      if (e[0] === "var") return kart.degisken[e[1]] ?? 0;
      if (e[0] === "alinan") return veri;
      return 0;
    }
    async function kaydir(kart, metin, surum) {
      const s = metinSeridi(String(metin)), bos = [0, 0, 0, 0, 0];
      const tum = [bos, bos, bos, bos, bos, ...s, bos, bos, bos, bos, bos];
      for (let i = 0; i + 5 <= tum.length; i++) {
        let d = "";
        for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) d += tum[i + c][r];
        kart.goster(d);
        await uyu(110, kart, surum);
      }
    }
    async function adimlar(kart, liste, veri, surum) {
      for (const a of liste) {
        const [t, x, y, z] = a;
        if (t === "dizgi") await kaydir(kart, x, surum);
        else if (t === "led") { kart.goster(x); await uyu(400, kart, surum); }
        else if (t === "simge") { kart.goster(SIMGE[x]); await uyu(400, kart, surum); }
        else if (t === "sayi") { const v = deger(kart, x, veri); if (String(v).length === 1) { await kaydir(kart, v, surum); } else await kaydir(kart, v, surum); }
        else if (t === "bekle") await uyu(x, kart, surum);
        else if (t === "yap") kart.degisken[x] = deger(kart, y, veri);
        else if (t === "degis") kart.degisken[x] = (kart.degisken[x] ?? 0) + y;
        else if (t === "temizle") kart.goster("0".repeat(25));
        else if (t === "rgonder") kartlar.forEach((o) => { if (o !== kart) o.olay("radyo", x); });
        else if (t === "eger") {
          const [op, a1, a2] = x, v1 = deger(kart, a1, veri), v2 = deger(kart, a2, veri);
          const dogru = op === "=" ? String(v1) === String(v2) : op === "<" ? v1 < v2 : v1 > v2;
          await adimlar(kart, dogru ? y : z || [], veri, surum);
        }
      }
    }
    // Olaylar sıraya girer: bir olay bitmeden diğeri başlamaz (micro:bit'teki gibi kısa ve anlaşılır kalması için)
    function calistir(kart, liste, veri) {
      const surum = kart.surum;
      kart.kuyruk = kart.kuyruk.then(() => adimlar(kart, liste, veri, surum)).catch(() => {});
    }
    async function herZaman(kart, surum) {
      try { while (!bitti && kart.surum === surum) { await adimlar(kart, prog.olaylar.herzaman, null, surum); await uyu(20, kart, surum); } } catch (e) { /* durdu */ }
    }
    function baslat(kart) {
      kart.surum++; kart.degisken = {}; kart.kuyruk = Promise.resolve(); kart.goster("0".repeat(25));
      const surum = kart.surum;
      if (prog.olaylar.basla) calistir(kart, prog.olaylar.basla);
      if (prog.olaylar.herzaman) kart.kuyruk.then(() => herZaman(kart, surum));
    }
    kartlar.forEach(baslat);
    aktifler.push(() => { bitti = true; });
  }
  return { kur, hepsiniDurdur };
})();
