// ================= DEVRE SİMÜLASYONU (Byte Kit) =================
// Modül kablolarını karttaki kapılara, USB kablosunu bilgisayara sürükleyerek
// bağlanır; kod çalıştırılınca modüller kodun gönderdiği kapıya göre çalışır.
const DevreSim = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const M = {
    tr: {
      bilgisayar: "Bilgisayar", usb: "USB kablosu", kapi: "Kapı", takili_degil: "takılı değil",
      ipucu: "👆 Kabloların uçlarını sürükleyerek takın: modülleri karttaki kapılara, USB kablosunu bilgisayara.",
      gorev: "Bağlantılar", usb_gorev: "USB kablosu → Bilgisayar", calistir: "Kodu çalıştır", durdur: "Durdur", sifirla: "Sıfırla",
      ses: "Ses", kod: "Çalışan kod", sensorler: "Sensörler",
      ileri: "ileri seviye", devam: "devam görevi",
      usb_yok: "Kod karta gönderilemiyor: önce USB kablosunu bilgisayara takın.",
      hazir: "Kart bilgisayara bağlandı. Kodu çalıştırabilirsiniz.",
      calisiyor: "Kod çalışıyor.",
      tamam: "Harika! Bağlantılar doğru: modüller kodda seçilen kapılara takılı.",
      yanlis: (ad, k, dk) => `${buyukHarf(ad)} Kapı ${k}'${ek(k)} takılı ama kod Kapı ${dk}'${ek(dk)} komut gönderiyor. Kodda seçilen kapı numarası, modülün takıldığı kapıyla aynı olmalıdır.`,
      bos: (ad, dk) => `${buyukHarf(ad)} henüz takılı değil. Kod Kapı ${dk}'${ek(dk)} komut gönderiyor.`,
      hareket_btn: "👋 Sensörün önünde hareket et", egim_btn: "📳 Sensörü salla",
      toprak_et: "Toprak nemi", kuru: "kuru", islak: "ıslak", araba_btn: "↺ Arabayı başa al", deger: "Değer", mesafe_et: "Engele uzaklık",
      yol: "PINOO Bot ve önündeki engel",
      ad: { led: "LED modülü", buzzer: "buzzer modülü", hareket: "hareket sensörü", toprak: "toprak nemi algılayıcı", egim: "eğim ve darbe sensörü",
        lcd: "LCD ekran modülü", dht: "DHT sıcaklık sensörü", isik: "ışık algılayıcı", mesafe: "mesafe sensörü",
        buton: "buton modülü", pot: "potansiyometre modülü", servo: "servo motor", rgb: "RGB LED modülü" },
      ek: "Ek Etkinlik", buton_btn: "👆 Basılı tut", isik_et: "Ortamın ışığı", karanlik: "karanlık", aydinlik: "aydınlık",
      pot_et: "Potansiyometre", mesafe_kaydir: "Engele uzaklık", dht_et: "Ortam sıcaklığı", kukla: "Kukla diyor",
    },
    en: {
      bilgisayar: "Computer", usb: "USB cable", kapi: "Port", takili_degil: "not plugged in",
      ipucu: "👆 Drag the cable ends to plug them in: the modules into the ports on the board, the USB cable into the computer.",
      gorev: "Connections", usb_gorev: "USB cable → Computer", calistir: "Run the code", durdur: "Stop", sifirla: "Reset",
      ses: "Sound", kod: "Running code", sensorler: "Sensors",
      ileri: "advanced level", devam: "follow-up task",
      usb_yok: "The code cannot be sent to the board: plug the USB cable into the computer first.",
      hazir: "The board is connected to the computer. You can run the code.",
      calisiyor: "The code is running.",
      tamam: "Great! The connections are correct: the modules are plugged into the ports selected in the code.",
      yanlis: (ad, k, dk) => `The ${ad} is plugged into port ${k}, but the code sends commands to port ${dk}. The port number selected in the code must be the same as the port the module is plugged into.`,
      bos: (ad, dk) => `The ${ad} is not plugged in yet. The code sends commands to port ${dk}.`,
      hareket_btn: "👋 Move in front of the sensor", egim_btn: "📳 Shake the sensor",
      toprak_et: "Soil moisture", kuru: "dry", islak: "wet", araba_btn: "↺ Move the car back to the start", deger: "Value", mesafe_et: "Distance to obstacle",
      yol: "PINOO Bot and the obstacle in front of it",
      ad: { led: "LED module", buzzer: "buzzer module", hareket: "motion sensor", toprak: "soil moisture sensor", egim: "tilt and shock sensor",
        lcd: "LCD screen module", dht: "DHT temperature sensor", isik: "light sensor", mesafe: "distance sensor",
        buton: "button module", pot: "potentiometer module", servo: "servo motor", rgb: "RGB LED module" },
      ek: "Extra Activity", buton_btn: "👆 Press and hold", isik_et: "Light in the room", karanlik: "dark", aydinlik: "bright",
      pot_et: "Potentiometer", mesafe_kaydir: "Distance to obstacle", dht_et: "Room temperature", kukla: "The sprite says",
    },
  };
  // Türkçe yönelme hâli eki (1'e, 2'ye, 6'ya, 9'a, 10'a)
  function ek(n) { return { 1: "e", 2: "ye", 3: "e", 4: "e", 5: "e", 6: "ya", 7: "ye", 8: "e", 9: "a", 10: "a" }[n] || "e"; }
  const buyukHarf = (s) => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);

  const XS = [467, 528, 590, 651, 712];
  const aktifler = [];
  let sesBaglam = null;

  function el(ad, oz, ebeveyn) {
    const e = document.createElementNS(NS, ad);
    for (const k in oz) e.setAttribute(k, oz[k]);
    if (ebeveyn) ebeveyn.appendChild(e);
    return e;
  }
  function yazi(g, x, y, metin, oz = {}) { const t = el("text", { x, y, ...oz }, g); t.textContent = metin; return t; }

  // ---------- çizimler ----------
  function kartCiz(g, m, DY, KAPILAR) {
    const lg = el("g", { transform: `translate(0 ${DY})` }, g);
    el("rect", { x: 45, y: 266, width: 128, height: 86, rx: 7, fill: "#3b3f46" }, lg);
    el("rect", { x: 52, y: 273, width: 114, height: 72, rx: 3, fill: "#a8d8f4" }, lg);
    el("rect", { x: 58, y: 283, width: 46, height: 7, rx: 2, fill: "#e8f6ff" }, lg);
    el("rect", { x: 106, y: 305, width: 20, height: 9, rx: 2, fill: "#f2c230" }, lg);
    el("rect", { x: 128, y: 305, width: 20, height: 9, rx: 2, fill: "#2d6fd6" }, lg);
    el("path", { d: "M28 352 H190 L178 368 H40 Z", fill: "#c9cdd3", stroke: "#a8adb5" }, lg);
    el("rect", { x: 173, y: 326, width: 10, height: 14, rx: 2, fill: "#1e2228", class: "ds-lport", "stroke-width": 3, stroke: "transparent" }, lg);
    yazi(lg, 109, 392, m.bilgisayar, { "text-anchor": "middle", class: "ds-et" });
    el("rect", { x: 415, y: 212, width: 355, height: 295, rx: 12, fill: "#3b8ad8", stroke: "#e03b3b", "stroke-width": 5 }, lg);
    el("rect", { x: 428, y: 227, width: 325, height: 32, rx: 4, fill: "#26282d" }, lg);
    el("rect", { x: 428, y: 457, width: 325, height: 34, rx: 4, fill: "#26282d" }, lg);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) {
      if (c === 0 && r > 0 && r < 4) continue;
      el("circle", { cx: 447 + c * 31.5, cy: 275 + r * 30, r: 11, fill: "#2f78c4", stroke: "#2363a8", "stroke-width": 2 }, lg);
    }
    el("rect", { x: 431, y: 292, width: 30, height: 80, rx: 2, fill: "#26282d" }, lg);
    for (let i = 0; i < 4; i++) el("rect", { x: 435, y: 302 + i * 18, width: 10, height: 5, fill: "#d9a520" }, lg);
    el("rect", { x: 746, y: 322, width: 22, height: 76, rx: 3, fill: "#fff", stroke: "#ccc" }, lg);
    el("rect", { x: 398, y: 395, width: 18, height: 22, rx: 2, fill: "#d8dade", stroke: "#888" }, lg);
    el("rect", { x: 396, y: 450, width: 22, height: 26, rx: 4, fill: "#26282d" }, lg);
    el("circle", { cx: 407, cy: 463, r: 5, fill: "#666" }, lg);
    for (const no in KAPILAR) {
      const k = KAPILAR[no];
      const ly = k.alt ? 474 : 243;
      el("rect", { x: k.x - 17, y: ly - 13, width: 34, height: 26, rx: 2, fill: no == 10 ? "#fff" : k.alt ? "#7c2550" : "#c8283f" }, lg);
      yazi(lg, k.x, ly + 7, no, { "text-anchor": "middle", class: "ds-no", fill: no == 10 ? "#111" : "#fff" });
      const sy = k.alt ? 506 : 196;
      k.yuva = el("rect", { x: k.x - 21, y: sy, width: 42, height: 18, rx: 3, fill: "#1b1c20", "stroke-width": 3, stroke: "transparent" }, lg);
      el("rect", { x: k.x - 12, y: sy + 5, width: 24, height: 8, rx: 1, fill: "#000" }, lg);
    }
  }

  // Modülü çizer. ust: modül kartın üstünde (bağlantı yuvası altta). y0: gövdenin üst kenarı.
  function modulCiz(g, tip, x, ust, y0, W) {
    const mg = el("g", { class: "ds-modul ds-m-" + tip }, g);
    const H = 170, sol = x - W / 2;
    if (tip === "toprak") {
      // toprak nemi algılayıcının iki ucu gövdenin dışına uzanır
      const uy = ust ? y0 - 30 : y0 + H + 30;
      [-11, 11].forEach((dx) => el("path", { d: `M${x + dx - 6} ${ust ? y0 + 10 : y0 + H - 10} V${ust ? uy + 10 : uy - 10} L${x + dx} ${uy} L${x + dx + 6} ${ust ? uy + 10 : uy - 10} V${ust ? y0 + 10 : y0 + H - 10} Z`, fill: "#e0b23a", stroke: "#9c7a1c" }, mg));
    }
    el("rect", { x: sol + 5, y: y0 + 5, width: W, height: H, rx: 8, fill: "rgba(0,0,0,.12)" }, mg);
    el("rect", { x: sol, y: y0, width: W, height: H, rx: 8, fill: "#1f2026" }, mg);
    const cy = ust ? y0 + H - 8 : y0 - 10; // bağlantı yuvasının üst kenarı
    el("rect", { x: x - 24, y: cy, width: 48, height: 36, rx: 4, fill: "#d8304f" }, mg);
    el("rect", { x: x - 15, y: ust ? cy + 14 : cy + 8, width: 30, height: 14, rx: 2, fill: "#a91d38" }, mg);
    const oy = ust ? y0 + 140 : y0 + 46;
    for (let i = 0; i < 4; i++) el("circle", { cx: x - 15 + i * 10, cy: oy, r: 3, fill: "#e0a920" }, mg);
    const hy = ust ? y0 + 88 : y0 + 64;
    [[-14, 0], [14, 0], [-14, 26], [14, 26]].forEach(([dx, dy]) => el("circle", { cx: x + dx, cy: hy + dy, r: 6, fill: "#4a3a2a", stroke: "#8a7050" }, mg));
    el("circle", { cx: x, cy: hy + 13, r: 8, fill: "none", stroke: "#ccc", "stroke-width": 2 }, mg);
    const fy = ust ? y0 + 42 : y0 + 134; // ön yüz elemanının merkezi
    const p = {};
    if (tip === "led") {
      el("circle", { cx: x, cy: fy, r: 27, fill: "#3a1414" }, mg);
      p.led = el("circle", { cx: x, cy: fy, r: 19, fill: "#7a1c1c", class: "ds-led" }, mg);
      p.parlaklik = el("circle", { cx: x, cy: fy, r: 19, fill: "#ff3b3b", opacity: 0 }, mg);
      el("circle", { cx: x - 6, cy: fy - 7, r: 5, fill: "rgba(255,255,255,.35)" }, mg);
    } else if (tip === "buzzer") {
      el("circle", { cx: x, cy: fy, r: 27, fill: "#2a2b30", stroke: "#888", "stroke-width": 2 }, mg);
      el("circle", { cx: x, cy: fy, r: 4, fill: "#111" }, mg);
      yazi(mg, x + 16, fy - 15, "+", { fill: "#ddd", "font-size": 12 });
      p.dalga = el("g", { class: "ds-dalga" }, mg);
      [34, 44, 54].forEach((r) => el("path", { d: `M${x + r * 0.7} ${fy - r * 0.7} A${r} ${r} 0 0 1 ${x + r * 0.7} ${fy + r * 0.7}`, fill: "none", stroke: "#f05a24", "stroke-width": 3, "stroke-linecap": "round" }, p.dalga));
    } else if (tip === "hareket") {
      el("rect", { x: x - 27, y: fy - 27, width: 54, height: 54, rx: 4, fill: "#1f7a44" }, mg);
      el("circle", { cx: x, cy: fy, r: 21, fill: "#f4f6f4" }, mg);
      [15, 9, 3].forEach((r) => el("circle", { cx: x, cy: fy, r, fill: "none", stroke: "#b9c4bb", "stroke-width": 1.5 }, mg));
      p.dalga = el("g", { class: "ds-dalga" }, mg);
      [34, 44].forEach((r) => el("path", { d: `M${x - r * 0.7} ${fy - r * 0.7} A${r} ${r} 0 0 0 ${x - r * 0.7} ${fy + r * 0.7}`, fill: "none", stroke: "#2e9b4f", "stroke-width": 3, "stroke-linecap": "round" }, p.dalga));
    } else if (tip === "toprak") {
      el("rect", { x: x - 24, y: fy - 4, width: 48, height: 8, fill: "#2756a8" }, mg);
      p.damla = yazi(mg, x, fy + 34 * (ust ? 1 : -1) + 6, "💧", { "font-size": 18, "text-anchor": "middle" });
    } else if (tip === "egim") {
      el("path", { d: `M${x - 20} ${fy - 20} q-10 20 0 40 M${x + 20} ${fy - 20} q10 20 0 40`, fill: "none", stroke: "#f2a01c", "stroke-width": 4, "stroke-linecap": "round" }, mg);
      el("rect", { x: x - 13, y: fy - 22, width: 26, height: 44, rx: 6, fill: "#1f5fbf" }, mg);
      el("circle", { cx: x, cy: fy + 6, r: 6, fill: "#111", stroke: "#bbb" }, mg);
    } else if (tip === "lcd") {
      el("rect", { x: x - W / 2 + 7, y: fy - 26, width: W - 14, height: 52, rx: 4, fill: "#0f1f12" }, mg);
      el("rect", { x: x - W / 2 + 11, y: fy - 22, width: W - 22, height: 44, rx: 2, fill: "#7fbf3f" }, mg);
      p.satirlar = [yazi(mg, x - W / 2 + 15, fy - 4, "", { class: "ds-lcd" }), yazi(mg, x - W / 2 + 15, fy + 15, "", { class: "ds-lcd" })];
    } else if (tip === "dht") {
      el("rect", { x: x - 20, y: fy - 26, width: 40, height: 52, rx: 4, fill: "#3a8ad8" }, mg);
      for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) el("rect", { x: x - 15 + c * 8, y: fy - 21 + r * 9, width: 5, height: 6, fill: "#cfe3f7" }, mg);
    } else if (tip === "isik") {
      el("circle", { cx: x, cy: fy, r: 20, fill: "#e8a21a", stroke: "#a86e0a", "stroke-width": 2 }, mg);
      el("path", { d: `M${x - 12} ${fy - 6} h24 M${x - 12} ${fy} h24 M${x - 12} ${fy + 6} h24`, stroke: "#7a4c05", "stroke-width": 2 }, mg);
    } else if (tip === "buton") {
      el("rect", { x: x - 22, y: fy - 22, width: 44, height: 44, rx: 6, fill: "#cfd3d8" }, mg);
      p.kapak = el("circle", { cx: x, cy: fy, r: 15, fill: "#e03b3b", stroke: "#9b1c1c", "stroke-width": 3, class: "ds-kapak" }, mg);
    } else if (tip === "pot") {
      el("circle", { cx: x, cy: fy, r: 24, fill: "#2f6fd6", stroke: "#1d4f9e", "stroke-width": 3 }, mg);
      p.kol = el("g", {}, mg);
      el("circle", { cx: x, cy: fy, r: 14, fill: "#e8eaee" }, p.kol);
      el("rect", { x: x - 2.5, y: fy - 14, width: 5, height: 12, rx: 2, fill: "#2b2f36" }, p.kol);
      p.merkez = { x, y: fy };
    } else if (tip === "servo") {
      el("rect", { x: x - 26, y: fy - 22, width: 52, height: 44, rx: 5, fill: "#2f6fd6" }, mg);
      el("circle", { cx: x - 8, cy: fy, r: 9, fill: "#fff" }, mg);
      p.kol = el("g", {}, mg);
      el("rect", { x: x - 12, y: fy - 4, width: 46, height: 8, rx: 4, fill: "#fafafa", stroke: "#999" }, p.kol);
      p.merkez = { x: x - 8, y: fy };
    } else if (tip === "rgb") {
      p.rgb = [-15, 15].map((dx) => { el("circle", { cx: x + dx, cy: fy, r: 13, fill: "#2a2b30" }, mg); return el("circle", { cx: x + dx, cy: fy, r: 9, fill: "#555", class: "ds-led" }, mg); });
    } else if (tip === "mesafe") {
      [-17, 17].forEach((dx) => { el("circle", { cx: x + dx, cy: fy, r: 15, fill: "#cfd3d8", stroke: "#888", "stroke-width": 2 }, mg); el("circle", { cx: x + dx, cy: fy, r: 8, fill: "#3a3d42" }, mg); });
    }
    p.g = mg;
    return { p, baglanti: { x, y: ust ? cy + 36 : cy } };
  }

  function arabaCiz(g, DY) {
    const y = 950 + DY;
    const ag = el("g", {}, g);
    el("rect", { x: 20, y: y - 26, width: 760, height: 84, rx: 8, fill: "#e9edf2" }, ag);
    el("path", { d: `M30 ${y + 50} H740`, stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "14 10" }, ag);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) el("rect", { x: 748 + j * 14 - (i % 2) * 7, y: y - 22 + i * 15, width: 13, height: 14, fill: "#b5523b", stroke: "#8a3a28" }, ag);
    const araba = el("g", {}, ag);
    el("rect", { x: 0, y: 6, width: 62, height: 30, rx: 6, fill: "#e5483b" }, araba);
    el("rect", { x: 10, y: -2, width: 30, height: 14, rx: 4, fill: "#26282d" }, araba);
    [12, 50].forEach((cx) => el("circle", { cx, cy: 38, r: 8, fill: "#222", stroke: "#666", "stroke-width": 2 }, araba));
    el("rect", { x: 60, y: 12, width: 8, height: 18, rx: 2, fill: "#cfd3d8" }, araba);
    return { araba, y };
  }

  // ---------- kurulum ----------
  function hepsiniDurdur() { while (aktifler.length) aktifler.pop().durdur(); }
  function kur(kap, spec, dil) {
    const en = dil === "en";
    let m = M[en ? "en" : "tr"];
    // 3. sınıfta Pinoo kartındaki yuvalar "port" diye anılır (4. sınıftan itibaren "Kapı")
    if (spec.port && !en) m = { ...m, kapi: "Port",
      yanlis: (ad, k, dk) => `${buyukHarf(ad)} ${k} numaralı porta takılı ama kod ${dk} numaralı porta komut gönderiyor. Kodda seçilen port numarası, modülün takıldığı portla aynı olmalıdır.`,
      bos: (ad, dk) => `${buyukHarf(ad)} henüz takılı değil. Kod ${dk} numaralı porta komut gönderiyor.`,
      tamam: "Harika! Bağlantılar doğru: modüller kodda seçilen portlara takılı.",
      ipucu: "👆 Kabloların uçlarını sürükleyerek takın: modülleri karttaki portlara, USB kablosunu bilgisayara." };
    const moduller = spec.moduller.map((x, i) => ({ ...x, renk: ["#f08a24", "#2e9b4f"][i % 2], ust: x.kapi >= 6 }));
    // kabloların çaprazlanmaması için modüller kapı sırasına göre dizilir (üstte 10 solda, altta 1 solda)
    const ustler = moduller.filter((x) => x.ust).sort((a, b) => b.kapi - a.kapi), altlar = moduller.filter((x) => !x.ust).sort((a, b) => a.kapi - b.kapi);
    const DY = ustler.length ? 300 : 0;
    const arabaVar = spec.kodlar.some((k) => JSON.stringify(k.program).includes('"bot"'));
    const H = 905 + DY + (arabaVar ? 130 : 0);

    const KAPILAR = {};
    XS.forEach((x, i) => { KAPILAR[i + 1] = { x, y: 518 + DY, alt: true }; KAPILAR[10 - i] = { x, y: 192 + DY, alt: false }; });
    const LAPTOP_USB = { x: 196, y: 333 + DY };
    const USB_KART = { x: 398, y: 406 + DY };

    const secenekli = spec.kodlar.length > 1;
    kap.innerHTML = `<div class="ds-ipucu">${m.ipucu}</div>
      <div class="ds-kapsam${DY ? " uzun" : ""}"><svg class="ds-svg" viewBox="0 0 800 ${H}" xmlns="${NS}"></svg></div>
      <div class="ds-panel">
        <div class="ds-gorev"><b>${m.gorev}</b><ul></ul></div>
        <div class="ds-sensor"><b>${m.sensorler}</b><div class="ds-sk"></div></div>
      </div>
      <div class="ds-kukla" hidden>🐱 ${m.kukla}: <b></b></div>
      <div class="ds-kod"><b>${m.kod}</b>${secenekli ? `<label class="ds-sec"><input type="checkbox" class="ds-secenek"> ${en ? spec.kodlar[1].etiket_en : spec.kodlar[1].etiket}</label>` : ""}<div class="ds-sb"></div></div>
      <div class="ds-cubuk">
        <button class="ds-calistir" type="button">▶ ${m.calistir}</button>
        <button class="ds-sifirla" type="button">↺ ${m.sifirla}</button>
        <label class="ds-ses"><input type="checkbox" checked> 🔊 ${m.ses}</label>
        <div class="ds-durum" role="status"></div>
      </div>`;
    const svg = kap.querySelector("svg");
    const gArka = el("g", {}, svg), gKablo = el("g", {}, svg), gUst = el("g", {}, svg);
    kartCiz(gArka, m, DY, KAPILAR);
    const lport = svg.querySelector(".ds-lport");

    // modüller
    const uclar = [];
    function sira(liste, ust) {
      const W = (t) => (t === "lcd" ? 126 : 80);
      const aralik = Math.max(80, ...liste.map((x) => W(x.tip))) + 50;
      const yari = ((liste.length - 1) * aralik) / 2;
      // kartın ortasına hizala; sağ kenardan taşarsa sola kaydır
      const orta = Math.min(592, 785 - Math.max(...liste.map((x) => W(x.tip))) / 2 - yari);
      const bas = orta - yari;
      liste.forEach((md, i) => {
        const mx = bas + i * aralik, w = W(md.tip);
        const y0 = ust ? 92 : 656 + DY;
        const { p, baglanti } = modulCiz(gArka, md.tip, mx, ust, y0, w);
        const ad = buyukHarf(m.ad[md.tip]);
        const sat = ad.length > 13 && ad.includes(" ") ? [ad.slice(0, ad.lastIndexOf(" ")), ad.slice(ad.lastIndexOf(" ") + 1)] : [ad];
        const ly = ust ? 18 : 850 + DY;
        sat.forEach((t, j) => yazi(gArka, mx, ly + j * 17, t, { "text-anchor": "middle", class: "ds-et" }));
        const alt = yazi(gArka, mx, ly + sat.length * 17 + 2, "", { "text-anchor": "middle", class: "ds-alt" });
        const kablo = el("path", { fill: "none", stroke: md.renk, "stroke-width": 7, "stroke-linecap": "round" }, gKablo);
        const fis = el("g", { class: "ds-fis", tabindex: 0, "data-ad": md.tip }, gUst);
        el("rect", { x: -10, y: 0, width: 20, height: 22, rx: 3, fill: "#f4f4f4", stroke: "#9aa" }, fis);
        el("rect", { x: -4, y: -9, width: 8, height: 10, fill: "#d9a520" }, fis);
        el("rect", { x: -16, y: -16, width: 32, height: 52, fill: "transparent" }, fis);
        const dinlenme = ust ? { x: mx + w / 2 + 18, y: 352 } : { x: mx - w / 2 - 16, y: 590 + DY };
        uclar.push({ tur: "modul", md, p, alt, kablo, fis, baglanti, dinlenme, x: dinlenme.x, y: dinlenme.y, kapi: null, deger: md.tip === "toprak" ? 650 : 0 });
      });
    }
    sira(altlar, false); sira(ustler, true);

    // USB
    const usbKablo = el("path", { fill: "none", stroke: "#2d6fd6", "stroke-width": 8, "stroke-linecap": "round" }, gKablo);
    const usbFis = el("g", { class: "ds-fis", tabindex: 0, "data-ad": "usb" }, gUst);
    el("rect", { x: -8, y: -6, width: 12, height: 12, fill: "#c9ccd2", stroke: "#888" }, usbFis);
    el("rect", { x: 4, y: -9, width: 26, height: 18, rx: 3, fill: "#2d6fd6" }, usbFis);
    el("rect", { x: -14, y: -16, width: 50, height: 32, fill: "transparent" }, usbFis);
    const usbEt = yazi(gArka, 300, 300, m.usb, { "text-anchor": "middle", class: "ds-alt" });
    const usb = { tur: "usb", kablo: usbKablo, fis: usbFis, dinlenme: { x: 290, y: 470 + DY }, x: 290, y: 470 + DY, bagli: false };
    uclar.push(usb);
    const modulUclari = uclar.filter((u) => u.tur === "modul");

    // araba (PINOO Bot)
    let araba = null, arabaX = 30, arabaYon = "dur";
    if (arabaVar) {
      araba = arabaCiz(gArka, DY);
      yazi(gArka, 400, araba.y + 82, m.yol, { "text-anchor": "middle", class: "ds-alt" });
    }
    const ENGEL = 742;
    const mesafeCm = () => Math.max(0, Math.round((ENGEL - (arabaX + 68)) / 6));
    function arabaCizim() { if (araba) araba.araba.setAttribute("transform", `translate(${arabaX} ${araba.y})`); }
    arabaCizim();

    function ciz(u) {
      if (u.tur === "usb") {
        u.fis.setAttribute("transform", `translate(${u.x} ${u.y})`);
        u.kablo.setAttribute("d", `M${USB_KART.x} ${USB_KART.y} C${USB_KART.x - 70} ${USB_KART.y} ${u.x + 90} ${u.y} ${u.x + 28} ${u.y}`);
        usbEt.setAttribute("x", (USB_KART.x + u.x) / 2 + 10); usbEt.setAttribute("y", Math.min(USB_KART.y, u.y) - 40);
        return;
      }
      // fişin ucu aşağı mı bakıyor? (üst kapıya takılıysa veya üst modülün boştaki fişiyse)
      const asagi = u.kapi ? !KAPILAR[u.kapi].alt : u.md.ust;
      u.fis.setAttribute("transform", `translate(${u.x} ${u.y})${asagi ? " rotate(180)" : ""}`);
      const ay = asagi ? u.y - 22 : u.y + 22;
      const ky = asagi ? ay - 80 : ay + 80;
      const b = u.baglanti, by = u.md.ust ? b.y + 80 : b.y - 80;
      u.kablo.setAttribute("d", `M${b.x} ${b.y} C${b.x} ${by} ${u.x} ${ky} ${u.x} ${ay}`);
      u.alt.textContent = u.kapi ? `${m.kapi} ${u.kapi}` : m.takili_degil;
    }
    function svgNokta(e) {
      const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      return p.matrixTransform(svg.getScreenCTM().inverse());
    }
    function enYakin(u, x, y) {
      if (u.tur === "usb") return Math.hypot(x - LAPTOP_USB.x, y - LAPTOP_USB.y) < 55 ? "laptop" : null;
      let en = null, d0 = 48;
      for (const no in KAPILAR) {
        if (uclar.some((v) => v !== u && v.kapi == no)) continue;
        const d = Math.hypot(x - KAPILAR[no].x, y - KAPILAR[no].y);
        if (d < d0) { d0 = d; en = +no; }
      }
      return en;
    }
    function vurgula(hedef) {
      for (const no in KAPILAR) KAPILAR[no].yuva.setAttribute("stroke", uclar.some((v) => v.kapi == no) ? "#f2c230" : no == hedef ? "#fff" : "transparent");
      lport.setAttribute("stroke", hedef === "laptop" ? "#fff" : usb.bagli ? "#f2c230" : "transparent");
    }
    uclar.forEach((u) => {
      ciz(u);
      let surukle = false, dx = 0, dy = 0;
      u.fis.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        surukle = true;
        if (gUst.lastChild !== u.fis) gUst.appendChild(u.fis);
        try { u.fis.setPointerCapture(e.pointerId); } catch (x) {}
        const p = svgNokta(e); dx = u.x - p.x; dy = u.y - p.y;
        if (u.tur === "usb") u.bagli = false; else u.kapi = null;
        kap.classList.add("ds-surukle"); guncelle();
      });
      u.fis.addEventListener("pointermove", (e) => {
        if (!surukle) return;
        const p = svgNokta(e);
        u.x = Math.max(20, Math.min(780, p.x + dx)); u.y = Math.max(20, Math.min(H - 20, p.y + dy));
        ciz(u); vurgula(enYakin(u, u.x, u.y));
      });
      const birak = () => {
        if (!surukle) return;
        surukle = false; kap.classList.remove("ds-surukle");
        const h = enYakin(u, u.x, u.y);
        if (h === "laptop") { u.bagli = true; u.x = LAPTOP_USB.x; u.y = LAPTOP_USB.y; }
        else if (h) { u.kapi = h; u.x = KAPILAR[h].x; u.y = KAPILAR[h].y; }
        ciz(u); guncelle();
      };
      u.fis.addEventListener("pointerup", birak);
      u.fis.addEventListener("pointercancel", birak);
    });

    // ---------- sensör denetimleri ----------
    const sk = kap.querySelector(".ds-sk");
    const sensorUcu = (tip) => modulUclari.find((u) => u.md.tip === tip);
    const okunan = JSON.stringify(spec.kodlar.map((k) => k.program));
    const denetimler = [];
    if (sensorUcu("hareket") && okunan.includes('"hareket"')) {
      const u = sensorUcu("hareket");
      sk.insertAdjacentHTML("beforeend", `<div class="ds-sd"><button type="button" class="ds-btn">${m.hareket_btn}</button> <span class="ds-dg"></span></div>`);
      const b = sk.lastChild.querySelector("button"), dg = sk.lastChild.querySelector(".ds-dg");
      let zt;
      b.addEventListener("click", () => { u.deger = 1; clearTimeout(zt); zt = setTimeout(() => { u.deger = 0; }, 2500); });
      denetimler.push(() => { dg.textContent = `${m.deger}: ${u.deger}`; u.p.dalga.classList.toggle("calan", u.deger === 1); });
    }
    if (sensorUcu("egim") && okunan.includes('"egim"')) {
      const u = sensorUcu("egim");
      sk.insertAdjacentHTML("beforeend", `<div class="ds-sd"><button type="button" class="ds-btn">${m.egim_btn}</button> <span class="ds-dg"></span></div>`);
      const b = sk.lastChild.querySelector("button"), dg = sk.lastChild.querySelector(".ds-dg");
      let zt;
      b.addEventListener("click", () => { u.deger = 1; clearTimeout(zt); zt = setTimeout(() => { u.deger = 0; }, 2000); });
      denetimler.push(() => { dg.textContent = `${m.deger}: ${u.deger}`; u.p.g.classList.toggle("ds-salla", u.deger === 1); });
    }
    if (sensorUcu("toprak") && okunan.includes('"toprak"')) {
      const u = sensorUcu("toprak");
      sk.insertAdjacentHTML("beforeend", `<div class="ds-sd"><label>${m.toprak_et}: <b class="ds-dg"></b><span class="ds-aralik"><span>${m.kuru}</span><input type="range" min="0" max="1023" value="${u.deger}"><span>${m.islak}</span></span></label></div>`);
      const r = sk.lastChild.querySelector("input"), dg = sk.lastChild.querySelector(".ds-dg");
      r.addEventListener("input", () => { u.deger = +r.value; });
      denetimler.push(() => { dg.textContent = `${u.deger} (${u.deger < 300 ? m.kuru : m.islak})`; u.p.damla.style.opacity = u.deger < 300 ? 0.15 : 1; });
    }
    // buton: basılı tutuldukça 1
    modulUclari.filter((u) => u.md.tip === "buton").forEach((u) => {
      sk.insertAdjacentHTML("beforeend", `<div class="ds-sd">${buyukHarf(m.ad.buton)} (${m.kapi} ${u.md.kapi}): <button type="button" class="ds-btn ds-basili">${m.buton_btn}</button> <span class="ds-dg"></span></div>`);
      const b = sk.lastChild.querySelector("button"), dg = sk.lastChild.querySelector(".ds-dg");
      const bas = (e) => { e.preventDefault(); u.deger = 1; }, birak = () => { u.deger = 0; };
      [b, u.p.g].forEach((h) => { h.addEventListener("pointerdown", bas); h.addEventListener("pointerup", birak); h.addEventListener("pointerleave", birak); h.addEventListener("pointercancel", birak); });
      u.p.g.style.cursor = "pointer";
      denetimler.push(() => { dg.textContent = `${m.deger}: ${u.deger}`; u.p.kapak.setAttribute("r", u.deger ? 12 : 15); });
    });
    // kaydırıcılı sensörler
    const kaydirici = (tip, etiket, min, max, ilk, birim, ad1, ad2, ciz) => {
      const u = sensorUcu(tip); if (!u) return;
      u.deger = ilk;
      sk.insertAdjacentHTML("beforeend", `<div class="ds-sd"><label>${etiket}: <b class="ds-dg"></b><span class="ds-aralik"><span>${ad1}</span><input type="range" min="${min}" max="${max}" value="${ilk}"><span>${ad2}</span></span></label></div>`);
      const r = sk.lastChild.querySelector("input"), dg = sk.lastChild.querySelector(".ds-dg");
      r.addEventListener("input", () => { u.deger = +r.value; });
      denetimler.push(() => { dg.textContent = `${u.deger}${birim}`; if (ciz) ciz(u); });
    };
    if (okunan.includes('"isik"')) kaydirici("isik", m.isik_et, 0, 1023, 700, "", m.karanlik, m.aydinlik);
    if (okunan.includes('"pot"')) kaydirici("pot", m.pot_et, 0, 1023, 0, "", "0", "1023", (u) => u.p.kol.setAttribute("transform", `rotate(${-135 + (u.deger / 1023) * 270} ${u.p.merkez.x} ${u.p.merkez.y})`));
    if (okunan.includes('"dht"')) kaydirici("dht", m.dht_et, 10, 40, 24, " °C", "10 °C", "40 °C");
    if (!araba && okunan.includes('"mesafe"')) kaydirici("mesafe", m.mesafe_kaydir, 2, 100, 60, " cm", "2 cm", "100 cm");
    if (araba) {
      sk.insertAdjacentHTML("beforeend", `<div class="ds-sd">${m.mesafe_et}: <b class="ds-dg"></b><br><button type="button" class="ds-btn">${m.araba_btn}</button></div>`);
      const b = sk.lastChild.querySelector("button"), dg = sk.lastChild.querySelector(".ds-dg");
      b.addEventListener("click", () => { arabaX = 30; arabaCizim(); });
      denetimler.push(() => { dg.textContent = `${mesafeCm()} cm`; });
    }
    // yapay zekâ girdileri (kamera / mikrofon): seçenek düğmeleri
    const yz = {};
    (spec.yz || []).forEach((g) => {
      yz[g.id] = g.ilk ?? "";
      const ad = g[dil === "en" ? "en" : "tr"];
      sk.insertAdjacentHTML("beforeend", `<div class="ds-sd ds-yz"><span>${ad}:</span> ${g.sec.map((o, i) => `<button type="button" class="ds-btn ds-yzb" data-i="${i}">${o[dil === "en" ? "en" : "tr"]}</button>`).join(" ")}</div>`);
      const satir = sk.lastChild, dugmeler = [...satir.querySelectorAll("button")];
      let zt;
      dugmeler.forEach((b) => b.addEventListener("click", () => {
        const o = g.sec[+b.dataset.i]; yz[g.id] = o.v;
        if (g.anlik) { clearTimeout(zt); zt = setTimeout(() => { yz[g.id] = g.ilk ?? ""; }, 1500); }
      }));
      denetimler.push(() => dugmeler.forEach((b) => b.classList.toggle("secili", g.sec[+b.dataset.i].v === yz[g.id])));
    });
    if (!denetimler.length) kap.querySelector(".ds-sensor").remove();
    const denetimGuncelle = () => denetimler.forEach((f) => f());
    denetimGuncelle();
    const denetimZaman = setInterval(denetimGuncelle, 200);

    // kodda okunan sensör değeri: o kapıda o sensör yoksa 0
    function sensorOku(tip, kapi) {
      const u = modulUclari.find((v) => v.kapi === kapi && v.md.tip === tip);
      if (!u) return 0;
      return tip === "mesafe" && araba ? mesafeCm() : u.deger;
    }

    // ---------- kod gösterimi ----------
    const sbKap = kap.querySelector(".ds-sb");
    const secKutu = kap.querySelector(".ds-secenek");
    let kod = spec.kodlar[0], bloklar = [];
    function kodYaz() {
      kod = spec.kodlar[secKutu && secKutu.checked ? 1 : 0];
      if (kod.spec.tip === "yatay" && typeof KodBloklari !== "undefined") {
        // 3. sınıf: Pinoo yatay blokları; vurgulanacak blok numarası = bloğun çizim sırası (data-i)
        sbKap.innerHTML = KodBloklari.ciz(kod.spec.bloklar, dil);
        bloklar = [...sbKap.querySelectorAll(".kb")].sort((a, b) => a.dataset.i - b.dataset.i);
      } else {
        if (typeof PinooBloklari !== "undefined") PinooBloklari.ciz(sbKap, kod.spec, dil, { numarasiz: true });
        bloklar = [...sbKap.querySelectorAll("g.sb-blok")];
      }
      if (typeof KodBloklari !== "undefined") KodBloklari.bagla(sbKap);
    }
    function aktifYap(set) { bloklar.forEach((g, i) => g.classList.toggle("ds-aktif", set.has(i))); }

    // ---------- çalışma ----------
    const durumEl = kap.querySelector(".ds-durum");
    const btn = kap.querySelector(".ds-calistir");
    const sesKutu = kap.querySelector(".ds-ses input");
    let bipZaman = null;
    let calisiyor = false, zaman = null, osc = null, gen = null, gecis = new Set(), arabaZaman = null;
    const kapiDurum = {}; // kapı -> {tip, deger}
    const degisken = {};
    const kuklaEl = kap.querySelector(".ds-kukla");
    const kuklaDe = (v) => { kuklaEl.hidden = false; kuklaEl.querySelector("b").textContent = v; };
    const lcd = { hazir: null, satir: ["", ""] };

    if (secKutu) secKutu.addEventListener("change", () => { const c = calisiyor; durdur(); kodYaz(); if (c) baslat(); guncelle(); });
    kodYaz();

    function cikislar() {
      let buzCal = false, frek = null;
      modulUclari.forEach((u) => {
        const d = u.kapi && kapiDurum[u.kapi];
        const acik = !!(d && d.tip === u.md.tip && d.deger == 1 && !(d.bitis && Date.now() >= d.bitis));
        if (u.md.tip === "led") {
          const sinyal = d && d.tip === "led" && d.sinyal != null ? d.sinyal : null;
          const r = u.md.renk_led === "yesil" ? ["#22c55e", "#14532d"] : ["#ff3b3b", "#7a1c1c"];
          u.p.led.setAttribute("fill", acik ? r[0] : r[1]); u.p.led.classList.toggle("yanik", acik);
          u.p.led.style.filter = acik ? `drop-shadow(0 0 10px ${r[0]})` : "";
          u.p.parlaklik.setAttribute("fill", r[0]);
          u.p.parlaklik.setAttribute("opacity", sinyal != null ? sinyal / 255 : 0);
          u.p.parlaklik.style.filter = sinyal ? `drop-shadow(0 0 ${4 + sinyal / 20}px ${r[0]})` : "";
        }
        else if (u.md.tip === "servo") {
          const aci = d && d.tip === "servo" ? d.aci : (u.sonAci ?? 0);
          u.sonAci = aci;
          u.p.kol.setAttribute("transform", `rotate(${-aci} ${u.p.merkez.x} ${u.p.merkez.y})`);
        }
        else if (u.md.tip === "rgb") {
          const yan = d && d.tip === "rgb" && d.yak;
          u.p.rgb[0].setAttribute("fill", yan ? d.renk : "#555");
          u.p.rgb[0].style.filter = yan ? `drop-shadow(0 0 8px ${d.renk})` : "";
        }
        else if (u.md.tip === "buzzer") { u.p.dalga.classList.toggle("calan", acik); buzCal = buzCal || acik; if (acik && d.frek) frek = d.frek; }
        else if (u.md.tip === "lcd") {
          const goster = calisiyor && lcd.hazir === u.kapi;
          u.p.satirlar.forEach((t, i) => (t.textContent = goster ? lcd.satir[i] : ""));
        }
      });
      sesAyarla(buzCal, frek);
    }
    function sesAyarla(ac, frek) {
      if (ac && sesKutu.checked) {
        try {
          sesBaglam = sesBaglam || new (window.AudioContext || window.webkitAudioContext)();
          if (!osc) {
            osc = sesBaglam.createOscillator(); const gn = sesBaglam.createGain();
            osc.type = "square"; osc.frequency.value = 2200; gn.gain.value = 0.03;
            osc.connect(gn).connect(sesBaglam.destination); osc.start();
          }
          osc.frequency.value = frek || 2200;
        } catch (e) { /* ses desteklenmiyor */ }
      } else if (osc) { try { osc.stop(); } catch (e) {} osc = null; }
    }
    sesKutu.addEventListener("change", () => { if (!sesKutu.checked) sesAyarla(false); });

    const degerAl = (x) => {
      if (x && typeof x === "object" && !Array.isArray(x)) return x.v != null ? (degisken[x.v] ?? 0) : 0;
      if (Array.isArray(x)) { const [op, a, b] = x, A = degerAl(a), B = degerAl(b); return op === "+" ? A + B : op === "-" ? A - B : op === "*" ? A * B : op === "/" ? (B ? A / B : 0) : 0; }
      return x;
    };
    const kosulDogru = (k) => {
      if (k.veya) return k.veya.some(kosulDogru);
      if (k.ve) return k.ve.every(kosulDogru);
      const v = k.yz != null ? yz[k.yz] : k.var != null ? (degisken[k.var] ?? 0) : sensorOku(k.sensor, k.kapi);
      const w = degerAl(k.deger);
      return k.op === "=" ? v == w : k.op === "<" ? v < w : k.op === ">=" ? v >= w : v > w;
    };
    function* yurut(dugumler) {
      for (const n of dugumler) {
        if (n.b != null && n.t !== "surekli" && n.t !== "eger") gecis.add(n.b);
        if (n.ek && n.t !== "lcd") n.ek.forEach((i) => gecis.add(i));
        if (n.t === "set") kapiDurum[n.kapi] = { tip: n.tip, deger: n.deger };
        else if (n.t === "bip") {
          // buzzer kısa bir süre öter, program beklemeden sonraki bloğa geçer
          const sure = (n.s || 0.5) * 1000;
          kapiDurum[n.kapi] = { tip: "buzzer", deger: 1, frek: n.frek, bitis: Date.now() + sure };
          clearTimeout(bipZaman); bipZaman = setTimeout(() => { if (calisiyor) cikislar(); }, sure + 20);
        }
        else if (n.t === "oku") { degisken[n.var] = sensorOku(n.sensor, n.kapi); if (n.rb != null) gecis.add(n.rb); }
        else if (n.t === "servo") kapiDurum[n.kapi] = { tip: "servo", aci: n.aci };
        else if (n.t === "sinyal") { const v = Math.round(sensorOku(n.sensor, n.kaynak) / (n.bol || 1)); kapiDurum[n.kapi] = { tip: "led", deger: v > 0 ? 0 : 0, sinyal: Math.max(0, Math.min(255, v)) }; (n.ek || []).forEach((i) => gecis.add(i)); }
        else if (n.t === "rgb") kapiDurum[n.kapi] = { tip: "rgb", renk: n.renk, yak: (kapiDurum[n.kapi] || {}).yak };
        else if (n.t === "rgb_yak") { const d = kapiDurum[n.kapi]; if (d) d.yak = true; }
        else if (n.t === "de") { kuklaDe(n.var != null ? degisken[n.var] : n.yazi); if (n.rb != null) gecis.add(n.rb); }
        else if (n.t === "bekle") yield n.s * 1000;
        else if (n.t === "lcd_hazir") lcd.hazir = n.kapi;
        else if (n.t === "lcd") {
          if (n.temizle !== false) lcd.satir = ["", ""];
          const y = Array.isArray(n.yazi) ? n.yazi.map((p) => (typeof p === "object" ? Math.round(degerAl(p)) : p)).join("") : n.yazi;
          lcd.satir[(n.satir || 1) - 1] = String(y).slice(0, 16); (n.ek || []).forEach((i) => gecis.add(i));
        }
        else if (n.t === "hesap") degisken[n.var] = degerAl(n.ifade);
        else if (n.t === "bot") arabaYon = n.yon;
        else if (n.t === "eger") {
          const k = n.kosul; (k.b || []).forEach((i) => gecis.add(i));
          const dogru = kosulDogru(k);
          yield* yurut(dogru ? n.ise : n.degilse || []);
        } else if (n.t === "surekli") {
          while (true) { yield* yurut(n.ic); yield 120; }
        }
      }
    }
    function adim() {
      if (!calisiyor) return;
      gecis = new Set();
      const r = gen.next();
      aktifYap(gecis); cikislar(); guncelle();
      if (!r.done) zaman = setTimeout(adim, r.value);
    }
    function baslat() {
      if (!usb.bagli) { guncelle(m.usb_yok); return; }
      calisiyor = true; btn.innerHTML = `■ ${m.durdur}`; btn.classList.add("dur");
      gen = yurut(kod.program);
      if (araba) arabaZaman = setInterval(() => {
        if (arabaYon === "ileri" && arabaX + 68 < ENGEL - 2) { arabaX += 4; arabaCizim(); }
      }, 50);
      adim();
    }
    function durdur() {
      calisiyor = false; clearTimeout(zaman); clearInterval(arabaZaman);
      for (const k in kapiDurum) delete kapiDurum[k];
      lcd.hazir = null; lcd.satir = ["", ""]; arabaYon = "dur";
      for (const k in degisken) delete degisken[k];
      kuklaEl.hidden = true;
      cikislar(); aktifYap(new Set());
      btn.innerHTML = `▶ ${m.calistir}`; btn.classList.remove("dur");
    }
    btn.addEventListener("click", () => { if (calisiyor) { durdur(); guncelle(); } else baslat(); });
    kap.querySelector(".ds-sifirla").addEventListener("click", () => {
      durdur();
      uclar.forEach((u) => { u.x = u.dinlenme.x; u.y = u.dinlenme.y; u.kapi = null; u.bagli = false; ciz(u); });
      arabaX = 30; arabaCizim();
      guncelle();
    });

    // kodun kullandığı modüller (isteğe bağlı olanlar hariç)
    function kullanilan() {
      const s = JSON.stringify(kod.program);
      return moduller.filter((md) => !md.secimli && (s.includes(`"tip":"${md.tip}"`) || s.includes(`"sensor":"${md.tip}"`) || s.includes(`"t":"${md.tip}"`) || (md.tip === "lcd" && s.includes('"lcd_hazir"'))));
    }
    function guncelle(mesaj) {
      vurgula(null);
      if (!usb.bagli && calisiyor) durdur();
      const ul = kap.querySelector(".ds-gorev ul");
      const isler = moduller.map((md) => {
        const u = modulUclari.find((v) => v.md === md);
        return { ok: u.kapi === md.kapi, secimli: md.secimli, yazi: `${buyukHarf(m.ad[md.tip])} → ${m.kapi} ${md.kapi}${md.secimli ? ` <i>(${m[md.secimli]})</i>` : ""}` };
      });
      isler.push({ ok: usb.bagli, yazi: m.usb_gorev });
      const html = isler.map((x) => `<li class="${x.ok ? "ok" : ""}${x.secimli ? " sec" : ""}">${x.ok ? "✅" : "⬜"} ${x.yazi}</li>`).join("");
      if (ul.innerHTML !== html) ul.innerHTML = html;
      let d = mesaj, tur = mesaj ? "uyari" : "";
      if (!d) {
        if (!usb.bagli) { d = isler.every((x, j) => x.ok || x.secimli || j === isler.length - 1) ? m.usb_yok : ""; tur = "uyari"; }
        else if (calisiyor) {
          const sorun = kullanilan().map((md) => {
            const u = modulUclari.find((v) => v.md === md);
            if (u.kapi === md.kapi) return null;
            return u.kapi ? m.yanlis(m.ad[md.tip], u.kapi, md.kapi) : m.bos(m.ad[md.tip], md.kapi);
          }).filter(Boolean);
          if (sorun.length) { d = sorun[0]; tur = "uyari"; }
          else if (isler.every((x) => x.ok || x.secimli)) { d = m.tamam; tur = "ok"; }
          else d = m.calisiyor;
        } else d = m.hazir;
      }
      if (durumEl.textContent !== (d || "")) durumEl.textContent = d || "";
      durumEl.className = "ds-durum " + tur;
    }
    guncelle();
    aktifler.push({ durdur: () => { durdur(); clearInterval(denetimZaman); } });
  }

  return { kur, hepsiniDurdur };
})();
