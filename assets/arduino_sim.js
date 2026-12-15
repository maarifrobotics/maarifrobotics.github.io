// ================= ARDUINO UNO: KART KEŞFİ ve KOD SİMÜLASYONU =================
// kesif(): kartın parçalarını üzerine gelerek/dokunarak tanıtan etkileşimli kart.
// bagla(): Arduino kod pencerelerine "Simülasyon" düğmesi ekler; kod tarayıcıda
// sanal bir Arduino UNO üzerinde çalışır (LED, buzzer, buton, potansiyometre, LDR,
// HC-SR04, DHT11, servo, Seri Port Ekranı ve Bluetooth telefon).
const ArduinoSim = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const YAZI = {
    tr: {
      ipucu: "👆 Kartın parçalarının üzerine gelin veya dokunun. Aşağıdaki düğmelerle pin gruplarını kart üzerinde görün.",
      gruplar: { dijital: "Dijital pinler", pwm: "PWM pinleri", analog: "Analog pinler", guc: "Güç pinleri" },
      L_ipucu: "L ledine tıklayarak yakıp söndürün.",
      parca: {
        mcu: ["Mikrodenetleyici (ATmega328P)", "Kartın beyni. Yüklenen kod burada saklanır ve çalışır. İçinde işlemci, 32 KB program belleği ve 2 KB çalışma belleği bulunur."],
        usb: ["USB girişi", "Kartı bilgisayara bağlar. Kod bu kabloyla karta yüklenir, kart buradan 5 volt elektrik de alır. Seri Port Ekranı'na giden mesajlar da bu kablodan geçer."],
        jak: ["Güç girişi (DC jak)", "Kart bilgisayara bağlı değilken 7–12 voltluk bir adaptör veya pil ile buradan çalıştırılır."],
        reset: ["Reset düğmesi", "Basınca kod baştan başlar: setup bir kez daha çalışır, ardından loop dönmeye başlar. Karttaki kod silinmez."],
        usbcip: ["USB-seri çip (ATmega16U2)", "Bilgisayardan gelen USB verisini mikrodenetleyicinin anlayacağı seri veriye çevirir."],
        kristal: ["Kristal (16 MHz)", "Kartın saatidir. Saniyede 16 milyon vuruşla işlemcinin hızını ve delay, millis gibi zaman komutlarının doğruluğunu belirler."],
        regulator: ["Voltaj regülatörü", "Güç girişinden gelen gerilimi kartın kullandığı 5 volta düşürür ve sabit tutar."],
        kondansator: ["Kondansatörler", "Gerilimdeki ani dalgalanmaları süzerek karta düzgün elektrik gitmesini sağlar."],
        dijital: ["Dijital pinler (0–13)", "HIGH (5 V) veya LOW (0 V) olmak üzere iki durum verir ya da okur. LED, buzzer ve buton gibi parçalar bu pinlere bağlanır. 0 (RX) ve 1 (TX) pinleri USB haberleşmesinde kullanıldığından devrelerde boş bırakılır."],
        pwm: ["PWM pinleri (~3, 5, 6, 9, 10, 11)", "Numarasının yanında ~ işareti olan dijital pinler. analogWrite ile 0–255 arası kademeli çıkış üretir; LED parlaklığı ve motor hızı böyle ayarlanır."],
        analog: ["Analog pinler (A0–A5)", "0 ile 5 volt arasındaki gerilimi analogRead ile 0–1023 arası bir sayı olarak okur. Potansiyometre ve LDR gibi sensörler buraya bağlanır."],
        guc: ["Güç pinleri (3.3V, 5V, GND, Vin)", "Devreye elektrik verir. 5V ve 3.3V artı uçtur, GND devrenin ortak eksi ucudur. Her devrenin eksi ucu GND'ye bağlanır."],
        ozel: ["SCL, SDA ve AREF", "SCL ve SDA, ekran gibi modüllerle I2C haberleşmesi için; AREF analog okumalarda referans gerilim için kullanılır. Bu derste kullanılmaz."],
        ledL: ["L ledi (pin 13)", "13 numaralı pine bağlı hazır led. Blink örneği bu ledi yakıp söndürür. Tıklayarak yakıp söndürebilirsiniz."],
        ledon: ["ON ledi", "Karta elektrik geldiğini gösterir. Kart USB kablosuyla bilgisayara bağlanınca yanar."],
        txrx: ["TX ve RX ledleri", "Kart bilgisayarla haberleşirken yanıp söner. Kod yüklenirken ve Serial.print ile veri gönderilirken TX ledi yanar."],
        icsp: ["ICSP pinleri", "Çipleri USB kullanmadan programlamak için kullanılan özel pinler. Derste kullanılmaz."],
      },
      sim: "Simülasyon", sim_ac: "▶ Simülasyonda çalıştır", sim_kapat: "Simülasyonu kapat", basla: "▶ Başlat", durdur: "■ Durdur", sifirla: "↺ Reset",
      ses: "Ses", calisiyor: "Kod çalışıyor", durdu: "Durduruldu", hazir: "Başlat'a basın. Sensör değerlerini kaydırıcılarla değiştirebilirsiniz.",
      hata: "Bu kod simülasyonda çalıştırılamadı: ", seri: "Seri Port Ekranı", baud: "baud", temizle: "Temizle",
      led: "LED", buzzer: "Buzzer", buton: "Buton", basili: "👆 Basılı tut", pot: "Potansiyometre", ldr: "Işık sensörü (LDR)", analog: "Analog giriş",
      karanlik: "🌙 karanlık", aydinlik: "☀️ aydınlık", mesafe: "Ultrasonik mesafe sensörü (HC-SR04)", cm: "cm", dht: "Sıcaklık-nem sensörü (DHT11)",
      sicaklik: "Sıcaklık", nem: "Nem", servo: "Servo motor", aci: "açı", pin: "pin", tel: "Telefon (Bluetooth)", gonder: "Gönder",
      gelen: "Arduino'dan gelen", bekliyor: "henüz veri yok", sessiz: "sessiz", ldrL: "L ledi (pin 13)",
      ipucu_sim: "Kodu değiştirmek için indirip Arduino IDE'de açın. Simülasyon, kodu gerçek bir kart olmadan denemenizi sağlar.",
      parcaYok: "Kod çalışınca kullandığı parçalar burada görünür.",
    },
    en: {
      ipucu: "👆 Hover over or tap the parts of the board. Use the buttons below to see the pin groups on the board.",
      gruplar: { dijital: "Digital pins", pwm: "PWM pins", analog: "Analog pins", guc: "Power pins" },
      L_ipucu: "Click the L LED to turn it on and off.",
      parca: {
        mcu: ["Microcontroller (ATmega328P)", "The brain of the board. The uploaded code is stored and runs here. It has a processor, 32 KB of program memory and 2 KB of working memory."],
        usb: ["USB port", "Connects the board to the computer. The code is uploaded to the board through this cable, and the board also gets 5 volts of power from it. Messages to the Serial Monitor also travel through this cable."],
        jak: ["Power input (DC jack)", "When the board is not connected to a computer, it runs from here with a 7–12 volt adapter or battery."],
        reset: ["Reset button", "Pressing it starts the code again: setup runs once more, then loop starts repeating. The code on the board is not deleted."],
        usbcip: ["USB-serial chip (ATmega16U2)", "Turns the USB data from the computer into serial data that the microcontroller understands."],
        kristal: ["Crystal (16 MHz)", "The board's clock. With 16 million ticks a second it sets the speed of the processor and the accuracy of time commands such as delay and millis."],
        regulator: ["Voltage regulator", "Lowers the voltage from the power input to the 5 volts the board uses and keeps it steady."],
        kondansator: ["Capacitors", "Smooth out sudden changes in voltage so that the board gets steady power."],
        dijital: ["Digital pins (0–13)", "Give or read two states: HIGH (5 V) or LOW (0 V). Parts such as LEDs, buzzers and buttons are connected to these pins. Pins 0 (RX) and 1 (TX) are used for USB communication, so they are left free in circuits."],
        pwm: ["PWM pins (~3, 5, 6, 9, 10, 11)", "Digital pins with a ~ sign next to their number. They produce a gradual output from 0 to 255 with analogWrite; this is how LED brightness and motor speed are set."],
        analog: ["Analog pins (A0–A5)", "Read a voltage between 0 and 5 volts as a number from 0 to 1023 with analogRead. Sensors such as potentiometers and LDRs are connected here."],
        guc: ["Power pins (3.3V, 5V, GND, Vin)", "Supply power to the circuit. 5V and 3.3V are the positive ends; GND is the common negative end of the circuit. The negative end of every circuit is connected to GND."],
        ozel: ["SCL, SDA and AREF", "SCL and SDA are used for I2C communication with modules such as screens; AREF is the reference voltage for analog readings. They are not used in this course."],
        ledL: ["L LED (pin 13)", "A built-in LED connected to pin 13. The Blink example turns this LED on and off. You can click it to turn it on and off."],
        ledon: ["ON LED", "Shows that the board has power. It lights up when the board is connected to the computer with the USB cable."],
        txrx: ["TX and RX LEDs", "Blink while the board communicates with the computer. The TX LED lights up while code is uploaded and while data is sent with Serial.print."],
        icsp: ["ICSP pins", "Special pins used to program the chips without USB. They are not used in this course."],
      },
      sim: "Simulation", sim_ac: "▶ Run in the simulator", sim_kapat: "Close the simulator", basla: "▶ Start", durdur: "■ Stop", sifirla: "↺ Reset",
      ses: "Sound", calisiyor: "Code running", durdu: "Stopped", hazir: "Press Start. You can change the sensor values with the sliders.",
      hata: "This code could not be run in the simulator: ", seri: "Serial Monitor", baud: "baud", temizle: "Clear",
      led: "LED", buzzer: "Buzzer", buton: "Button", basili: "👆 Press and hold", pot: "Potentiometer", ldr: "Light sensor (LDR)", analog: "Analog input",
      karanlik: "🌙 dark", aydinlik: "☀️ bright", mesafe: "Ultrasonic distance sensor (HC-SR04)", cm: "cm", dht: "Temperature-humidity sensor (DHT11)",
      sicaklik: "Temperature", nem: "Humidity", servo: "Servo motor", aci: "angle", pin: "pin", tel: "Phone (Bluetooth)", gonder: "Send",
      gelen: "Received from Arduino", bekliyor: "no data yet", sessiz: "silent", ldrL: "L LED (pin 13)",
      ipucu_sim: "To change the code, download it and open it in the Arduino IDE. The simulator lets you try the code without a real board.",
      parcaYok: "The parts the code uses appear here when it runs.",
    },
  };
  const kac = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  // ---------- Kart çizimi ----------
  const UST = [["SCL", null], ["SDA", null], ["AREF", null], ["GND", "gnd"], ["13", 13], ["12", 12], ["~11", 11], ["~10", 10], ["~9", 9], ["8", 8],
    ["7", 7], ["~6", 6], ["~5", 5], ["4", 4], ["~3", 3], ["2", 2], ["TX→1", 1], ["RX←0", 0]];
  const ALT = [["", null], ["IOREF", "g"], ["RESET", "g"], ["3.3V", "g"], ["5V", "g"], ["GND", "g"], ["GND", "g"], ["Vin", "g"], ["A0", 14], ["A1", 15], ["A2", 16], ["A3", 17], ["A4", 18], ["A5", 19]];
  const PWM = [3, 5, 6, 9, 10, 11];
  const ustX = (i) => (i < 10 ? 228 + i * 26 : 490 + (i - 10) * 26);
  const altX = (i) => (i < 8 ? 296 + i * 26 : 516 + (i - 8) * 26);

  function kartSVG(T, numarali) {
    const P = T.parca;
    const g = (k, ic) => `<g class="kb ak-${k}" tabindex="0" data-b="${kac(P[k][0])}" data-a="${kac(P[k][1])}">${ic}</g>`;
    const pinKare = (x, y, no) => `<rect class="ak-pin" ${no !== null && no !== undefined ? `data-pin="${no}"` : ""} x="${x - 8}" y="${y}" width="16" height="16" rx="2" fill="#1b1b1b" stroke="#444"/><rect x="${x - 3}" y="${y + 5}" width="6" height="6" fill="#7a7a7a" pointer-events="none"/>`;
    const etiket = (x, y, t, ust) => `<text x="${x}" y="${y}" transform="rotate(-90 ${x} ${y})" text-anchor="${ust ? "start" : "end"}" font-size="11" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">${t}</text>`;
    // üst sıra: gruplara ayır
    const ustGrup = { ozel: "", guc: "", dijital: "", pwm: "" };
    UST.forEach(([t, no], i) => {
      const x = ustX(i), parca = pinKare(x, 44, typeof no === "number" ? no : null) + etiket(x + 4, 72, t, false);
      const grup = no === null ? "ozel" : no === "gnd" ? "guc" : PWM.includes(no) ? "pwm" : "dijital";
      ustGrup[grup] += parca;
    });
    const altGrup = { guc: "", analog: "" };
    ALT.forEach(([t, no], i) => {
      const x = altX(i), parca = pinKare(x, 478, typeof no === "number" ? no : null) + (t ? etiket(x + 4, 470, t, true) : "");
      if (no === null || no === "g") altGrup.guc += parca; else altGrup.analog += parca;
    });
    const header = (x1, x2, y) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="26" rx="2" fill="#111"/>`;
    const dip = () => {
      let o = `<rect x="372" y="330" width="262" height="64" rx="4" fill="#1d1d1f"/><path d="M372 352 a10 10 0 0 1 0 20" fill="#00878F"/>`;
      for (let i = 0; i < 14; i++) o += `<rect x="${380 + i * 18}" y="322" width="8" height="9" fill="#c9ccd0"/><rect x="${380 + i * 18}" y="393" width="8" height="9" fill="#c9ccd0"/>`;
      return o + `<text x="503" y="368" text-anchor="middle" font-size="16" font-weight="800" fill="#bbb" font-family="monospace">ATMEGA328P</text>`;
    };
    const icsp = (x, y, d) => { let o = `<rect x="${x}" y="${y}" width="${d ? 30 : 46}" height="${d ? 46 : 30}" fill="#111"/>`; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const px = d ? x + 6 + j * 14 : x + 6 + i * 14, py = d ? y + 6 + i * 14 : y + 6 + j * 14; o += `<rect x="${px}" y="${py}" width="6" height="6" fill="#d4af37"/>`; } return o; };
    const led = (cls, x, y, renk, yaz, sag) => `<rect class="${cls}" data-renk="${renk}" x="${x}" y="${y}" width="16" height="9" rx="2" fill="#e8e3d8" stroke="#bbb"/><text x="${sag ? x + 22 : x - 6}" y="${y + 9}" text-anchor="${sag ? "start" : "end"}" font-size="12" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">${yaz}</text>`;
    const no = numarali ? numaraIsaretleri() : "";
    return `<svg viewBox="0 0 710 540" class="ak-svg" xmlns="${NS}" role="img">
      <rect x="30" y="20" width="664" height="500" rx="16" fill="#00878F" stroke="#006a71" stroke-width="3"/>
      ${[[180, 500], [672, 500], [672, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#0a6a70" stroke-width="3"/>`).join("")}
      <path d="M80 268 h260 M340 268 v50 M150 300 h150" stroke="#0a7179" stroke-width="3" fill="none"/>
      ${header(214, 492 - 26 + 18, 40)}${header(478, 686, 40)}${header(282, 498, 474)}${header(502, 660, 474)}
      ${g("ozel", ustGrup.ozel)}${g("dijital", ustGrup.dijital)}${g("pwm", ustGrup.pwm)}
      ${g("guc", ustGrup.guc + altGrup.guc)}${g("analog", altGrup.analog)}
      ${g("usb", `<rect x="4" y="96" width="150" height="116" rx="4" fill="#c9ccd0" stroke="#8d939a" stroke-width="2"/><rect x="18" y="114" width="122" height="80" rx="3" fill="#a9aeb4"/><rect x="40" y="134" width="78" height="40" rx="3" fill="#30343a"/>`)}
      ${g("jak", `<rect x="12" y="384" width="134" height="92" rx="6" fill="#1b1b1d"/><circle cx="56" cy="430" r="22" fill="#2c2c2f"/><circle cx="56" cy="430" r="7" fill="#999"/>`)}
      ${g("reset", `<rect x="176" y="40" width="40" height="40" rx="4" fill="#c9ccd0"/><circle cx="196" cy="60" r="12" fill="#d33"/>`)}
      ${g("icsp", icsp(232, 120, false) + icsp(640, 236, true))}
      ${g("usbcip", `<rect x="196" y="180" width="64" height="64" rx="3" fill="#1d1d1f"/><text x="228" y="217" text-anchor="middle" font-size="11" fill="#999" font-family="monospace">16U2</text>`)}
      ${g("kristal", `<rect x="292" y="190" width="70" height="28" rx="14" fill="#d9dce0" stroke="#9aa0a6" stroke-width="2"/><text x="327" y="209" text-anchor="middle" font-size="11" font-weight="800" fill="#555" font-family="monospace">16.000</text>`)}
      ${g("regulator", `<rect x="168" y="408" width="56" height="44" rx="3" fill="#1d1d1f"/><rect x="172" y="396" width="48" height="14" fill="#c9ccd0"/>`)}
      ${g("kondansator", `<circle cx="196" cy="340" r="22" fill="#c9ccd0" stroke="#8d939a" stroke-width="2"/><circle cx="252" cy="340" r="22" fill="#c9ccd0" stroke="#8d939a" stroke-width="2"/><path d="M178 340 h36 M234 340 h36" stroke="#8d939a" stroke-width="2"/>`)}
      ${g("mcu", dip())}
      <text x="520" y="200" text-anchor="middle" font-size="58" font-weight="900" fill="#fff" font-family="Nunito,sans-serif" opacity=".95">UNO</text>
      ${g("ledL", led("ak-L", 330, 108, "#ffb020", "L"))}
      ${g("txrx", led("ak-TX", 330, 132, "#ffb020", "TX") + led("ak-RX", 330, 150, "#ffb020", "RX"))}
      ${g("ledon", led("ak-ON", 600, 286, "#3ddc84", "ON", false))}
      ${no}
    </svg>`;
  }
  // Yazdırma görünümü için numaralı işaretler
  const NUMARA = [["mcu", 503, 330], ["usb", 80, 96], ["jak", 80, 384], ["reset", 196, 40], ["usbcip", 228, 180], ["kristal", 327, 190],
    ["regulator", 196, 396], ["dijital", 336, 44], ["pwm", 384, 44], ["analog", 581, 478], ["guc", 400, 478], ["ledL", 338, 108], ["ledon", 608, 286]];
  function numaraIsaretleri() {
    return NUMARA.map(([k, x, y], i) => `<g><circle cx="${x}" cy="${y}" r="15" fill="#F15A24" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${i + 1}</text></g>`).join("");
  }
  function ledYak(svg, sinif, deger) {
    const r = svg.querySelector("." + sinif); if (!r) return;
    const d = Math.max(0, Math.min(1, deger));
    r.setAttribute("fill", d > 0 ? r.dataset.renk : "#e8e3d8");
    r.style.opacity = d > 0 ? 0.35 + 0.65 * d : 1;
    r.style.filter = d > 0 ? `drop-shadow(0 0 ${3 + 6 * d}px ${r.dataset.renk})` : "";
  }

  // ---------- Kart keşfi ----------
  function kesif(kap, dil) {
    const T = YAZI[dil === "en" ? "en" : "tr"];
    const yazdir = document.documentElement.classList.contains("yazdir");
    if (yazdir) {
      kap.innerHTML = `<div class="ak-kart">${kartSVG(T, true)}</div><ol class="ak-liste">${NUMARA.map(([k]) => `<li><b>${T.parca[k][0]}:</b> ${T.parca[k][1]}</li>`).join("")}</ol>`;
      return;
    }
    kap.innerHTML = `<div class="mb-ipucu">${T.ipucu}</div><div class="ak-kart">${kartSVG(T, false)}</div>
      <div class="ak-sekme">${Object.entries(T.gruplar).map(([k, v]) => `<button type="button" class="mb-btn ak-g-${k}" data-g="${k}">${v}</button>`).join("")}</div>
      <div class="ak-aciklama" hidden></div>`;
    const svg = kap.querySelector("svg"), ac = kap.querySelector(".ak-aciklama");
    kap.querySelectorAll(".ak-sekme button").forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation();
      const acik = b.classList.contains("secik");
      kap.querySelectorAll(".ak-sekme button").forEach((x) => x.classList.remove("secik"));
      svg.querySelectorAll(".vurgu").forEach((x) => x.classList.remove("vurgu"));
      svg.classList.remove("ak-vurgulu");
      if (acik) { ac.hidden = true; return; }
      b.classList.add("secik");
      const k = b.dataset.g;
      const secim = k === "dijital" ? ".ak-dijital, .ak-pwm" : ".ak-" + k;
      svg.classList.add("ak-vurgulu");
      svg.querySelectorAll(secim).forEach((x) => x.classList.add("vurgu"));
      ac.hidden = false; ac.className = "ak-aciklama ak-r-" + k;
      ac.innerHTML = `<b>${T.parca[k][0]}</b>${T.parca[k][1]}`;
    }));
    let L = 0;
    ledYak(svg, "ak-ON", 1);
    svg.querySelector(".ak-ledL").addEventListener("click", () => { L = 1 - L; ledYak(svg, "ak-L", L); svg.querySelector('[data-pin="13"]').classList.toggle("yuksek", !!L); });
    if (typeof KodBloklari !== "undefined") KodBloklari.bagla(kap);
  }

  // ---------- Arduino C → JavaScript çevirici ----------
  const TIP = String.raw`(?:const\s+)?(?:unsigned\s+)?(?:long\s+long|long|int|float|double|bool|boolean|char|byte|String|word|short|size_t|uint8_t|int8_t|uint16_t|int16_t|uint32_t|int32_t)`;
  const TAMSAYI = /^(?:const\s+)?(?:unsigned\s+)?(?:long\s+long|long|int|byte|word|short|size_t|u?int\d+_t)$/;
  function yorumSil(kod) {
    let s = "", i = 0;
    while (i < kod.length) {
      const c = kod[i];
      if (c === '"' || c === "'") {
        let j = i + 1;
        while (j < kod.length && kod[j] !== c && kod[j] !== "\n") { if (kod[j] === "\\") j++; j++; }
        const ic = kod.slice(i + 1, j);
        if (c === "'") s += JSON.stringify(JSON.parse('"' + ic.replace(/"/g, '\\"') + '"'));
        else s += '"' + ic + '"';
        i = j + 1;
      } else if (kod.startsWith("//", i)) { while (i < kod.length && kod[i] !== "\n") i++; }
      else if (kod.startsWith("/*", i)) { const j = kod.indexOf("*/", i + 2); i = j < 0 ? kod.length : j + 2; }
      else { s += c; i++; }
    }
    return s;
  }
  function cevir(hamKod) {
    let s = yorumSil(hamKod);
    const tamsayilar = new Set(), ondaliklar = new Set(), fonksiyonlar = new Set();
    const pinAdlari = {}; // pin numarası → değişken adları
    s = s.replace(/^\s*#include.*$/gm, "");
    s = s.replace(/^\s*#define\s+(\w+)\s+(.+)$/gm, (_, a, b) => { if (/^\d+$|^A\d$/.test(b.trim())) (pinAdlari[pinNo(b.trim())] ||= []).push(a); return `const ${a} = ${b.trim()};`; });
    // Fonksiyon tanımı yoksa kod parçası loop içine alınır (ör. yalnızca bir for döngüsü)
    const fnRe = new RegExp(String.raw`^[ \t]*(?:void|${TIP})\s+(\w+)\s*\(([^)]*)\)\s*\{`, "gm");
    if (!fnRe.test(s)) s = `void loop() {\n${s}\n}`;
    // Tanımlanmamış nesneler (önceki kutuda kalan Servo vb.)
    const tanimli = (ad) => new RegExp(String.raw`\b(Servo|DHT|SoftwareSerial)\s+${ad}\b`).test(s);
    for (const m of s.matchAll(/\b(\w+)\.(write|attach)\(/g)) if (!/^(Serial|bluetooth)$/.test(m[1]) && !tanimli(m[1])) s = `Servo ${m[1]};\n` + s;
    s = s.replace(/^\s*Servo\s+(\w+)\s*;/gm, (_, a) => `let ${a} = new __Servo("${a}");`);
    s = s.replace(/^\s*DHT\s+(\w+)\s*\(([^)]*)\)\s*;/gm, (_, a, b) => `let ${a} = new __DHT(${b});`);
    s = s.replace(/^\s*SoftwareSerial\s+(\w+)\s*\(([^)]*)\)\s*;/gm, (_, a) => `let ${a} = __bt;`);
    s = s.replace(new RegExp(String.raw`^([ \t]*)(?:void|${TIP})\s+(\w+)\s*\(([^)]*)\)\s*\{`, "gm"), (_, bos, ad, par) => {
      fonksiyonlar.add(ad);
      const p = par.trim() && par.trim() !== "void" ? par.split(",").map((x) => x.trim().split(/\s+/).pop().replace(/[&*]/g, "")).join(", ") : "";
      return `${bos}async function ${ad}(${p}) {`;
    });
    // Diziler
    s = s.replace(new RegExp(String.raw`\b(${TIP})\s+(\w+)\s*\[\s*\d*\s*\]\s*=\s*\{([^}]*)\}`, "g"), (_, tip, ad, ic) => { (TAMSAYI.test(tip) ? tamsayilar : ondaliklar).add(ad); return `let ${ad} = [${ic}]`; });
    s = s.replace(new RegExp(String.raw`\b(${TIP})\s+(\w+)\s*\[\s*(\d+)\s*\]\s*;`, "g"), (_, tip, ad, n) => `let ${ad} = new Array(${n}).fill(0);`);
    // Değişkenler
    s = s.replace(new RegExp(String.raw`\b(${TIP})\s+(\w+)\s*(=|;)`, "g"), (_, tip, ad, isaret) => {
      if (TAMSAYI.test(tip.trim())) { tamsayilar.add(ad); ondaliklar.delete(ad); } else if (/float|double/.test(tip)) { ondaliklar.add(ad); tamsayilar.delete(ad); }
      return isaret === ";" ? `let ${ad} = 0;` : `let ${ad} =`;
    });
    // Pin adları: int ledPin = 8;
    for (const m of hamKod.matchAll(/\b(\w+)\s*=\s*(\d+|A\d)\s*;/g)) { const no = pinNo(m[2]); if (no !== null && no <= 19) (pinAdlari[no] ||= []).push(m[1]); }
    for (const m of hamKod.matchAll(/\b(\w+)\s*\[\s*\]\s*=\s*\{([^}]*)\}/g)) m[2].split(",").forEach((x, i) => { const no = pinNo(x.trim()); if (no !== null) (pinAdlari[no] ||= []).push(`${m[1]}[${i}]`); });
    // Tamsayı atamaları
    s = s.replace(/\b(let\s+)?(\w+)\s*=(?!=)\s*([^;{}]+);/g, (tum, l, ad, ifade) => (tamsayilar.has(ad) ? `${l || ""}${ad} = __i(${ifade});` : tum));
    s = s.replace(/\((int|long|byte)\)\s*/g, "__i").replace(/\((float|double)\)\s*/g, "");
    // Ultrasonik tetik pinleri LED sayılmasın
    const tetik = new Set([...hamKod.matchAll(/digitalWrite\(\s*(\w+)\s*,\s*(?:HIGH|LOW)\s*\)\s*;\s*(?:\/\/[^\n]*)?\s*delayMicroseconds/g)].map((m) => m[1]));
    tetik.forEach((ad) => { s = s.replace(new RegExp(String.raw`digitalWrite\(\s*${ad}\b`, "g"), `__tetik(${ad}`); });
    // Ondalık sayılar Serial'e 2 basamakla yazılır
    s = s.replace(/\.(print|println)\(\s*(\w+)\s*\)/g, (tum, f, ad) => (ondaliklar.has(ad) ? `.${f}(__f(${ad}))` : tum));
    // Bekleyen çağrılar
    s = s.replace(/\bdelay\s*\(/g, "await delay(").replace(/\bdelayMicroseconds\s*\(/g, "await delayMicroseconds(");
    s = s.replace(/\b(\w+)\.(print|println|write|parseInt)\s*\(/g, (tum, nesne, f) => `await ${nesne}.${f}(`);
    s = s.replace(/\bpulseIn\s*\(/g, "await pulseIn(");
    fonksiyonlar.forEach((ad) => { s = s.replace(new RegExp(String.raw`(^|[^\w.])(?<!function\s)${ad}\s*\(`, "gm"), `$1await ${ad}(`); });
    s = s.replace(/\bisnan\s*\(/g, "isNaN(");
    return { js: s, pinAdlari, kullanim: hamKod };
  }
  function pinNo(t) {
    if (/^\d+$/.test(t)) return +t;
    const m = /^A(\d)$/.exec(t); if (m) return 14 + +m[1];
    if (t === "LED_BUILTIN") return 13;
    return null;
  }

  // ---------- Sanal kart ve çalışma zamanı ----------
  const aktifler = [];
  let sesBaglam = null;
  function hepsiniDurdur() { aktifler.splice(0).forEach((s) => s.durdur()); }

  function simulator(kap, hamKod, dil) {
    const T = YAZI[dil === "en" ? "en" : "tr"];
    kap.innerHTML = `<div class="ars-ust"><button type="button" class="ars-btn ars-basla">${T.basla}</button><button type="button" class="ars-btn ars-reset">${T.sifirla}</button>
        <label class="ars-ses"><input type="checkbox" checked> 🔊 ${T.ses}</label><span class="ars-durum">${T.hazir}</span></div>
      <div class="ars-govde"><div class="ars-kart">${kartSVG(T, false)}</div><div class="ars-parcalar"><div class="ars-bos">${T.parcaYok}</div></div></div>
      <div class="ars-seri" hidden><div class="ars-seri-bas"><span>🖥️ ${T.seri}</span><span class="ars-baud">9600 ${T.baud}</span><button type="button" class="ars-temizle">${T.temizle}</button></div><pre></pre></div>`;
    const svg = kap.querySelector("svg"), parcalar = kap.querySelector(".ars-parcalar"), durum = kap.querySelector(".ars-durum");
    const seriKutu = kap.querySelector(".ars-seri"), seriPre = seriKutu.querySelector("pre"), sesKutu = kap.querySelector(".ars-ses input");
    seriKutu.querySelector(".ars-temizle").onclick = () => { seriPre.textContent = ""; };
    if (typeof KodBloklari !== "undefined") KodBloklari.bagla(kap.querySelector(".ars-kart"));
    let C;
    try { C = cevir(hamKod); } catch (e) { durum.textContent = T.hata + e.message; return; }
    const ad = (no) => (C.pinAdlari[no] || []).filter((x, i, a) => a.indexOf(x) === i).join(", ");
    const pinYazi = (no) => (no >= 14 ? "A" + (no - 14) : String(no));
    let calisiyor = false, nesil = 0, bas = 0;
    let st;
    const sifir = () => ({ mod: {}, cikis: {}, pwm: {}, ton: {}, giris: {}, kart: {}, servo: {}, bt: { gelen: [], btn: null }, analog: {}, mesafe: 100, sic: 24, nem: 45 });
    st = sifir();
    function parcaEkle(anahtar, html, kur) {
      if (kap.querySelector(`[data-parca="${anahtar}"]`)) return kap.querySelector(`[data-parca="${anahtar}"]`);
      parcalar.querySelector(".ars-bos")?.remove();
      const d = document.createElement("div"); d.className = "ars-parca"; d.dataset.parca = anahtar; d.innerHTML = html;
      parcalar.appendChild(d); if (kur) kur(d); return d;
    }
    const ledRenk = (no) => { const a = ad(no).toLowerCase(); return /yesil|green/.test(a) ? "#34c759" : /sari|yellow/.test(a) ? "#ffcc00" : /mavi|blue/.test(a) ? "#0a84ff" : /lamba|ic|beyaz|white/.test(a) ? "#ffd27a" : "#ff3b30"; };
    function pinBoya(no, deger) {
      const r = svg.querySelector(`[data-pin="${no}"]`); if (!r) return;
      r.classList.toggle("yuksek", deger > 0); r.style.opacity = deger > 0 ? 0.45 + 0.55 * deger : "";
    }
    function ledGuncelle(no) {
      const deger = no in st.pwm ? st.pwm[no] / 255 : st.cikis[no] ? 1 : 0;
      pinBoya(no, deger);
      if (no === 13) ledYak(svg, "ak-L", deger);
      if (st.ton[no] !== undefined) return;
      const p = parcaEkle("led" + no, `<div class="ars-ad">💡 ${no === 13 && !ad(13) ? T.ldrL : `${T.led} · ${T.pin} ${pinYazi(no)}`}${ad(no) ? ` <i>(${ad(no)})</i>` : ""}</div><div class="ars-led"><span class="ars-ampul"></span><b class="ars-deger"></b></div>`);
      const amp = p.querySelector(".ars-ampul"), renk = ledRenk(no);
      amp.style.background = deger > 0 ? renk : "#3a3f48";
      amp.style.opacity = deger > 0 ? 0.35 + 0.65 * deger : 1;
      amp.style.boxShadow = deger > 0 ? `0 0 ${6 + 18 * deger}px ${renk}` : "none";
      p.querySelector(".ars-deger").textContent = no in st.pwm ? `analogWrite: ${st.pwm[no]}` : st.cikis[no] ? "HIGH" : "LOW";
    }
    // ses
    const osil = {};
    function sesCal(no, f) {
      if (!sesKutu.checked || !f) { sesKes(no); return; }
      try {
        sesBaglam ||= new (window.AudioContext || window.webkitAudioContext)();
        if (!osil[no]) { const o = sesBaglam.createOscillator(), g = sesBaglam.createGain(); o.type = "square"; g.gain.value = 0.04; o.connect(g).connect(sesBaglam.destination); o.start(); osil[no] = o; }
        osil[no].frequency.value = f;
      } catch (e) { /* ses yok */ }
    }
    function sesKes(no) { if (osil[no]) { try { osil[no].stop(); } catch (e) {} delete osil[no]; } }
    sesKutu.addEventListener("change", () => { if (!sesKutu.checked) Object.keys(osil).forEach(sesKes); });
    function buzzerGuncelle(no) {
      kap.querySelector(`[data-parca="led${no}"]`)?.remove();
      const f = st.ton[no];
      const p = parcaEkle("buz" + no, `<div class="ars-ad">🔔 ${T.buzzer} · ${T.pin} ${pinYazi(no)}${ad(no) ? ` <i>(${ad(no)})</i>` : ""}</div><div class="ars-buz"><span class="ars-hop">🔈</span><b class="ars-deger"></b></div>`);
      p.classList.toggle("caliyor", !!f);
      p.querySelector(".ars-hop").textContent = f ? "🔊" : "🔈";
      p.querySelector(".ars-deger").textContent = f ? `${f} Hz` : T.sessiz;
      pinBoya(no, f ? 1 : 0);
      sesCal(no, f);
    }
    function butonKart(no) {
      parcaEkle("btn" + no, `<div class="ars-ad">🔘 ${T.buton} · ${T.pin} ${pinYazi(no)}${ad(no) ? ` <i>(${ad(no)})</i>` : ""}</div><button type="button" class="ars-buton">${T.basili}</button><b class="ars-deger">LOW</b>`, (d) => {
        const b = d.querySelector(".ars-buton"), dg = d.querySelector(".ars-deger");
        const ayarla = (v) => { st.giris[no] = v; b.classList.toggle("basili", !!v); dg.textContent = v ? "HIGH" : "LOW"; pinBoya(no, v); };
        b.addEventListener("pointerdown", (e) => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); ayarla(1); });
        ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => b.addEventListener(ev, () => ayarla(0)));
        b.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") ayarla(1); });
        b.addEventListener("keyup", () => ayarla(0));
      });
    }
    function analogKart(no) {
      const a = (ad(no) + " " + (C.kullanim.match(new RegExp(String.raw`(\w+)\s*=\s*analogRead\(\s*(?:${(C.pinAdlari[no] || []).concat(pinYazi(no)).join("|")})\s*\)`)) || [""])[0]).toLowerCase();
      const ldr = /ldr|isik|ışık|light/.test(a) || (/ldr/i.test(C.kullanim) && !/pot/i.test(a));
      const pot = !ldr && (/pot/.test(a) || /servo|map\(analogRead/i.test(C.kullanim) || true);
      if (!(no in st.analog)) st.analog[no] = ldr ? 600 : 512;
      const baslik = ldr ? `🔆 ${T.ldr}` : pot ? `🎛️ ${T.pot}` : `〰️ ${T.analog}`;
      parcaEkle("an" + no, `<div class="ars-ad">${baslik} · ${pinYazi(no)}${ad(no) ? ` <i>(${ad(no)})</i>` : ""}</div>
        <input type="range" min="0" max="1023" value="${st.analog[no]}" class="ars-kaydir${ldr ? " isik" : ""}">${ldr ? `<div class="ars-uclar"><span>${T.karanlik}</span><span>${T.aydinlik}</span></div>` : ""}<b class="ars-deger">analogRead: ${st.analog[no]}</b>`, (d) => {
        const r = d.querySelector("input"), dg = d.querySelector(".ars-deger");
        r.addEventListener("input", () => { st.analog[no] = +r.value; dg.textContent = "analogRead: " + r.value; });
      });
    }
    function mesafeKart() {
      parcaEkle("mesafe", `<div class="ars-ad">📡 ${T.mesafe}</div><div class="ars-mesafe"><span class="ars-sensor">◉◉</span><span class="ars-yol"><span class="ars-engel">▮</span></span></div>
        <input type="range" min="2" max="300" value="${st.mesafe}" class="ars-kaydir"><b class="ars-deger">${st.mesafe} ${T.cm}</b>`, (d) => {
        const r = d.querySelector("input"), dg = d.querySelector(".ars-deger"), en = d.querySelector(".ars-engel");
        const g = () => { st.mesafe = +r.value; dg.textContent = r.value + " " + T.cm; en.style.left = (r.value / 300) * 92 + "%"; };
        r.addEventListener("input", g); g();
      });
    }
    function dhtKart() {
      parcaEkle("dht", `<div class="ars-ad">🌡️ ${T.dht}</div>
        <label class="ars-satir">${T.sicaklik} <input type="range" min="0" max="50" step="1" value="${st.sic}" class="ars-kaydir s"><b>${st.sic} °C</b></label>
        <label class="ars-satir">${T.nem} <input type="range" min="20" max="95" step="1" value="${st.nem}" class="ars-kaydir n"><b>%${st.nem}</b></label>`, (d) => {
        const s = d.querySelector(".s"), n = d.querySelector(".n");
        s.addEventListener("input", () => { st.sic = +s.value; s.nextElementSibling.textContent = s.value + " °C"; });
        n.addEventListener("input", () => { st.nem = +n.value; n.nextElementSibling.textContent = "%" + n.value; });
      });
    }
    function servoGuncelle(sv) {
      const p = parcaEkle("servo" + sv.ad, `<div class="ars-ad">⚙️ ${T.servo}${sv.pin !== null ? ` · ${T.pin} ${sv.pin}` : ""} <i>(${sv.ad})</i></div>
        <svg viewBox="0 0 120 80" class="ars-servo"><rect x="20" y="40" width="80" height="34" rx="5" fill="#1f5fbf"/><path d="M10 74 A50 50 0 0 1 110 74" fill="none" stroke="#d5dbe6" stroke-width="2" stroke-dasharray="3 4"/>
        <g class="kol" style="transform-origin:60px 56px"><rect x="56" y="10" width="8" height="48" rx="4" fill="#fff" stroke="#333"/></g><circle cx="60" cy="56" r="8" fill="#eee" stroke="#333"/></svg><b class="ars-deger"></b>`);
      p.querySelector(".kol").style.transform = `rotate(${sv.aci - 90}deg)`;
      p.querySelector(".ars-deger").textContent = `${T.aci}: ${sv.aci}°`;
    }
    function telefonKart() {
      const harfler = [...new Set([...C.kullanim.matchAll(/==\s*'(.)'/g)].map((m) => m[1]))];
      const sayili = /parseInt/.test(C.kullanim);
      const ust = (h) => { const m = C.kullanim.match(new RegExp(String.raw`==\s*'${h}'\s*\)\s*\{([^}]*)`)); return m && /\.write\(/.test(m[1]) ? 180 : 255; };
      parcaEkle("tel", `<div class="ars-ad">📱 ${T.tel}</div><div class="ars-tel">
        ${harfler.length && !sayili ? `<div class="ars-tel-btn">${harfler.map((h) => `<button type="button" data-h="${h}">${h}</button>`).join("")}</div>` : ""}
        ${sayili ? harfler.map((h) => `<label class="ars-satir"><b>${h}</b><input type="range" min="0" max="${ust(h)}" value="0" data-h="${h}" class="ars-kaydir"><span>0</span></label>`).join("") : ""}
        <div class="ars-tel-gir"><input type="text" maxlength="20" placeholder="A"><button type="button">${T.gonder}</button></div>
        ${/bluetooth\.print/.test(C.kullanim) ? `<div class="ars-tel-ekran"><small>${T.gelen}</small><div class="ars-gelen">${T.bekliyor}</div></div>` : ""}</div>`, (d) => {
        d.querySelectorAll(".ars-tel-btn button").forEach((b) => b.addEventListener("click", () => btGonder(b.dataset.h)));
        d.querySelectorAll("input[type=range]").forEach((r) => r.addEventListener("input", () => { r.nextElementSibling.textContent = r.value; btGonder(r.dataset.h + r.value + "\n"); }));
        const g = d.querySelector(".ars-tel-gir input");
        const gonder = () => { if (g.value) { btGonder(g.value); g.value = ""; } };
        d.querySelector(".ars-tel-gir button").addEventListener("click", gonder);
        g.addEventListener("keydown", (e) => { if (e.key === "Enter") gonder(); });
      });
    }
    function btGonder(t) { st.bt.gelen.push(...t); ledYak(svg, "ak-RX", 1); setTimeout(() => ledYak(svg, "ak-RX", 0), 80); }
    // Seri
    let txZaman = 0;
    function seriYaz(t) {
      seriKutu.hidden = false;
      const alt = seriPre.scrollTop + seriPre.clientHeight >= seriPre.scrollHeight - 4;
      seriPre.textContent += t;
      if (seriPre.textContent.length > 12000) seriPre.textContent = seriPre.textContent.slice(-9000).replace(/^[^\n]*\n/, "");
      if (alt) seriPre.scrollTop = seriPre.scrollHeight;
      ledYak(svg, "ak-TX", 1); clearTimeout(txZaman); txZaman = setTimeout(() => ledYak(svg, "ak-TX", 0), 60);
    }
    let btSatir = "";
    function btYaz(t) {
      telefonKart();
      btSatir += t;
      const satirlar = btSatir.split("\n");
      if (satirlar.length > 1) { const son = satirlar.slice(0, -1).filter((x) => x.trim()).pop(); if (son !== undefined && kap.querySelector(".ars-gelen")) kap.querySelector(".ars-gelen").textContent = son.trim(); btSatir = satirlar.pop(); }
    }
    const metin = (v) => (typeof v === "number" && !Number.isInteger(v) ? v.toFixed(2) : String(v));

    // Çalışma zamanı API'si
    function api(benim) {
      const canli = () => { if (benim !== nesil || !calisiyor) throw new Error("__DUR__"); };
      const bekle = (ms) => new Promise((r) => setTimeout(r, ms)).then(canli);
      const pinCoz = (p) => (typeof p === "number" ? p : pinNo(String(p)));
      const seriBekle = (n) => bekle(Math.max(0, Math.min(200, n / 0.96)));
      const yazici = (cikis, satir) => async (v) => { canli(); const t = (v === undefined ? "" : metin(v)) + (satir ? "\n" : ""); cikis(t); await seriBekle(t.length); };
      class Servo { constructor(a) { this.ad = a; this.pin = null; this.aci = 90; } attach(p) { this.pin = p; servoGuncelle(this); } async write(a) { canli(); this.aci = Math.max(0, Math.min(180, Math.round(a))); servoGuncelle(this); if (this.pin !== null) pinBoya(this.pin, 1); } read() { return this.aci; } }
      class DHTx { constructor() {} begin() { dhtKart(); } readTemperature() { dhtKart(); return st.sic; } readHumidity() { dhtKart(); return st.nem; } }
      const bt = {
        begin() { telefonKart(); }, setTimeout() {}, available() { telefonKart(); return st.bt.gelen.length; },
        read() { return st.bt.gelen.length ? st.bt.gelen.shift() : -1; },
        async parseInt() {
          const t0 = Date.now(); let s = "", basladi = false;
          while (Date.now() - t0 < 1000) {
            canli();
            if (!st.bt.gelen.length) { if (basladi) break; await bekle(10); continue; }
            const c = st.bt.gelen[0];
            if (/[0-9]/.test(c) || (c === "-" && !basladi)) { s += st.bt.gelen.shift(); basladi = true; } else if (basladi) break; else st.bt.gelen.shift();
          }
          return s ? parseInt(s, 10) : 0;
        },
        print: yazici(btYaz, false), println: yazici(btYaz, true), write: yazici(btYaz, false),
      };
      const Serial = { begin() { seriKutu.hidden = false; }, print: yazici(seriYaz, false), println: yazici(seriYaz, true), write: yazici(seriYaz, false), available() { return 0; }, read() { return -1; } };
      return {
        HIGH: 1, LOW: 0, INPUT: 0, OUTPUT: 1, INPUT_PULLUP: 2, LED_BUILTIN: 13, A0: 14, A1: 15, A2: 16, A3: 17, A4: 18, A5: 19, DHT11: 11, DHT22: 22, true: true, false: false,
        pinMode(p, m) { p = pinCoz(p); st.mod[p] = m; },
        digitalWrite(p, v) { canli(); p = pinCoz(p); st.cikis[p] = v ? 1 : 0; delete st.pwm[p]; ledGuncelle(p); },
        analogWrite(p, v) { canli(); p = pinCoz(p); st.pwm[p] = Math.max(0, Math.min(255, Math.round(v))); ledGuncelle(p); },
        digitalRead(p) { canli(); p = pinCoz(p); butonKart(p); return st.giris[p] ? 1 : 0; },
        analogRead(p) { canli(); p = pinCoz(p); if (p < 14) p += 14; analogKart(p); return st.analog[p]; },
        tone(p, f) { canli(); p = pinCoz(p); st.ton[p] = Math.round(f); buzzerGuncelle(p); },
        noTone(p) { p = pinCoz(p); st.ton[p] = 0; buzzerGuncelle(p); },
        __tetik(p, v) { canli(); mesafeKart(); },
        async pulseIn() { canli(); mesafeKart(); await bekle(Math.min(20, st.mesafe * 0.058)); return Math.round(st.mesafe * 2 / 0.0343); },
        delay: (ms) => bekle(Math.max(0, ms)), delayMicroseconds: () => bekle(0),
        millis: () => Date.now() - bas, micros: () => (Date.now() - bas) * 1000,
        map: (x, a, b, c, d) => Math.trunc(((x - a) * (d - c)) / (b - a) + c),
        constrain: (x, a, b) => Math.min(b, Math.max(a, x)), abs: Math.abs, min: Math.min, max: Math.max, sqrt: Math.sqrt, pow: Math.pow,
        random: (a, b) => (b === undefined ? Math.floor(Math.random() * a) : a + Math.floor(Math.random() * (b - a))),
        __i: (v) => (typeof v === "number" ? Math.trunc(v) : v), __f: (v) => Number(v).toFixed(2),
        __Servo: Servo, __DHT: DHTx, __bt: bt, Serial,
      };
    }
    const ADLAR = ["HIGH", "LOW", "INPUT", "OUTPUT", "INPUT_PULLUP", "LED_BUILTIN", "A0", "A1", "A2", "A3", "A4", "A5", "DHT11", "DHT22", "pinMode", "digitalWrite", "analogWrite", "digitalRead", "analogRead", "tone", "noTone", "__tetik", "pulseIn", "delay", "delayMicroseconds", "millis", "micros", "map", "constrain", "abs", "min", "max", "sqrt", "pow", "random", "__i", "__f", "__Servo", "__DHT", "__bt", "Serial"];
    async function calistir() {
      durdur(); const benim = ++nesil; calisiyor = true; bas = Date.now();
      st = sifir(); parcalar.innerHTML = `<div class="ars-bos">${T.parcaYok}</div>`; seriPre.textContent = ""; seriKutu.hidden = true;
      svg.querySelectorAll(".yuksek").forEach((x) => { x.classList.remove("yuksek"); x.style.opacity = ""; });
      ["ak-L", "ak-TX", "ak-RX"].forEach((k) => ledYak(svg, k, 0)); ledYak(svg, "ak-ON", 1);
      durum.textContent = "⏳ " + T.calisiyor; kap.classList.add("ars-calisiyor");
      kap.querySelector(".ars-basla").textContent = T.durdur;
      const A = api(benim);
      let mod;
      try {
        const govde = `const {${ADLAR.join(",")}} = __api;\n${C.js}\nreturn { setup: typeof setup === "function" ? setup : null, loop: typeof loop === "function" ? loop : null };`;
        mod = await new Function("__api", `return (async () => {\n${govde}\n})();`)(A);
      } catch (e) { hataGoster(e); return; }
      try {
        if (mod.setup) await mod.setup();
        let son = Date.now();
        while (benim === nesil && calisiyor) {
          if (mod.loop) await mod.loop(); else await new Promise((r) => setTimeout(r, 200));
          if (Date.now() - son < 4) await new Promise((r) => setTimeout(r, 4));
          son = Date.now();
          if (benim !== nesil || !calisiyor) break;
        }
      } catch (e) { if (e.message !== "__DUR__") hataGoster(e); }
    }
    function hataGoster(e) { durum.textContent = T.hata + (e && e.message ? e.message : e); durdur(true); }
    function durdur(hataVar) {
      if (!calisiyor) return;
      calisiyor = false; nesil++;
      Object.keys(osil).forEach(sesKes);
      kap.classList.remove("ars-calisiyor");
      kap.querySelector(".ars-basla").textContent = T.basla;
      if (!hataVar) durum.textContent = T.durdu;
    }
    kap.querySelector(".ars-basla").addEventListener("click", () => (calisiyor ? durdur() : calistir()));
    kap.querySelector(".ars-reset").addEventListener("click", () => calistir());
    const kayit = { durdur: () => durdur() };
    aktifler.push(kayit);
    return kayit;
  }

  // Arduino kod pencerelerine simülasyon düğmesi ekler
  function bagla(kok, dil) {
    if (document.documentElement.classList.contains("yazdir")) return;
    const T = YAZI[dil === "en" ? "en" : "tr"];
    kok.querySelectorAll(".kodpencere.arduino").forEach((p) => {
      if (p.dataset.simBagli) return; p.dataset.simBagli = "1";
      const kod = p.dataset.kod || "";
      if (!/\b(digitalWrite|analogWrite|digitalRead|analogRead|tone|Serial\.print|\.write\(|pulseIn|readTemperature|bluetooth)/.test(kod)) return;
      const btn = document.createElement("button"); btn.className = "kb-sim"; btn.type = "button"; btn.textContent = T.sim_ac;
      p.querySelector(".kodbtn").prepend(btn);
      const alan = document.createElement("div"); alan.className = "ardsim"; alan.hidden = true; p.appendChild(alan);
      let sim = null;
      btn.addEventListener("click", () => {
        if (alan.hidden) {
          alan.hidden = false; btn.textContent = "✕ " + T.sim_kapat; btn.classList.add("acik");
          if (!sim) sim = simulator(alan, kod, dil);
        } else { alan.hidden = true; btn.textContent = T.sim_ac; btn.classList.remove("acik"); sim && sim.durdur(); }
      });
    });
  }
  return { kesif, bagla, hepsiniDurdur, cevir };
})();
