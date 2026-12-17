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

  // micro:bit'in kendi 5x5 yazı tipi (ASCII 32-126, karakter başına 5 satır; her satır 5 bit, base32 ile saklanır).
  // Kaynak: lancaster-university/codal-core BitmapFont.cpp (pendolino3), MIT lisansı, Copyright (c) 2017 Lancaster University.
  const YAZI = "0000088808aa000avavaepejepi49jcicid8800048884844480a4a004e400004800e00000801248gciiic4c44es2cguu24ic6aiv2vgu1u24ehev248geheheehe480808004048248420e0e084248eh604ehljcciuiisisisegggesiiisugsguugsggegjheiiuiis888sv22icikokigggguhrlhhhpljhciiicsisggciic6sisihegc2sv4444iiiichhha4hhlrhiiciiha444u48gue888eg8421e222e4a0000000v840000eiifggsis0egge22eiecisge68s88eie2cggsii808882022cgkoki888860rlhh0siii0ciic0sisg0eie20eggg0684o88e870iiif0hha40hhlr0icci0ha4o0u48u64c4688888o8c8o00c30";
  const TR_ASCII = { "ç": "c", "Ç": "C", "ğ": "g", "Ğ": "G", "ı": "i", "İ": "I", "ö": "o", "Ö": "O", "ş": "s", "Ş": "S", "ü": "u", "Ü": "U", "â": "a", "î": "i", "û": "u" };
  // Metni gerçek kartta olduğu gibi harf başına 5 sütun + 1 boş sütunluk bir piksel şeridine çevirir
  function metinSeridi(metin) {
    const sutunlar = [];
    for (const h of String(metin)) {
      let k = (TR_ASCII[h] || h).charCodeAt(0) - 32;
      if (k < 0 || k > 94) k = "?".charCodeAt(0) - 32;
      const satir = [0, 1, 2, 3, 4].map((r) => parseInt(YAZI[k * 5 + r], 32));
      for (let c = 0; c < 5; c++) sutunlar.push(satir.map((v) => (v >> (4 - c)) & 1));
      sutunlar.push([0, 0, 0, 0, 0]);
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
      // Tek karakter kartta kaymadan, sabit gösterilir
      if (String(metin).length === 1) {
        let d = "";
        for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) d += s[c][r];
        kart.goster(d); await uyu(400, kart, surum); return;
      }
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
        if (t === "dizgi") await kaydir(kart, x && typeof x === "object" ? x[dil] || x.tr : x, surum);
        else if (t === "led") { kart.goster(x); await uyu(400, kart, surum); }
        else if (t === "simge") { kart.goster(SIMGE[x]); await uyu(400, kart, surum); }
        else if (t === "sayi") await kaydir(kart, deger(kart, x, veri), surum);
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

  // ---------- Kartı tanı: ön ve arka yüzdeki parçaların üzerine gelince açıklama çıkar ----------
  const PARCA = {
    tr: {
      on: "Ön yüz", arka: "Arka yüz", ipucu: "👆 Parçaların üzerine gelin veya dokunun. LED'lere tıklayarak ekranda kendi deseninizi çizebilirsiniz.",
      led: ["LED ekran", "5x5 düzende 25 kırmızı LED'den oluşan ekran. Yazı, sayı, simge ve çizimler bu ekranda gösterilir. LED'lere tıklayarak deneyin."],
      a: ["A tuşu", "Programda giriş olarak kullanılan tuş. \"A tuşuna basıldığında\" bloğu bu tuşa basılınca çalışır."],
      b: ["B tuşu", "Programda giriş olarak kullanılan ikinci tuş. A ve B'ye birlikte basmak (A+B) ayrı bir olaydır."],
      logo: ["Dokunmatik logo", "Parmakla dokunulduğunu algılayan logo. Kart ters çevrildiğinde \"logo aşağı\" hareketi de algılanır."],
      p0: ["Pin 0", "Kablo veya timsah kıskacı bağlanan halka. GND ile birlikte dokunulduğunda devre vücut üzerinden tamamlanır."],
      p1: ["Pin 1", "Giriş ya da çıkış olarak kullanılabilen ikinci halka pin."],
      p2: ["Pin 2", "Giriş ya da çıkış olarak kullanılabilen üçüncü halka pin."],
      v3: ["3V", "Karta bağlanan parçalara 3 voltluk elektrik veren pin."],
      gnd: ["GND (toprak)", "Devrenin eksi ucu. Pinlere dokunarak devre tamamlanırken bir el GND'ye dokunur."],
      usb: ["USB girişi", "Kartı bilgisayara bağlar. Kod bu kabloyla karta yüklenir; kart buradan elektrik de alır."],
      pil: ["Pil yuvası", "Pil kutusu takılır. Böylece kart bilgisayara bağlı olmadan da çalışır."],
      reset: ["Sıfırlama düğmesi", "Kartı yeniden başlatır; program \"program başladığında\" bloğundan yeniden çalışır."],
      islemci: ["İşlemci", "Kartın beyni. Yüklenen kodu çalıştırır; sıcaklık sensörü de bunun içindedir."],
      ivme: ["İvmeölçer ve pusula", "Kartın sallandığını, eğildiğini ve hangi yöne baktığını algılar."],
      hoparlor: ["Hoparlör", "Kartın ses, melodi ve uyarı sesleri çıkarmasını sağlar."],
      mikrofon: ["Mikrofon", "Ortamdaki ses düzeyini algılar."],
      anten: ["Radyo ve Bluetooth anteni", "Kartların kablosuz olarak birbirine mesaj göndermesini sağlar."],
      kenar: ["Kenar bağlantı pinleri", "Genişletme kartlarına takılan ince pinler."],
    },
    en: {
      on: "Front", arka: "Back", ipucu: "👆 Move over or tap the parts. Click the LEDs to draw your own pattern on the screen.",
      led: ["LED screen", "A screen made of 25 red LEDs in a 5x5 grid. Text, numbers, icons and drawings are shown on it. Click the LEDs to try it."],
      a: ["Button A", "A button used as an input in programs. The \"on button A pressed\" block runs when it is pressed."],
      b: ["Button B", "The second button used as an input. Pressing A and B together (A+B) is a separate event."],
      logo: ["Touch logo", "A logo that senses a finger touch. When the board is turned over, the \"logo down\" movement is also detected."],
      p0: ["Pin 0", "A ring for cables or alligator clips. When it is touched together with GND, the circuit is completed through the body."],
      p1: ["Pin 1", "A second ring pin that can be used as an input or an output."],
      p2: ["Pin 2", "A third ring pin that can be used as an input or an output."],
      v3: ["3V", "A pin that gives 3 volts of power to parts connected to the board."],
      gnd: ["GND (ground)", "The negative end of the circuit. When the circuit is completed by touching the pins, one hand touches GND."],
      usb: ["USB port", "Connects the board to the computer. Code is uploaded through this cable, and the board also gets power from it."],
      pil: ["Battery socket", "The battery pack plugs in here so the board can work without the computer."],
      reset: ["Reset button", "Restarts the board; the program runs again from the \"on start\" block."],
      islemci: ["Processor", "The board's brain. It runs the uploaded code; the temperature sensor is also inside it."],
      ivme: ["Accelerometer and compass", "Senses when the board is shaken or tilted and which direction it faces."],
      hoparlor: ["Speaker", "Lets the board play sounds, melodies and warning beeps."],
      mikrofon: ["Microphone", "Senses how loud the sound around it is."],
      anten: ["Radio and Bluetooth antenna", "Lets boards send messages to each other wirelessly."],
      kenar: ["Edge connector pins", "Thin pins that plug into expansion boards."],
    },
  };
  function kesif(kap, dil) {
    const T = PARCA[dil === "en" ? "en" : "tr"], NS = "http://www.w3.org/2000/svg";
    kap.innerHTML = `<div class="mb-ipucu">${T.ipucu}</div>
      <div class="mbk-sekme"><button type="button" class="mb-btn secik" data-y="on">${T.on}</button><button type="button" class="mb-btn" data-y="arka">${T.arka}</button></div>
      <div class="mbk-kart"></div>`;
    const kart = kap.querySelector(".mbk-kart");
    const kac = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const p = (k, ic) => `<g class="kb" tabindex="0" data-b="${kac(T[k][0])}" data-a="${kac(T[k][1])}">${ic}</g>`;
    const pinler = (onyuz) => {
      const ad = [["p0", "0", 58], ["p1", "1", 150], ["p2", "2", 242], ["v3", "3V", 334], ["gnd", "GND", 426]];
      let o = `<rect x="20" y="300" width="460" height="46" fill="#d9a520"/>`;
      for (let i = 0; i < 40; i++) o += `<rect x="${24 + i * 11.4}" y="330" width="6" height="16" fill="#b8860b"/>`;
      o = p("kenar", o);
      ad.forEach(([k, t, x]) => {
        o += p(k, `<circle cx="${x}" cy="300" r="24" fill="#d9a520" stroke="#a8791a" stroke-width="3"/><circle cx="${x}" cy="300" r="11" fill="${onyuz ? "#1d1f24" : "#2a2d33"}"/><text x="${x}" y="276" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">${t}</text>`);
      });
      return o;
    };
    function onCiz() {
      let led = "";
      for (let i = 0; i < 25; i++) led += `<rect class="mbk-led" data-i="${i}" x="${178 + (i % 5) * 30}" y="${72 + Math.floor(i / 5) * 30}" width="12" height="18" rx="2" fill="#4a2a2a"/>`;
      return `<svg viewBox="0 0 500 360" class="mbk-svg" xmlns="${NS}">
        <path d="M30 20 H470 Q490 20 490 40 V300 H10 V40 Q10 20 30 20 Z" fill="#1d1f24"/>
        ${p("logo", `<g transform="translate(250 42)"><rect x="-22" y="-12" width="44" height="24" rx="12" fill="none" stroke="#d9a520" stroke-width="4"/><circle cx="-9" r="4" fill="#d9a520"/><circle cx="9" r="4" fill="#d9a520"/></g>`)}
        ${p("led", `<rect x="166" y="62" width="168" height="160" rx="8" fill="transparent"/>${led}`)}
        ${p("a", `<rect x="52" y="120" width="56" height="56" rx="6" fill="#c9ccd2"/><circle cx="80" cy="148" r="18" fill="#2b2e35"/><text x="80" y="104" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">A</text>`)}
        ${p("b", `<rect x="392" y="120" width="56" height="56" rx="6" fill="#c9ccd2"/><circle cx="420" cy="148" r="18" fill="#2b2e35"/><text x="420" y="104" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">B</text>`)}
        ${pinler(true)}</svg>`;
    }
    function arkaCiz() {
      const kutu = (x, y, w, h, renk, yaz) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${renk}"/>${yaz ? `<text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="#e5e7eb">${yaz}</text>` : ""}`;
      return `<svg viewBox="0 0 500 360" class="mbk-svg" xmlns="${NS}">
        <path d="M30 20 H470 Q490 20 490 40 V300 H10 V40 Q10 20 30 20 Z" fill="#26292f"/>
        ${p("usb", kutu(205, 8, 90, 34, "#c9ccd2") + `<rect x="222" y="16" width="56" height="12" rx="2" fill="#555"/>`)}
        ${p("reset", `<rect x="110" y="34" width="34" height="26" rx="4" fill="#c9ccd2"/><circle cx="127" cy="47" r="8" fill="#2b2e35"/>`)}
        ${p("pil", kutu(340, 30, 76, 40, "#f4f4f4") + `<rect x="352" y="40" width="52" height="20" rx="3" fill="#d1d5db"/>`)}
        ${p("anten", `<path d="M40 70 h70 v12 h-58 v12 h58" fill="none" stroke="#d9a520" stroke-width="5"/>`)}
        ${p("islemci", kutu(205, 110, 90, 90, "#111", "CPU"))}
        ${p("ivme", kutu(330, 120, 54, 54, "#111", ""))}
        ${p("hoparlor", `<circle cx="125" cy="170" r="32" fill="#111" stroke="#555" stroke-width="3"/><circle cx="125" cy="170" r="10" fill="#333"/>`)}
        ${p("mikrofon", kutu(400, 200, 30, 20, "#555", ""))}
        ${pinler(false)}</svg>`;
    }
    let desen = new Array(25).fill(0);
    function goster(yuz) {
      kart.innerHTML = yuz === "on" ? onCiz() : arkaCiz();
      kart.querySelectorAll(".mbk-led").forEach((r) => {
        const i = +r.dataset.i;
        const boya = () => { r.setAttribute("fill", desen[i] ? "#ff3b30" : "#4a2a2a"); r.style.filter = desen[i] ? "drop-shadow(0 0 5px #ff3b30)" : ""; };
        boya();
        r.addEventListener("click", () => { desen[i] = 1 - desen[i]; boya(); });
      });
      if (typeof KodBloklari !== "undefined") KodBloklari.bagla(kart);
    }
    kap.querySelectorAll(".mbk-sekme button").forEach((b) => b.addEventListener("click", () => {
      kap.querySelectorAll(".mbk-sekme button").forEach((x) => x.classList.toggle("secik", x === b));
      goster(b.dataset.y);
    }));
    goster("on");
  }
  return { kur, hepsiniDurdur, kesif };
})();
