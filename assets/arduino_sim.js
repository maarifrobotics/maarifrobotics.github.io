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
      kodSec: "Çalıştırılacak kod:", sim: "Simülasyon", sim_ac: "▶ Simülasyonda çalıştır", sim_kapat: "Simülasyonu kapat", basla: "▶ Başlat", durdur: "■ Durdur", sifirla: "↺ Reset",
      ses: "Ses", calisiyor: "Kod çalışıyor", durdu: "Durduruldu", hazir: "Başlat'a basın. Sensör değerlerini kaydırıcılarla değiştirebilirsiniz.",
      hata: "Bu kod simülasyonda çalıştırılamadı: ", seri: "Seri Port Ekranı", baud: "baud", temizle: "Temizle",
      led: "LED", buzzer: "Buzzer", buton: "Buton", basili: "👆 Basılı tut", pot: "Potansiyometre", ldr: "Işık sensörü (LDR)", analog: "Analog giriş",
      karanlik: "🌙 karanlık", aydinlik: "☀️ aydınlık", mesafe: "Ultrasonik mesafe sensörü (HC-SR04)", cm: "cm", dht: "Sıcaklık-nem sensörü (DHT11)",
      sicaklik: "Sıcaklık", nem: "Nem", servo: "Servo motor", aci: "açı", pin: "pin", tel: "Telefon (Bluetooth)", gonder: "Gönder",
      gelen: "Arduino'dan gelen", seriYer: "Arduino'ya gönderilecek harf veya komut (ör. S90)", bekliyor: "henüz veri yok", sessiz: "sessiz", ldrL: "L ledi (pin 13)",
      parcaNot: "Bu kod bir parçadır; önceki koddaki tanımlarla birlikte çalışır.", ipucu_sim: "Kodu değiştirmek için indirip Arduino IDE'de açın. Simülasyon, kodu gerçek bir kart olmadan denemenizi sağlar.",
      parcaYok: "Kod çalışınca kullandığı parçalar burada görünür.",
      toprak: "Toprak nemi sensörü", yagmur: "Yağmur sensörü", gaz: "Gaz-duman sensörü (MQ-2)", kumanda: "IR kumanda", kumanda_not: "Bir tuşa basın.", gonderilen: "Gönderilen tuş kodu", rfid: "RFID okuyucu (RC522)", kart: "Kart", yabanci: "Kayıtsız kart",
      kart_not: "Okutmak için bir karta tıklayın.", okutulan: "Okutulan kart", step: "Step motor (28BYJ-48)", motorA: "Sol / A motoru", motorB: "Sağ / B motoru",
      ileri: "ileri", geri: "geri", hiz: "hız", duruyor: "duruyor", pir: "PIR hareket sensörü", cizgi: "Çizgi sensörü", dsensor: "Dijital sensör", hareket: "Hareket var", siyah: "Siyah çizgi üstünde",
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
      kodSec: "Code to run:", sim: "Simulation", sim_ac: "▶ Run in the simulator", sim_kapat: "Close the simulator", basla: "▶ Start", durdur: "■ Stop", sifirla: "↺ Reset",
      ses: "Sound", calisiyor: "Code running", durdu: "Stopped", hazir: "Press Start. You can change the sensor values with the sliders.",
      hata: "This code could not be run in the simulator: ", seri: "Serial Monitor", baud: "baud", temizle: "Clear",
      led: "LED", buzzer: "Buzzer", buton: "Button", basili: "👆 Press and hold", pot: "Potentiometer", ldr: "Light sensor (LDR)", analog: "Analog input",
      karanlik: "🌙 dark", aydinlik: "☀️ bright", mesafe: "Ultrasonic distance sensor (HC-SR04)", cm: "cm", dht: "Temperature-humidity sensor (DHT11)",
      sicaklik: "Temperature", nem: "Humidity", servo: "Servo motor", aci: "angle", pin: "pin", tel: "Phone (Bluetooth)", gonder: "Send",
      gelen: "Received from Arduino", seriYer: "Letter or command to send to the Arduino (e.g. S90)", bekliyor: "no data yet", sessiz: "silent", ldrL: "L LED (pin 13)",
      parcaNot: "This code is a fragment; it works together with the definitions in the earlier code.", ipucu_sim: "To change the code, download it and open it in the Arduino IDE. The simulator lets you try the code without a real board.",
      parcaYok: "The parts the code uses appear here when it runs.",
      toprak: "Soil moisture sensor", yagmur: "Rain sensor", gaz: "Gas-smoke sensor (MQ-2)", kumanda: "IR remote", kumanda_not: "Press a key.", gonderilen: "Key code sent", rfid: "RFID reader (RC522)", kart: "Card", yabanci: "Unregistered card",
      kart_not: "Click a card to scan it.", okutulan: "Scanned card", step: "Stepper motor (28BYJ-48)", motorA: "Left / A motor", motorB: "Right / B motor",
      ileri: "forward", geri: "backward", hiz: "speed", duruyor: "stopped", pir: "PIR motion sensor", cizgi: "Line sensor", dsensor: "Digital sensor", hareket: "Motion detected", siyah: "Over the black line",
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
    const enumlar = [];
    s = s.replace(/\benum\s+(\w+)\s*\{([^}]*)\}\s*;/g, (_, ad, ic) => { enumlar.push(ad); let n = -1; return "const " + ic.split(",").map((x) => x.trim()).filter(Boolean).map((x) => { const [k, v] = x.split("=").map((y) => y.trim()); n = v !== undefined ? +v : n + 1; return `${k} = ${n}`; }).join(", ") + ";"; });
    enumlar.forEach((ad) => { s = s.replace(new RegExp(String.raw`\b${ad}\s+(\w+)\s*(=|;)`, "g"), (_, v, i) => (i === ";" ? `let ${v} = 0;` : `let ${v} =`)); });
    s = s.replace(/^\s*LiquidCrystal(?:_I2C)?\s+(\w+)\s*\(([^)]*)\)\s*;/gm, (_, a, b) => `let ${a} = new __LCD(${b});`);
    s = s.replace(/^\s*MFRC522\s+(\w+)\s*\(([^)]*)\)\s*;/gm, (_, a, b) => `let ${a} = new __RFID(${b});`);
    s = s.replace(/^\s*Stepper\s+(\w+)\s*\(([^)]*)\)\s*;/gm, (_, a, b) => `let ${a} = new __Stepper(${b});`);
    s = s.replace(new RegExp(String.raw`for\s*\(\s*${TIP}\s+(\w+)\s*:\s*(\w+)\s*\)`, "g"), "for (let $1 of $2)");
    s = s.replace(/\b(\w+)\.(toUpperCase|toLowerCase|trim)\(\)\s*;/g, "$1 = $1.$2();");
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
    for (const m of hamKod.matchAll(/\b(\w+)\s*=\s*(\d+|A\d)\s*[;,]/g)) { const no = pinNo(m[2]); if (no !== null && no <= 19) (pinAdlari[no] ||= []).push(m[1]); }
    for (const m of hamKod.matchAll(/\b(\w+)\s*\[\s*\]\s*=\s*\{([^}]*)\}/g)) m[2].split(",").forEach((x, i) => { const no = pinNo(x.trim()); if (no !== null) (pinAdlari[no] ||= []).push(`${m[1]}[${i}]`); });
    // Tamsayı atamaları
    const ustVirgul = (x) => { let d = 0; for (const c of x) { if ("([{".includes(c)) d++; else if (")]}".includes(c)) d--; else if (c === "," && d === 0) return true; } return false; };
    s = s.replace(/\b(let\s+)?(\w+)\s*=(?!=)\s*([^;{}]+);/g, (tum, l, ad, ifade) => (tamsayilar.has(ad) && !ustVirgul(ifade) ? `${l || ""}${ad} = __i(${ifade});` : tum));
    s = s.replace(/\((?:unsigned\s+)?(?:int|long|byte)\)\s*(?=\()/g, "__i").replace(/\((?:unsigned\s+)?(?:int|long|byte)\)\s*([\w.]+(?:\[[^\]]*\])?(?:\([^()]*\))?)/g, "__i($1)").replace(/\((float|double)\)\s*/g, "");
    // Ultrasonik tetik pinleri LED sayılmasın
    const tetik = new Set([...hamKod.matchAll(/digitalWrite\(\s*(\w+)\s*,\s*(?:HIGH|LOW)\s*\)\s*;\s*(?:\/\/[^\n]*)?\s*delayMicroseconds/g)].map((m) => m[1]));
    tetik.forEach((ad) => { s = s.replace(new RegExp(String.raw`digitalWrite\(\s*${ad}\b`, "g"), `__tetik(${ad}`); });
    // Ondalık sayılar Serial'e 2 basamakla yazılır
    s = s.replace(/\.(print|println)\(\s*(\w+)\s*\)/g, (tum, f, ad) => (ondaliklar.has(ad) ? `.${f}(__f(${ad}))` : tum));
    // Bekleyen çağrılar
    s = s.replace(/\bdelay\s*\(/g, "await delay(").replace(/\bdelayMicroseconds\s*\(/g, "await delayMicroseconds(");
    s = s.replace(/\b(\w+)\.(print|println|write|parseInt|step)\s*\(/g, (tum, nesne, f) => `await ${nesne}.${f}(`);
    s = s.replace(/\bpulseIn\s*\(/g, "await pulseIn(");
    fonksiyonlar.forEach((ad) => { s = s.replace(new RegExp(String.raw`(^|[^\w.])(?<!function\s)${ad}\s*\(`, "gm"), `$1await ${ad}(`); });
    s = s.replace(/\bisnan\s*\(/g, "isNaN(");
    // boş bekleme döngüleri tarayıcıyı kilitlemesin
    s = s.replace(/\b(while\s*\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))\s*\{/g, "$1 { await __nefes();");
    s = s.replace(/\b(while\s*\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))\s*;/g, "$1 { await __nefes(); }");
    return { js: s, pinAdlari, kullanim: hamKod };
  }
  function pinNo(t) {
    if (/^\d+$/.test(t)) return +t;
    const m = /^A(\d)$/.exec(t); if (m) return 14 + +m[1];
    if (t === "LED_BUILTIN") return 13;
    return null;
  }

  // ---------- Breadboard sahnesi (montaj tablosundan) ----------
  const BB = { x0: 120, p: 29, sat: { a: 170, b: 199, c: 228, d: 257, e: 286, f: 344, g: 373, h: 402, i: 431, j: 460 }, rayY: { "+": 520, "-": 549 }, ustRay: { "-": 80, "+": 109 } };
  const bx = (s) => BB.x0 + (s - 1) * BB.p;
  const by = (r) => BB.sat[r];
  const ARD = { x: 170, y: 690, s: 0.986 };
  const USTAD = { GND: 3, 13: 4, 12: 5, 11: 6, 10: 7, 9: 8, 8: 9, 7: 10, 6: 11, 5: 12, 4: 13, 3: 14, 2: 15, 1: 16, 0: 17 };
  const ALTAD = { IOREF: 1, RESET: 2, "3.3V": 3, "5V": 4, Vin: 7, A0: 8, A1: 9, A2: 10, A3: 11, A4: 12, A5: 13 };
  function ardNokta(ad) {
    if (ad in USTAD) return { x: ARD.x + (ustX(USTAD[ad]) + 0) * ARD.s, y: ARD.y + 52 * ARD.s, ust: true };
    if (ad in ALTAD) return { x: ARD.x + altX(ALTAD[ad]) * ARD.s, y: ARD.y + 486 * ARD.s, ust: false };
    return { x: ARD.x, y: ARD.y, ust: true };
  }
  const BANT = { "220 Ω": ["#d32f2f", "#d32f2f", "#7b4a26"], "10 kΩ": ["#7b4a26", "#111", "#f07c1e"], "1 kΩ": ["#7b4a26", "#111", "#d32f2f"], "2 kΩ": ["#d32f2f", "#111", "#d32f2f"] };
  const SERVO = { x: 1060, y: 300 };
  function bbIpucu(spec, T) {
    const v = new Set((spec.ogeler || []).map((o) => o.tur)), en = T === YAZI.en, p = [];
    if (v.has("buton")) p.push(en ? "press and hold the buttons on the breadboard" : "breadboard üzerindeki butonlara basılı tutabilir");
    if (v.has("pot")) p.push(en ? "drag the potentiometer left and right to turn it" : "potansiyometreyi sağa sola sürükleyerek çevirebilir");
    if (v.has("ldr")) p.push(en ? "click the LDR to cover it with your hand" : "LDR'ye tıklayarak üstünü elinizle kapatabilir");
    const mt = new Set((spec.ogeler || []).filter((o) => o.tur === "modul").map((o) => o.tip));
    if (mt.has("pir")) p.push(en ? "click the PIR sensor to simulate motion" : "PIR sensörüne tıklayarak hareket oluşturabilir");
    if (mt.has("mq2") || mt.has("yagmur") || mt.has("toprak")) p.push(en ? "click the gas, rain or soil sensor to change its reading" : "gaz, yağmur veya toprak sensörüne tıklayarak ölçümü değiştirebilir");
    if (mt.has("rc522")) p.push(en ? "click the RFID reader to scan a card" : "RFID okuyucuya tıklayarak kart okutabilir");
    if (v.has("cizgi")) p.push(en ? "click a line sensor to put it over the black line" : "çizgi sensörüne tıklayarak siyah bandın üzerine getirebilir");
    if (v.has("hcsr04") || v.has("dht11")) p.push(en ? "change the sensor values with the sliders" : "sensör değerlerini kaydırıcılarla değiştirebilirsiniz");
    const bas = en ? "👆 The circuit is the one in the assembly table. Press Start; " : "👆 Devre, montaj tablosundaki devredir. Başlat'a basın; ";
    return bas + (p.length ? p.join(", ") + (en ? "." : (p[p.length - 1].endsWith("siniz") ? "." : "siniz.")) : (en ? "the parts on the breadboard work according to the code." : "breadboard üzerindeki parçalar koda göre çalışır."));
  }
  const MODH = { lcd: 150, rc522: 200, pir: 140, mq2: 140, yagmur: 150, toprak: 160, l298n: 330, uln: 250 };
  function modulSVG(m, X, Y, T, O) {
    const en = T === YAZI.en, Wm = 285, h = Math.max(MODH[m.tip], 46 + m._pinler.length * 22 + 10);
    const lbl = (x, y, t, c = "#fff", fs = 13) => `<text x="${x}" y="${y}" font-size="${fs}" font-weight="800" fill="${c}">${t}</text>`;
    const pinler = (c) => m._pinler.map((pn, i) => `<rect x="${X - 6}" y="${Y + 40 + i * 22}" width="14" height="12" rx="2" fill="#c9a227"/>${lbl(X + 14, Y + 51 + i * 22, pn, c, 12)}`).join("");
    const kutu = (renk, kenar, baslik, tc = "#fff") => `<rect x="${X}" y="${Y}" width="${Wm}" height="${h}" rx="10" fill="${renk}" stroke="${kenar}" stroke-width="3"/>${lbl(X + 12, Y + 24, baslik, tc, 15)}`;
    const ic = X + 92; // çizim alanının solu
    let g = "";
    if (m.tip === "lcd") {
      g = kutu("#1f6f3a", "#145128", "LCD 16x2 · I2C") + pinler("#fff") +
        `<rect x="${ic - 8}" y="${Y + 38}" width="${Wm - 92}" height="${h - 52}" rx="6" fill="#0d2a14"/><rect class="bb-lcd-ekran" x="${ic}" y="${Y + 48}" width="${Wm - 108}" height="${h - 72}" rx="3" fill="#7fc241"/>
         <text class="bb-lcd-s0" x="${ic + 6}" y="${Y + 82}" font-family="monospace" font-size="15.5" font-weight="700" fill="#10300f" xml:space="preserve"></text><text class="bb-lcd-s1" x="${ic + 6}" y="${Y + 110}" font-family="monospace" font-size="15.5" font-weight="700" fill="#10300f" xml:space="preserve"></text>`;
    } else if (m.tip === "rc522") {
      g = `<g class="bb-rc522" tabindex="0" role="button">` + kutu("#1d4fa8", "#123a80", "RC522 RFID") + pinler("#fff") +
        `<rect x="${ic + 10}" y="${Y + 44}" width="160" height="${h - 64}" rx="10" fill="none" stroke="#c9a227" stroke-width="5"/><rect x="${ic + 26}" y="${Y + 60}" width="128" height="${h - 96}" rx="8" fill="none" stroke="#c9a227" stroke-width="4"/>
         <g class="bb-kart"><rect x="${ic + 58}" y="${Y + 70}" width="66" height="44" rx="6" fill="#fff" stroke="#888" stroke-width="2"/><rect x="${ic + 66}" y="${Y + 80}" width="16" height="12" rx="2" fill="#c9a227"/>${lbl(ic + 66, Y + 108, "🪪", "#222", 12)}</g>
         ${lbl(ic + 30, Y + h - 12, en ? "click: scan card" : "tıkla: kart okut", "#dbe7ff", 12)}</g>`;
    } else if (m.tip === "pir") {
      g = `<g class="bb-pir" data-bbpin="${m.pin}" tabindex="0" role="button">` + kutu("#2e7d32", "#1b5e20", "PIR") + pinler("#fff") +
        `<circle class="bb-pir-isik" cx="${ic + 95}" cy="${Y + 82}" r="58" fill="#ffd60a" opacity="0"/><path d="M${ic + 45} ${Y + 110} A50 50 0 0 1 ${ic + 145} ${Y + 110} Z" fill="#f4f4f2" stroke="#bbb" stroke-width="2"/>
         ${[0, 1, 2].map((i) => `<path d="M${ic + 62 + i * 22} ${Y + 72} l10 10 l-10 10" stroke="#ccc" stroke-width="2" fill="none"/>`).join("")}
         <text class="bb-pir-yaz" x="${ic + 95}" y="${Y + 132}" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">${en ? "click: motion" : "tıkla: hareket"}</text></g>`;
    } else if (m.tip === "mq2" || m.tip === "yagmur" || m.tip === "toprak") {
      const ad = { mq2: en ? "MQ-2 gas sensor" : "MQ-2 gaz sensörü", yagmur: en ? "Rain sensor" : "Yağmur sensörü", toprak: en ? "Soil moisture" : "Toprak nemi" }[m.tip];
      let res = "";
      if (m.tip === "mq2") res = `<circle cx="${ic + 95}" cy="${Y + 78}" r="40" fill="#b9bec4" stroke="#80868c" stroke-width="3"/>${[...Array(5)].map((_, i) => `<line x1="${ic + 63}" x2="${ic + 127}" y1="${Y + 58 + i * 10}" y2="${Y + 58 + i * 10}" stroke="#80868c" stroke-width="2"/>`).join("")}<g class="bb-duman" opacity="0">${[0, 1, 2].map((i) => `<circle cx="${ic + 70 + i * 26}" cy="${Y + 40 - i * 4}" r="${14 - i * 2}" fill="#9aa0a6"/>`).join("")}</g>`;
      else if (m.tip === "yagmur") res = `<rect x="${ic + 30}" y="${Y + 40}" width="130" height="80" rx="6" fill="#2a6f3b"/>${[...Array(6)].map((_, i) => `<line x1="${ic + 40}" x2="${ic + 150}" y1="${Y + 50 + i * 12}" y2="${Y + 50 + i * 12}" stroke="#d9c07a" stroke-width="4"/>`).join("")}<g class="bb-damla" opacity="0">${[0, 1, 2, 3].map((i) => `<path d="M${ic + 50 + i * 30} ${Y + 60 + (i % 2) * 22} q-7 12 0 16 q7 -4 0 -16" fill="#2f9bff"/>`).join("")}</g>`;
      else res = `<rect class="bb-toprak-zemin" x="${ic + 20}" y="${Y + 92}" width="150" height="${h - 110}" rx="6" fill="#c8a27a"/><path d="M${ic + 70} ${Y + 40} h50 v20 h-8 v${h - 76} h-8 v${-(h - 76)} h-18 v${h - 76} h-8 v${-(h - 76)} h-8 z" fill="#d9c07a" stroke="#a88b3a"/>`;
      g = `<g class="bb-${m.tip}" data-bbpin="${m.pin}" tabindex="0" role="button">` + kutu("#20456e", "#163250", ad) + pinler("#fff") + res + `<g class="bb-an-et">${`<rect x="${X + 12}" y="${Y + h - 30}" width="74" height="20" rx="4" fill="#fff"/><text x="${X + 49}" y="${Y + h - 15}" font-size="12" font-weight="800" text-anchor="middle" fill="#222">512</text>`}</g></g>`;
    } else if (m.tip === "l298n") {
      const iki = O.some((o) => o.tur === "modul" && o.tip === "motorB");
      const teker = (x, y, k, ad) => `<g class="bb-teker" data-m="${k}"><circle cx="${x}" cy="${y}" r="34" fill="#222"/><circle cx="${x}" cy="${y}" r="20" fill="#f2b705"/><g class="bb-jant" style="transform-origin:${x}px ${y}px">${[0, 60, 120].map((a) => `<rect x="${x - 3}" y="${y - 19}" width="6" height="38" fill="#7a5c00" transform="rotate(${a} ${x} ${y})"/>`).join("")}</g></g>${lbl(x - 34, y + 50, ad, "#333", 12)}`;
      g = kutu("#c62828", "#8e1b1b", "L298N") + pinler("#fff") +
        `<rect x="${ic + 30}" y="${Y + 40}" width="110" height="70" rx="4" fill="#222"/>${[...Array(8)].map((_, i) => `<rect x="${ic + 36 + i * 13}" y="${Y + 44}" width="8" height="62" fill="#444"/>`).join("")}
         ${teker(ic + 45, Y + 168, "A", iki ? (en ? "left motor" : "sol motor") : "DC motor")}${iki ? teker(ic + 135, Y + 168, "B", en ? "right motor" : "sağ motor") : ""}
         <rect x="${ic + 20}" y="${Y + h - 80}" width="140" height="44" rx="6" fill="#333"/><rect x="${ic + 160}" y="${Y + h - 68}" width="8" height="20" fill="#333"/>${lbl(ic + 32, Y + h - 52, en ? "battery 7–9 V" : "pil 7–9 V", "#f2b705", 13)}`;
    } else if (m.tip === "uln") {
      g = kutu("#2e7d32", "#1b5e20", "ULN2003") + pinler("#fff") +
        `${[1, 2, 3, 4].map((i) => `<circle class="bb-uln-led" data-i="${i}" cx="${ic + 10 + i * 26}" cy="${Y + 52}" r="8" fill="#5a1d1d" stroke="#300" stroke-width="2"/>`).join("")}
         <circle cx="${ic + 95}" cy="${Y + 160}" r="62" fill="#c0c5cb" stroke="#8d939a" stroke-width="4"/><circle cx="${ic + 95}" cy="${Y + 160}" r="44" fill="#e9eef3"/>
         <g class="bb-step-kol" style="transform-origin:${ic + 95}px ${Y + 160}px"><rect x="${ic + 91}" y="${Y + 114}" width="8" height="48" rx="4" fill="#f07c1e"/></g><circle cx="${ic + 95}" cy="${Y + 160}" r="8" fill="#555"/>${lbl(ic + 60, Y + h - 10, "28BYJ-48", "#fff", 12)}`;
    }
    return `<g class="bb-mod">${g}</g>`;
  }
  function sahneSVG(spec, T) {
    const O = spec.ogeler || [];
    const servoVar = O.some((o) => o.tur === "servo");
    // breadboard dışı modüller sağdaki sütuna dizilir
    const MODS = O.filter((o) => o.tur === "modul" && MODH[o.tip]);
    const modVar = MODS.length > 0;
    const MX = 1085, modPin = {};
    let servoYer = SERVO;
    if (modVar) {
      let y = 40;
      for (const m of MODS) {
        m._y = y;
        const kab = new Set(O.filter((k) => k.tur === "kablo").flatMap((k) => [k.a, k.b]).filter((u) => u.mod === m.tip).map((u) => u.p));
        m._pinler = m.pinler.filter((pn) => kab.has(pn));
        m._pinler.forEach((pn, i) => { modPin[m.tip + ":" + pn] = { x: MX, y: y + 46 + i * 22 }; });
        y += Math.max(MODH[m.tip], 46 + m._pinler.length * 22 + 10) + 18;
      }
      if (servoVar) servoYer = { x: MX + 60, y: y + 90 };
    }
    const W = modVar ? 1390 : servoVar ? 1180 : 1040, H = modVar ? 1320 : 1250;
    let alt = "", ust = "", kablolar = "", modG = "";
    // breadboard
    let bb = `<rect x="80" y="50" width="925" height="530" rx="12" fill="#f3f3f1" stroke="#cfd3d6" stroke-width="3"/>
      <rect x="88" y="305" width="909" height="20" fill="#dcdedc"/>`;
    for (const [k, y] of [["-", 62], ["+", 128], ["+", 502], ["-", 568]]) bb += `<line x1="115" x2="970" y1="${y}" y2="${y}" stroke="${k === "+" ? "#d32f2f" : "#2f6fdb"}" stroke-width="3"/><text x="98" y="${y + 6}" font-size="18" font-weight="900" fill="${k === "+" ? "#d32f2f" : "#2f6fdb"}" text-anchor="middle">${k === "-" ? "−" : "+"}</text><text x="988" y="${y + 6}" font-size="18" font-weight="900" fill="${k === "+" ? "#d32f2f" : "#2f6fdb"}" text-anchor="middle">${k === "-" ? "−" : "+"}</text>`;
    let delikler = "";
    for (let s = 1; s <= 30; s++) {
      const x = bx(s);
      for (const y of [...Object.values(BB.sat), 80, 109, 520, 549]) delikler += `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2"/>`;
      if (s === 1 || s % 5 === 0) for (const y of [150, 492]) bb += `<text x="${x}" y="${y}" font-size="14" fill="#777" text-anchor="middle">${s}</text>`;
    }
    for (const [r, y] of Object.entries(BB.sat)) bb += `<text x="97" y="${y + 5}" font-size="15" fill="#888" text-anchor="middle">${r}</text><text x="989" y="${y + 5}" font-size="15" fill="#888" text-anchor="middle">${r}</text>`;
    bb += `<g fill="#3a3a3a">${delikler}</g>`;
    // Arduino
    const ard = `<svg x="${ARD.x}" y="${ARD.y}" width="${710 * ARD.s}" height="${540 * ARD.s}" viewBox="0 0 710 540">${kartSVG(T, false).replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "")}</svg>`;
    const uc = (u) => (u.d ? { x: bx(u.d[1]), y: by(u.d[0]) } : u.ray ? { x: bx(u.sut), y: BB.rayY[u.ray] } : u.ard ? ardNokta(u.ard) : u.servo ? { x: servoYer.x - 40, y: servoYer.y + { turuncu: 0, "kırmızı": 10, kahverengi: 20 }[u.servo] } : u.mod ? modPin[u.mod + ":" + u.p] || { x: MX, y: 40 } : { x: 0, y: 0 });
    let solKac = 0, modK = 0, modU = 0, modA = 0, modR = 0;
    const kablo = (a, b, renk) => {
      if (b.mod) [a, b] = [b, a];
      if (!a.mod && b.ard) [a, b] = [b, a];
      const p = uc(a), q = uc(b);
      let d;
      if (a.mod) { // modül sütunundan: sağdaki koridordan inip hedefe
        const lx = MX - 12 - 5 * (modK++ % 12);
        if (b.ard && q.ust) { const ly = 598 + 6 * (modU++ % 14); d = `M${p.x} ${p.y} H${lx} V${ly} H${q.x} V${q.y}`; }
        else if (b.ard) { const ly = 1236 + 6 * (modA++ % 12); d = `M${p.x} ${p.y} H${lx} V${ly} H${q.x} V${q.y}`; }
        else { const ly = 584 + 5 * (modR++ % 3); d = `M${p.x} ${p.y} H${lx} V${ly} H${q.x} V${q.y}`; }
      } else if (a.ard && !p.ust) { // alt header: kartın solundan dolaş
        const kx = ARD.x - 30 - 16 * solKac++, ay = p.y + 34 + 10 * solKac;
        d = `M${p.x} ${p.y} V${ay} H${kx} V${q.y + 26} H${q.x - 0} V${q.y}`;
        if (q.y > 500) d = `M${p.x} ${p.y} V${ay} H${kx} V${q.y} H${q.x}`;
      } else if (a.servo) d = `M${p.x} ${p.y} C${p.x - 120} ${p.y} ${q.x} ${q.y - 140} ${q.x} ${q.y}`;
      else if (a.ard) d = `M${p.x} ${p.y} C${p.x} ${p.y - 170} ${q.x} ${q.y + 170} ${q.x} ${q.y}`;
      else { // breadboard içi: kısa düz atlama kablosu
        d = `M${p.x} ${p.y} L${q.x} ${q.y}`;
      }
      return `<path d="${d}" fill="none" stroke="#0005" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${renk}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="${p.x - 6}" y="${p.y - 6}" width="12" height="12" rx="2" fill="#555"/><rect x="${q.x - 6}" y="${q.y - 6}" width="12" height="12" rx="2" fill="#555"/>`;
    };
    const ayak = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#9aa0a6" stroke-width="4" stroke-linecap="round"/>`;
    const etiket = (x, y, t) => `<g><rect x="${x - t.length * 4.6 - 8}" y="${y - 15}" width="${t.length * 9.2 + 16}" height="22" rx="5" fill="#fff" stroke="#888"/><text x="${x}" y="${y + 1}" font-size="15" font-weight="800" text-anchor="middle" fill="#222">${t}</text></g>`;
    for (const o of O) {
      if (o.tur === "kablo") { if (o.a.ard || o.b.ard || o.a.servo || o.a.mod || o.b.mod) kablolar += kablo(o.a, o.b, o.renk); else alt += kablo(o.a, o.b, o.renk); }
      else if (o.tur === "modul") { if (MODH[o.tip]) modG += modulSVG(o, MX, o._y, T, O); }
      else if (o.tur === "direnc") {
        const a = uc({ d: o.a }), b = o.b.ray ? uc(o.b) : uc({ d: o.b });
        const yatay = Math.abs(a.y - b.y) < 2;
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, bnt = BANT[o.deger] || BANT["220 Ω"];
        const govde = yatay
          ? `<rect x="${mx - 27}" y="${my - 10}" width="54" height="20" rx="9" fill="#e6c48a" stroke="#b8935a"/>${bnt.map((r, i) => `<rect x="${mx - 17 + i * 9}" y="${my - 10}" width="5" height="20" fill="${r}"/>`).join("")}<rect x="${mx + 15}" y="${my - 10}" width="5" height="20" fill="#c9a227"/>`
          : `<rect x="${mx - 10}" y="${my - 27}" width="20" height="54" rx="9" fill="#e6c48a" stroke="#b8935a"/>${bnt.map((r, i) => `<rect x="${mx - 10}" y="${my - 17 + i * 9}" width="20" height="5" fill="${r}"/>`).join("")}`;
        alt += ayak(a.x, a.y, b.x, b.y) + govde + (yatay ? etiket(mx, my - 22, o.deger) : etiket(mx + 44, my + 4, o.deger));
      } else if (o.tur === "led") {
        const a = uc({ d: o.arti }), b = uc({ d: o.eksi }), mx = (a.x + b.x) / 2, hy = a.y - 34;
        ust += `<g class="bb-led" data-bbpin="${o.pin}" data-renk="${o.renk}">${ayak(a.x, a.y, mx - 6, hy + 10)}${ayak(b.x, b.y, mx + 6, hy + 10)}
          <circle class="bb-isik" cx="${mx}" cy="${hy}" r="30" fill="${o.renk}" opacity="0"/>
          <path class="bb-kafa" d="M${mx - 17} ${hy + 12} V${hy - 2} A17 17 0 0 1 ${mx + 17} ${hy - 2} V${hy + 12} Z" fill="${o.renk}" stroke="#0004" stroke-width="2" opacity=".55"/>
          <text x="${mx - 24}" y="${hy + 10}" font-size="18" font-weight="900" fill="#d32f2f">+</text></g>`;
      } else if (o.tur === "buzzer") {
        const a = uc({ d: o.arti }), b = uc({ d: o.eksi }), mx = (a.x + b.x) / 2;
        ust += `<g class="bb-buz" data-bbpin="${o.pin}"><g class="bb-titre" style="transform-origin:${mx}px ${a.y}px"><circle cx="${mx}" cy="${a.y}" r="42" fill="#1d1d1f"/><circle cx="${mx}" cy="${a.y}" r="30" fill="#2a2a2d"/><circle cx="${mx}" cy="${a.y}" r="6" fill="#555"/></g>
          <path class="bb-dalga" d="M${mx + 50} ${a.y - 24} q14 24 0 48 M${mx + 62} ${a.y - 34} q20 34 0 68" stroke="#f07c1e" stroke-width="4" fill="none" opacity="0"/>
          ${etiket(mx, a.y + 62, "buzzer")}</g>`;
      } else if (o.tur === "buton") {
        const xs = o.bacak.map((d) => bx(d[1])), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = 315;
        const renk = o.ad.endsWith("3") ? "#a855f7" : "#2f6fdb";
        ust += `<g class="bb-buton" data-bbpin="${o.pin}" tabindex="0" role="button">${o.bacak.map((d) => `<rect x="${bx(d[1]) - 4}" y="${by(d[0]) - 4}" width="8" height="8" fill="#888"/>`).join("")}
          <rect x="${mx - 30}" y="${my - 30}" width="60" height="60" rx="6" fill="#222"/><circle class="bb-tus" cx="${mx}" cy="${my}" r="19" fill="${renk}" stroke="#0006" stroke-width="3"/>
          ${etiket(mx, my - 44, o.ad.replace("pin", T === YAZI.en ? "pin" : "pin").replace(/^/, T === YAZI.en ? "button – " : "buton – "))}</g>`;
      } else if (o.tur === "pot") {
        const xs = o.bacak.map((d) => bx(d[1])), mx = xs[1], y = by(o.bacak[0][0]);
        ust += `<g class="bb-pot" data-bbpin="${o.pin}">${o.bacak.map((d) => ayak(bx(d[1]), y, bx(d[1]), y - 34)).join("")}
          <rect x="${mx - 38}" y="${y - 108}" width="76" height="76" rx="8" fill="#2f6fdb" stroke="#1d4fa8" stroke-width="3"/>
          <g class="bb-dugme" style="transform-origin:${mx}px ${y - 70}px"><circle cx="${mx}" cy="${y - 70}" r="26" fill="#e8eef6" stroke="#9fb0c4" stroke-width="3"/><rect x="${mx - 3}" y="${y - 94}" width="6" height="22" rx="3" fill="#2f6fdb"/></g>
          ${etiket(mx, y - 122, T === YAZI.en ? "potentiometer" : "potansiyometre")}</g>`;
      } else if (o.tur === "ldr") {
        const a = uc({ d: o.bacak[0] }), b = uc({ d: o.bacak[1] }), mx = (a.x + b.x) / 2, hy = a.y - 40;
        ust += `<g class="bb-ldr" data-bbpin="${o.pin}" tabindex="0" role="button">${ayak(a.x, a.y, mx - 7, hy + 12)}${ayak(b.x, b.y, mx + 7, hy + 12)}
          <circle cx="${mx}" cy="${hy}" r="18" fill="#f3d9a4" stroke="#b8935a" stroke-width="2"/><path d="M${mx - 11} ${hy - 6} h6 v6 h6 v6 h6 M${mx - 11} ${hy + 6} h4" stroke="#b33" stroke-width="2.5" fill="none"/>
          <circle class="bb-golge" cx="${mx}" cy="${hy}" r="20" fill="#0b1220" opacity="0"/>
          ${etiket(mx, hy - 30, "LDR")}</g>`;
      } else if (o.tur === "ir" || o.tur === "cizgi") {
        const b = Object.entries(o.bacak), xs = b.map(([, d]) => bx(d[1])), mx = (Math.min(...xs) + Math.max(...xs)) / 2, fy = by("f");
        const govde = o.tur === "ir"
          ? `<rect x="${mx - 30}" y="236" width="60" height="60" rx="8" fill="#1d1d1f"/><circle cx="${mx}" cy="256" r="17" fill="#2c2c30" stroke="#444" stroke-width="2"/><circle class="bb-ir-led" cx="${mx}" cy="256" r="7" fill="#7a1010"/>${etiket(mx, 222, "IR")}`
          : `<rect x="${mx - 44}" y="200" width="88" height="96" rx="8" fill="#1d5a9e" stroke="#123f70" stroke-width="3"/><circle cx="${mx - 16}" cy="232" r="10" fill="#e9eef3"/><circle cx="${mx + 16}" cy="232" r="10" fill="#2b2b2b"/><circle class="bb-cz-led" cx="${mx + 30}" cy="212" r="5" fill="#2a3a2a"/>
            <rect class="bb-zemin" x="${mx - 40}" y="250" width="80" height="18" rx="4" fill="#fff" stroke="#999"/>${etiket(mx, 186, (T === YAZI.en ? (o.ad === "sol" ? "left" : "right") + " line" : (o.ad === "sol" ? "sol" : "sağ") + " çizgi"))}`;
        ust += `<g class="bb-${o.tur}" data-bbpin="${o.pin}"${o.tur === "cizgi" ? ' tabindex="0" role="button"' : ""}>${govde}${b.map(([k, d]) => ayak(bx(d[1]), 296, bx(d[1]), fy) + `<text x="${bx(d[1]) + 5}" y="292" transform="rotate(-90 ${bx(d[1]) + 5} 292)" font-size="11" font-weight="800" fill="#fff">${k}</text>`).join("")}</g>`;
      } else if (o.tur === "hcsr04" || o.tur === "dht11" || o.tur === "hc05") {
        const b = Object.entries(o.bacak), xs = b.map(([, d]) => bx(d[1])), x1 = Math.min(...xs), x2 = Math.max(...xs), mx = (x1 + x2) / 2, fy = by("f");
        let govde = "";
        if (o.tur === "hcsr04") {
          govde = `<rect x="${mx - 92}" y="168" width="184" height="128" rx="8" fill="#1f5fbf" stroke="#174a95" stroke-width="3"/>
            ${[-50, 50].map((dx) => `<circle cx="${mx + dx}" cy="215" r="34" fill="#c9ccd0" stroke="#8d939a" stroke-width="3"/><circle cx="${mx + dx}" cy="215" r="22" fill="#5b6168"/>`).join("")}
            <text x="${mx}" y="187" font-size="15" font-weight="900" fill="#fff" text-anchor="middle">HC-SR04</text>
            <g class="bb-sonar" opacity="0">${[0, 1, 2].map((i) => `<path d="M${mx - 40 - i * 18} ${150 - i * 16} Q${mx} ${120 - i * 22} ${mx + 40 + i * 18} ${150 - i * 16}" stroke="#17b3c1" stroke-width="4" fill="none"/>`).join("")}</g>
            <g class="bb-mesafe-et">${etiket(mx + 150, 210, "100 cm")}</g>`;
        } else if (o.tur === "dht11") {
          govde = `<rect x="${mx - 50}" y="186" width="100" height="110" rx="8" fill="#38a3d9" stroke="#1f7fb0" stroke-width="3"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${mx - 34}" y="${200 + i * 16}" width="68" height="8" rx="3" fill="#1f7fb0"/>`).join("")}
            <text x="${mx}" y="180" font-size="15" font-weight="900" fill="#1f7fb0" text-anchor="middle">DHT11</text><g class="bb-dht-et">${etiket(mx + 120, 240, "24 °C · %45")}</g>`;
        } else {
          govde = `<rect x="${mx - 82}" y="70" width="164" height="226" rx="8" fill="#1d3f8f" stroke="#132c66" stroke-width="3"/><text x="${mx}" y="98" font-size="17" font-weight="900" fill="#fff" text-anchor="middle">HC-05</text>
            <rect x="${mx - 48}" y="112" width="96" height="64" rx="4" fill="#2e8b57"/><text x="${mx}" y="150" font-size="13" fill="#fff" text-anchor="middle">Bluetooth</text>
            <circle class="bb-btled" cx="${mx + 62}" cy="92" r="7" fill="#ff3b30"/>`;
        }
        ust += `<g class="bb-${o.tur}">${govde}${b.map(([k, d]) => ayak(bx(d[1]), 296, bx(d[1]), fy) + `<text x="${bx(d[1]) + 5}" y="${o.tur === "hc05" ? 288 : 290}" transform="rotate(-90 ${bx(d[1]) + 5} ${o.tur === "hc05" ? 288 : 290})" font-size="11" font-weight="800" fill="#fff">${k}</text>`).join("")}</g>`;
      } else if (o.tur === "servo") {
        ust += `<g class="bb-servo" data-bbpin="${o.pin}"><rect x="${servoYer.x - 40}" y="${servoYer.y - 30}" width="140" height="64" rx="8" fill="#2f6fdb" stroke="#1d4fa8" stroke-width="3"/>
          <text x="${servoYer.x + 10}" y="${servoYer.y + 8}" font-size="17" font-weight="900" fill="#fff" text-anchor="middle">SG90</text>
          <g class="bb-kol" style="transform-origin:${servoYer.x + 70}px ${servoYer.y}px"><rect x="${servoYer.x + 64}" y="${servoYer.y - 78}" width="12" height="80" rx="6" fill="#fff" stroke="#555" stroke-width="2"/></g>
          <circle cx="${servoYer.x + 70}" cy="${servoYer.y}" r="12" fill="#eee" stroke="#555" stroke-width="2"/>${etiket(servoYer.x + 30, servoYer.y + 56, T === YAZI.en ? "servo motor" : "servo motor")}</g>`;
      }
    }
    return `<svg viewBox="0 0 ${W} ${H}" class="bb-svg ak-svg" xmlns="${NS}">${bb}${alt}${ard}${modG}${kablolar}${ust}</svg>`;
  }

  // ---------- Sanal kart ve çalışma zamanı ----------
  const aktifler = [];
  let sesBaglam = null;
  let sayfaSahnesi = null;
  function hepsiniDurdur() { aktifler.splice(0).forEach((s) => s.durdur()); sayfaSahnesi = null; }

  // loop'u olup setup'ı olmayan parçalar: önceki kodun genel tanımları ve setup'ı eklenir
  function birlestir(kod, onceki) {
    if (!onceki || /void\s+setup\s*\(/.test(kod) || !/void\s+loop\s*\(/.test(kod)) return kod;
    const satirlar = onceki.split("\n"), fn = satirlar.findIndex((l) => /^\w[\w\s*]*\s+\w+\s*\([^)]*\)\s*\{/.test(l));
    const genel = (fn < 0 ? satirlar : satirlar.slice(0, fn)).filter((l) => {
      const m = /^\s*(?:#define\s+(\w+)|(?:[\w<>]+\s+)+(\w+)\s*[=;(\[])/.exec(l);
      const ad = m && (m[1] || m[2]);
      return !ad || !new RegExp(String.raw`(^|\n)\s*(#define\s+|[\w<>]+\s+)+${ad}\b`).test(kod);
    });
    const i = onceki.search(/void\s+setup\s*\(/);
    let setup = "";
    if (i >= 0) { let d = 0, j = onceki.indexOf("{", i); for (let k = j; k < onceki.length; k++) { if (onceki[k] === "{") d++; else if (onceki[k] === "}" && --d === 0) { setup = onceki.slice(i, k + 1); break; } } }
    return genel.join("\n") + "\n" + setup + "\n" + kod;
  }
  function simulator(kap, hamKod, dil, sahne, onceki) {
    const ozgun = hamKod; hamKod = birlestir(hamKod, onceki);
    const T = YAZI[dil === "en" ? "en" : "tr"];
    kap.innerHTML = `<div class="ars-ust"><button type="button" class="ars-btn ars-basla">${T.basla}</button><button type="button" class="ars-btn ars-reset">${T.sifirla}</button>
        <label class="ars-ses"><input type="checkbox" checked> 🔊 ${T.ses}</label><span class="ars-durum">${T.hazir}</span></div>
      <div class="ars-govde${sahne ? " ars-bb" : ""}"><div class="ars-kart">${sahne ? sahneSVG(sahne, T) : kartSVG(T, false)}</div><div class="ars-parcalar"><div class="ars-bos">${T.parcaYok}</div></div></div>
      ${sahne ? `<div class="ars-ipucu-bb">${bbIpucu(sahne, T)}</div>` : ""}
      <div class="ars-seri" hidden><div class="ars-seri-bas"><span>🖥️ ${T.seri}</span><span class="ars-baud">9600 ${T.baud}</span><button type="button" class="ars-temizle">${T.temizle}</button></div><pre></pre><div class="ars-seri-gir" hidden><div class="ars-hizli"></div><input type="text" placeholder="${T.seriYer}" spellcheck="false"><button type="button" class="ars-seri-gonder">${T.gonder}</button></div></div>`;
    const svg = kap.querySelector("svg"), parcalar = kap.querySelector(".ars-parcalar"), durum = kap.querySelector(".ars-durum");
    const seriKutu = kap.querySelector(".ars-seri"), seriPre = seriKutu.querySelector("pre"), sesKutu = kap.querySelector(".ars-ses input");
    seriKutu.querySelector(".ars-temizle").onclick = () => { seriPre.textContent = ""; };
    // Seri Port Ekranı'ndan Arduino'ya veri gönderme (Serial.read / parseInt kullanan kodlar için)
    const seriGir = seriKutu.querySelector(".ars-seri-gir"), seriInp = seriGir.querySelector("input");
    function seriGonder(t) {
      if (!t) return;
      st.seri.push(...t); seriPre.textContent += "» " + t + "\n"; seriPre.scrollTop = seriPre.scrollHeight;
      ledYak(svg, "ak-RX", 1); setTimeout(() => ledYak(svg, "ak-RX", 0), 80);
    }
    seriGir.querySelector(".ars-seri-gonder").onclick = () => { seriGonder(seriInp.value); seriInp.value = ""; };
    seriInp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); seriGonder(seriInp.value); seriInp.value = ""; } });
    function seriGirHazirla() {
      const k = (C && C.kullanim) || "";
      if (!/Serial\.(read|available|parseInt)\s*\(/.test(k)) return;
      if (!seriGir.hidden) return;
      seriGir.hidden = false;
      const harfler = [...new Set([...k.matchAll(/==\s*'(.)'/g)].map((m) => m[1]))];
      const sayili = /Serial\.parseInt/.test(k);
      const dugmeler = harfler.flatMap((h) => (sayili && new RegExp("'" + h + "'[^;]*\\n?[^;]*parseInt|read\\(\\)\\s*==\\s*'" + h + "'").test(k) ? [h + "30", h + "90", h + "150"] : [h]));
      seriGir.querySelector(".ars-hizli").innerHTML = dugmeler.map((d) => `<button type="button">${d}</button>`).join("");
      seriGir.querySelectorAll(".ars-hizli button").forEach((b) => (b.onclick = () => seriGonder(b.textContent)));
    }
    if (typeof KodBloklari !== "undefined") KodBloklari.bagla(kap.querySelector(".ars-kart"));
    let C;
    try { C = cevir(hamKod); } catch (e) { durum.textContent = T.hata + e.message; return; }
    const ad = (no) => (C.pinAdlari[no] || []).filter((x, i, a) => a.indexOf(x) === i).join(", ");
    const pinYazi = (no) => (no >= 14 ? "A" + (no - 14) : String(no));
    let calisiyor = false, nesil = 0, bas = 0;
    let st;
    const sifir = () => ({ mod: {}, cikis: {}, pwm: {}, ton: {}, giris: {}, kart: {}, servo: {}, bt: { gelen: [], btn: null }, seri: [], analog: {}, mesafe: 100, sic: 24, nem: 45, ir: [], rfid: null });
    st = sifir();
    function parcaEkle(anahtar, html, kur) {
      if (kap.querySelector(`[data-parca="${anahtar}"]`)) return kap.querySelector(`[data-parca="${anahtar}"]`);
      parcalar.querySelector(".ars-bos")?.remove();
      const d = document.createElement("div"); d.className = "ars-parca"; d.dataset.parca = anahtar; d.innerHTML = html;
      parcalar.appendChild(d); if (kur) kur(d); return d;
    }
    // ---- breadboard sahnesi ----
    const butonlar = {};
    function analogAyarla(no, v) {
      st.analog[no] = Math.max(0, Math.min(1023, Math.round(v)));
      const r = kap.querySelector(`[data-parca="an${no}"] input`);
      if (r) { r.value = st.analog[no]; r.nextElementSibling?.classList?.contains("ars-deger") ? 0 : 0; const dg = kap.querySelector(`[data-parca="an${no}"] .ars-deger`); if (dg) dg.textContent = "analogRead: " + st.analog[no]; }
      sahneYenile();
    }
    function sahneYenile() {
      if (!sahne) return;
      svg.querySelectorAll(".bb-led").forEach((g) => {
        const no = +g.dataset.bbpin, d = no in st.pwm ? st.pwm[no] / 255 : st.cikis[no] ? 1 : 0;
        g.querySelector(".bb-kafa").setAttribute("opacity", d > 0 ? 0.75 + 0.25 * d : 0.5);
        g.querySelector(".bb-isik").setAttribute("opacity", (0.6 * d).toFixed(2));
        g.querySelector(".bb-kafa").style.filter = d > 0 ? `drop-shadow(0 0 ${6 + 14 * d}px ${g.dataset.renk})` : "";
      });
      svg.querySelectorAll(".bb-buz").forEach((g) => { const on = !!st.ton[+g.dataset.bbpin]; g.classList.toggle("caliyor", on); g.querySelector(".bb-dalga").setAttribute("opacity", on ? 1 : 0); });
      svg.querySelectorAll(".bb-buton").forEach((g) => g.classList.toggle("basili", !!st.giris[+g.dataset.bbpin]));
      svg.querySelectorAll(".bb-pot").forEach((g) => { const v = st.analog[+g.dataset.bbpin] ?? 512; g.querySelector(".bb-dugme").style.transform = `rotate(${(v / 1023) * 270 - 135}deg)`; });
      svg.querySelectorAll(".bb-ldr").forEach((g) => { const v = st.analog[+g.dataset.bbpin] ?? 600; g.querySelector(".bb-golge").setAttribute("opacity", (0.85 * (1 - v / 1023)).toFixed(2)); });
      const son = svg.querySelector(".bb-hcsr04");
      if (son) { const t = son.querySelector(".bb-mesafe-et text"); if (t) t.textContent = st.mesafe + " cm"; son.querySelector(".bb-sonar").setAttribute("opacity", calisiyor ? 1 : 0); }
      const dht = svg.querySelector(".bb-dht11 .bb-dht-et text"); if (dht) dht.textContent = `${st.sic} °C · %${st.nem}`;
      svg.querySelectorAll(".bb-servo").forEach((g) => { const a = st.servo[+g.dataset.bbpin]; if (a !== undefined) g.querySelector(".bb-kol").style.transform = `rotate(${a - 90}deg)`; });
      const bt = svg.querySelector(".bb-btled"); if (bt) bt.classList.toggle("bagli", calisiyor && /bluetooth|SoftwareSerial/.test(hamKod));
      svg.querySelectorAll(".bb-pir").forEach((g) => { g.querySelector(".bb-pir-isik").setAttribute("opacity", st.giris[+g.dataset.bbpin] ? 0.55 : 0); });
      svg.querySelectorAll(".bb-cizgi").forEach((g) => { const v = !!st.giris[+g.dataset.bbpin]; g.querySelector(".bb-zemin").setAttribute("fill", v ? "#111" : "#fff"); g.querySelector(".bb-cz-led").setAttribute("fill", v ? "#3ddc84" : "#2a3a2a"); });
      svg.querySelectorAll("g.bb-mq2, g.bb-yagmur, g.bb-toprak").forEach((g) => {
        const no = +g.dataset.bbpin, v = st.analog[no];
        g.querySelector(".bb-an-et text").textContent = v === undefined ? "—" : v;
        if (g.classList.contains("bb-mq2")) g.querySelector(".bb-duman").setAttribute("opacity", v > 400 ? 0.9 : 0);
        if (g.classList.contains("bb-yagmur")) g.querySelector(".bb-damla").setAttribute("opacity", v !== undefined && v < 500 ? 1 : 0);
        if (g.classList.contains("bb-toprak")) g.querySelector(".bb-toprak-zemin").setAttribute("fill", v !== undefined && v < 600 ? "#6b4a2b" : "#c8a27a");
      });
    }
    function dijitalAyarla(no, v) {
      st.giris[no] = v ? 1 : 0;
      const c = kap.querySelector(`[data-parca="btn${no}"] input[type=checkbox]`);
      if (c) { c.checked = !!v; c.dispatchEvent(new Event("change")); } else { pinBoya(no, st.giris[no]); sahneYenile(); }
    }
    if (sahne) {
      svg.querySelectorAll(".bb-buton").forEach((g) => {
        const no = +g.dataset.bbpin;
        const ayar = (v) => { if (butonlar[no]) butonlar[no](v); else { st.giris[no] = v; sahneYenile(); } };
        g.addEventListener("pointerdown", (e) => { e.preventDefault(); g.setPointerCapture?.(e.pointerId); ayar(1); });
        ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => g.addEventListener(ev, () => ayar(0)));
        g.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); ayar(1); } });
        g.addEventListener("keyup", () => ayar(0));
      });
      svg.querySelectorAll(".bb-pot").forEach((g) => {
        const no = +g.dataset.bbpin; let x0 = null, v0 = 0;
        g.addEventListener("pointerdown", (e) => { e.preventDefault(); g.setPointerCapture?.(e.pointerId); x0 = e.clientX; v0 = st.analog[no] ?? 512; });
        g.addEventListener("pointermove", (e) => { if (x0 !== null) analogAyarla(no, v0 + (e.clientX - x0) * 6); });
        ["pointerup", "pointercancel"].forEach((ev) => g.addEventListener(ev, () => { x0 = null; }));
        g.addEventListener("wheel", (e) => { e.preventDefault(); analogAyarla(no, (st.analog[no] ?? 512) - Math.sign(e.deltaY) * 40); }, { passive: false });
      });
      const tikla = (sec, f) => svg.querySelectorAll(sec).forEach((g) => {
        g.addEventListener("click", () => f(g, +g.dataset.bbpin));
        g.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); f(g, +g.dataset.bbpin); } });
      });
      tikla(".bb-pir, .bb-cizgi", (g, no) => dijitalAyarla(no, !st.giris[no]));
      tikla(".bb-mq2", (g, no) => analogAyarla(no, (st.analog[no] ?? 0) > 400 ? 150 : 700));
      tikla(".bb-yagmur", (g, no) => analogAyarla(no, (st.analog[no] ?? 1023) < 500 ? 900 : 300));
      tikla("g.bb-toprak", (g, no) => analogAyarla(no, (st.analog[no] ?? 1023) < 600 ? 950 : 420));
      tikla(".bb-rc522", () => { rfidKart(); const b = kap.querySelector(".ars-rfid button"); if (b) b.click(); });
      svg.querySelectorAll(".bb-ldr").forEach((g) => {
        const no = +g.dataset.bbpin;
        const cevir2 = () => analogAyarla(no, (st.analog[no] ?? 600) > 300 ? 80 : 800);
        g.addEventListener("click", cevir2);
        g.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); cevir2(); } });
      });
      sahneYenile();
    }
    const ledRenk = (no) => { const a = ad(no).toLowerCase(); return /yesil|green/.test(a) ? "#34c759" : /sari|yellow/.test(a) ? "#ffcc00" : /mavi|blue/.test(a) ? "#0a84ff" : /lamba|ic|beyaz|white/.test(a) ? "#ffd27a" : "#ff3b30"; };
    function pinBoya(no, deger) {
      const r = svg.querySelector(`[data-pin="${no}"]`); if (!r) return;
      r.classList.toggle("yuksek", deger > 0); r.style.opacity = deger > 0 ? 0.45 + 0.55 * deger : "";
    }
    function ledGuncelle(no) {
      if (st.stepPin && st.stepPin.includes(no)) { pinBoya(no, st.cikis[no] ? 1 : 0); return; }
      if (motorPinMi(no)) { pinBoya(no, no in st.pwm ? st.pwm[no] / 255 : st.cikis[no] ? 1 : 0); motorGuncelle(); return; }
      if (/buz/.test(adOf(no)) && !(no in st.pwm)) { st.ton[no] = st.cikis[no] ? 2000 : 0; buzzerGuncelle(no); return; }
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
      sahneYenile();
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
      sesCal(no, f); sahneYenile();
    }
    function sensorKart(no) {
      const a = adOf(no), pir = /pir|hareket|motion/.test(a), cizgi = /cizgi|çizgi|line|_s$|^s(ol|ag)/.test(a);
      parcaEkle("btn" + no, `<div class="ars-ad">${pir ? "🚶 " + T.pir : cizgi ? "⬛ " + T.cizgi : "📶 " + T.dsensor} · ${T.pin} ${pinYazi(no)}${ad(no) ? ` <i>(${ad(no)})</i>` : ""}</div>
        <label class="ars-anahtar"><input type="checkbox"> <span>${pir ? T.hareket : cizgi ? T.siyah : "HIGH"}</span></label><b class="ars-deger">LOW</b>`, (d) => {
        const c = d.querySelector("input"), dg = d.querySelector(".ars-deger");
        c.addEventListener("change", () => { st.giris[no] = c.checked ? 1 : 0; dg.textContent = c.checked ? "HIGH" : "LOW"; pinBoya(no, st.giris[no]); sahneYenile(); });
      });
    }
    function butonKart(no) {
      if (!butonMu(no)) { sensorKart(no); return; }
      parcaEkle("btn" + no, `<div class="ars-ad">🔘 ${T.buton} · ${T.pin} ${pinYazi(no)}${ad(no) ? ` <i>(${ad(no)})</i>` : ""}</div><button type="button" class="ars-buton">${T.basili}</button><b class="ars-deger">${st.mod[no] === 2 ? "HIGH (INPUT_PULLUP)" : "LOW"}</b>`, (d) => {
        const b = d.querySelector(".ars-buton"), dg = d.querySelector(".ars-deger");
        const ayarla = (v) => { st.giris[no] = v; b.classList.toggle("basili", !!v); const ok = st.mod[no] === 2 ? 1 - v : v; dg.textContent = ok ? "HIGH" : "LOW"; pinBoya(no, ok); sahneYenile(); };
        butonlar[no] = ayarla;
        b.addEventListener("pointerdown", (e) => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); ayarla(1); });
        ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => b.addEventListener(ev, () => ayarla(0)));
        b.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") ayarla(1); });
        b.addEventListener("keyup", () => ayarla(0));
      });
    }
    function analogKart(no) {
      const a = (ad(no) + " " + (C.kullanim.match(new RegExp(String.raw`(\w+)\s*=\s*analogRead\(\s*(?:${(C.pinAdlari[no] || []).concat(pinYazi(no)).join("|")})\s*\)`)) || [""])[0]).toLowerCase();
      const sahneTur = sahne && (sahne.ogeler || []).find((o) => o.pin === no && (o.tur === "ldr" || o.tur === "pot"));
      const ldr = sahneTur ? sahneTur.tur === "ldr" : /ldr|isik|ışık|light/.test(a) || (/ldr/i.test(C.kullanim) && !/pot/i.test(a));
      const pot = !ldr && (/pot/.test(a) || /servo|map\(analogRead/i.test(C.kullanim) || true);
      if (!(no in st.analog)) st.analog[no] = ldr ? 600 : /gaz|gas|mq|duman/.test(a) ? 150 : /yagmur|yağmur|rain/.test(a) ? 900 : 512;
      const ozel = /nem|soil|toprak/.test(a) ? "💧 " + T.toprak : /yagmur|yağmur|rain/.test(a) ? "🌧️ " + T.yagmur : /gaz|gas|mq|duman/.test(a) ? "💨 " + T.gaz : null;
      const baslik = ozel || (ldr ? `🔆 ${T.ldr}` : /pot/.test(a) || /pot/i.test(C.kullanim) || /servo/i.test(C.kullanim) ? `🎛️ ${T.pot}` : `〰️ ${T.analog}`);
      parcaEkle("an" + no, `<div class="ars-ad">${baslik} · ${pinYazi(no)}${ad(no) ? ` <i>(${ad(no)})</i>` : ""}</div>
        <input type="range" min="0" max="1023" value="${st.analog[no]}" class="ars-kaydir${ldr ? " isik" : ""}">${ldr ? `<div class="ars-uclar"><span>${T.karanlik}</span><span>${T.aydinlik}</span></div>` : ""}<b class="ars-deger">analogRead: ${st.analog[no]}</b>`, (d) => {
        const r = d.querySelector("input"), dg = d.querySelector(".ars-deger");
        r.addEventListener("input", () => { st.analog[no] = +r.value; dg.textContent = "analogRead: " + r.value; sahneYenile(); });
      });
    }
    function mesafeKart() {
      parcaEkle("mesafe", `<div class="ars-ad">📡 ${T.mesafe}</div><div class="ars-mesafe"><span class="ars-sensor">◉◉</span><span class="ars-yol"><span class="ars-engel">▮</span></span></div>
        <input type="range" min="2" max="300" value="${st.mesafe}" class="ars-kaydir"><b class="ars-deger">${st.mesafe} ${T.cm}</b>`, (d) => {
        const r = d.querySelector("input"), dg = d.querySelector(".ars-deger"), en = d.querySelector(".ars-engel");
        const g = () => { st.mesafe = +r.value; dg.textContent = r.value + " " + T.cm; en.style.left = (r.value / 300) * 92 + "%"; sahneYenile(); };
        r.addEventListener("input", g); g();
      });
    }
    function dhtKart() {
      parcaEkle("dht", `<div class="ars-ad">🌡️ ${T.dht}</div>
        <label class="ars-satir">${T.sicaklik} <input type="range" min="0" max="50" step="1" value="${st.sic}" class="ars-kaydir s"><b>${st.sic} °C</b></label>
        <label class="ars-satir">${T.nem} <input type="range" min="20" max="95" step="1" value="${st.nem}" class="ars-kaydir n"><b>%${st.nem}</b></label>`, (d) => {
        const s = d.querySelector(".s"), n = d.querySelector(".n");
        s.addEventListener("input", () => { st.sic = +s.value; s.nextElementSibling.textContent = s.value + " °C"; sahneYenile(); });
        n.addEventListener("input", () => { st.nem = +n.value; n.nextElementSibling.textContent = "%" + n.value; sahneYenile(); });
      });
    }
    function servoGuncelle(sv) {
      const p = parcaEkle("servo" + sv.ad, `<div class="ars-ad">⚙️ ${T.servo}${sv.pin !== null ? ` · ${T.pin} ${sv.pin}` : ""} <i>(${sv.ad})</i></div>
        <svg viewBox="0 0 120 80" class="ars-servo"><rect x="20" y="40" width="80" height="34" rx="5" fill="#1f5fbf"/><path d="M10 74 A50 50 0 0 1 110 74" fill="none" stroke="#d5dbe6" stroke-width="2" stroke-dasharray="3 4"/>
        <g class="kol" style="transform-origin:60px 56px"><rect x="56" y="10" width="8" height="48" rx="4" fill="#fff" stroke="#333"/></g><circle cx="60" cy="56" r="8" fill="#eee" stroke="#333"/></svg><b class="ars-deger"></b>`);
      p.querySelector(".kol").style.transform = `rotate(${sv.aci - 90}deg)`;
      st.servo[sv.pin] = sv.aci; sahneYenile();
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
    function lcdKart(l) {
      const p = parcaEkle("lcd", `<div class="ars-ad">📟 LCD ${l.c}x${l.r} (I2C)</div><div class="ars-lcd"></div>`);
      const e = p.querySelector(".ars-lcd"); e.classList.toggle("sonuk", !l.isik);
      e.innerHTML = l.ekran.map((x) => `<div>${[...x].map((c) => `<span>${c === " " ? "&nbsp;" : c.replace(/[<&]/g, (k) => (k === "<" ? "&lt;" : "&amp;"))}</span>`).join("")}</div>`).join("");
      if (sahne) { [0, 1].forEach((i) => { const t = svg.querySelector(".bb-lcd-s" + i); if (t) t.textContent = l.ekran[i] || ""; }); const ek = svg.querySelector(".bb-lcd-ekran"); if (ek) ek.setAttribute("fill", l.isik ? "#7fc241" : "#4d6b33"); }
    }
    const TUSLAR = [["1", 0x45], ["2", 0x46], ["3", 0x47], ["4", 0x44], ["5", 0x40], ["6", 0x43], ["7", 0x07], ["8", 0x15], ["9", 0x09], ["*", 0x16], ["0", 0x19], ["#", 0x0d], ["", 0], ["▲", 0x18], ["", 0], ["◀", 0x08], ["OK", 0x1c], ["▶", 0x5a], ["", 0], ["▼", 0x52], ["", 0]];
    function kumandaKart() {
      parcaEkle("ir", `<div class="ars-ad">🎮 ${T.kumanda}</div><div class="ars-kumanda">${TUSLAR.map(([t, k]) => (t ? `<button type="button" data-k="${k}" title="0x${k.toString(16).toUpperCase().padStart(2, "0")}">${t}</button>` : "<span></span>")).join("")}</div><b class="ars-deger">${T.kumanda_not}</b>`, (d) => {
        d.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { st.ir.push(+b.dataset.k); const il = svg.querySelector(".bb-ir-led"); if (il) { il.setAttribute("fill", "#ff3b30"); setTimeout(() => il.setAttribute("fill", "#7a1010"), 150); } d.querySelector(".ars-deger").textContent = `${T.gonderilen}: 0x${(+b.dataset.k).toString(16).toUpperCase().padStart(2, "0")}`; }));
      });
    }
    function rfidKart() {
      const uidler = [...new Set([...C.kullanim.matchAll(/"((?:[0-9A-Fa-f]{2}\s?){4})"/g)].map((m) => m[1].replace(/\s/g, "").toUpperCase()))];
      if (!uidler.length) uidler.push("A34F2B9C");
      const kartlar = [...uidler.map((u, i) => [T.kart + " " + (i + 1), u]), [T.yabanci, "1B2C3D4E"]];
      parcaEkle("rfid", `<div class="ars-ad">💳 ${T.rfid}</div><div class="ars-rfid">${kartlar.map(([a, u]) => `<button type="button" data-u="${u}">🪪 ${a}<small>${u.match(/../g).join(" ")}</small></button>`).join("")}</div><b class="ars-deger">${T.kart_not}</b>`, (d) => {
        d.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { st.rfid = b.dataset.u.match(/../g).map((x) => parseInt(x, 16)); d.querySelector(".ars-deger").textContent = `${T.okutulan}: ${b.dataset.u.match(/../g).join(" ")}`; }));
      });
    }
    function stepKart(m) {
      const p = parcaEkle("step", `<div class="ars-ad">⚙️ ${T.step}</div><svg viewBox="0 0 120 120" class="ars-step"><circle cx="60" cy="60" r="50" fill="#e9eef3" stroke="#9fb0c4" stroke-width="3"/><g class="kol" style="transform-origin:60px 60px"><rect x="56" y="14" width="8" height="50" rx="4" fill="#f07c1e"/></g><circle cx="60" cy="60" r="9" fill="#555"/></svg><b class="ars-deger"></b>`);
      p.querySelector(".kol").style.transform = `rotate(${m.aci}deg)`;
      p.querySelector(".ars-deger").textContent = `${Math.round(m.aci)}°`;
      if (sahne) { const k = svg.querySelector(".bb-step-kol"); if (k) k.style.transform = `rotate(${m.aci}deg)`; const i = Math.floor(Math.abs(m.aci) * 6) % 4 + 1; svg.querySelectorAll(".bb-uln-led").forEach((l) => l.setAttribute("fill", +l.dataset.i === i && calisiyor ? "#ff3b30" : "#5a1d1d")); }
    }
    // L298N: IN1/IN2/ENA ve IN3/IN4/ENB adlı pinler motor olarak gösterilir
    const motorPinleri = () => { const M = {}; for (const [no, adl] of Object.entries(C.pinAdlari)) for (const a of adl) { const m = /^(?:\w*_)?(IN[1-4]|EN[AB])$/i.exec(a); if (m) M[m[1].toUpperCase()] = +no; } return M; };
    const MP = motorPinleri();
    const motorPinMi = (no) => Object.values(MP).includes(no);
    function motorGuncelle() {
      for (const [ad, a, b, e] of [[T.motorA, "IN1", "IN2", "ENA"], [T.motorB, "IN3", "IN4", "ENB"]]) {
        if (MP[a] === undefined) continue;
        const ileri = st.cikis[MP[a]] && !st.cikis[MP[b]], geri = !st.cikis[MP[a]] && st.cikis[MP[b]];
        const hiz = MP[e] === undefined ? 255 : MP[e] in st.pwm ? st.pwm[MP[e]] : st.cikis[MP[e]] ? 255 : 0;
        const yon = ileri ? 1 : geri ? -1 : 0, v = yon * hiz;
        const p = parcaEkle("motor" + a, `<div class="ars-ad">🛞 ${ad} <i>(${a}, ${b}${MP[e] !== undefined ? ", " + e : ""})</i></div><div class="ars-motor"><span class="ars-teker">✳</span><b class="ars-deger"></b></div>`);
        const tk = p.querySelector(".ars-teker");
        tk.style.animationDuration = v ? (2.2 - 1.9 * (Math.abs(v) / 255)).toFixed(2) + "s" : "0s";
        tk.style.animationDirection = v < 0 ? "reverse" : "normal"; tk.classList.toggle("doner", !!v);
        p.querySelector(".ars-deger").textContent = v ? `${v > 0 ? T.ileri : T.geri} · ${T.hiz} ${hiz}` : T.duruyor;
        const jt = sahne && svg.querySelector(`.bb-teker[data-m="${a === "IN1" ? "A" : "B"}"] .bb-jant`);
        if (jt) { jt.style.animation = v ? `bb-don ${(2.2 - 1.9 * (Math.abs(v) / 255)).toFixed(2)}s linear infinite ${v < 0 ? "reverse" : "normal"}` : "none"; }
      }
    }
    const adOf = (no) => ad(no).toLowerCase();
    const butonMu = (no) => /but|btn|dugme|düğme|button|tus/.test(adOf(no)) || !adOf(no);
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
      let nefesSay = 0;
      const canli = () => { if (benim !== nesil || !calisiyor) throw new Error("__DUR__"); };
      const bekle = (ms) => new Promise((r) => setTimeout(r, ms)).then(canli);
      const pinCoz = (p) => (typeof p === "number" ? p : pinNo(String(p)));
      const seriBekle = (n) => bekle(Math.max(0, Math.min(200, n / 0.96)));
      const bicim = (v, b) => (b === undefined ? metin(v) : typeof v === "number" && [2, 8, 16].includes(b) ? Math.trunc(v).toString(b).toUpperCase() : typeof v === "number" && !Number.isInteger(v) ? v.toFixed(b) : metin(v));
      const yazici = (cikis, satir) => async (v, b) => { canli(); const t = (v === undefined ? "" : bicim(v, b)) + (satir ? "\n" : ""); cikis(t); await seriBekle(t.length); };
      class Servo { constructor(a) { this.ad = a; this.pin = null; this.aci = 90; } attach(p) { this.pin = p; servoGuncelle(this); } async write(a) { canli(); this.aci = Math.max(0, Math.min(180, Math.round(a))); servoGuncelle(this); if (this.pin !== null) pinBoya(this.pin, 1); } read() { return this.aci; } }
      class DHTx { constructor() {} begin() { dhtKart(); } readTemperature() { dhtKart(); return st.sic; } readHumidity() { dhtKart(); return st.nem; } }
      class LCD {
        constructor(a, c, r) { this.c = c || 16; this.r = r || 2; this.x = 0; this.y = 0; this.isik = true; this.ekran = Array.from({ length: this.r }, () => " ".repeat(this.c)); lcdKart(this); }
        init() { lcdKart(this); } begin(c, r) { if (c) { this.c = c; this.r = r; this.ekran = Array.from({ length: r }, () => " ".repeat(c)); } lcdKart(this); }
        backlight() { this.isik = true; lcdKart(this); } noBacklight() { this.isik = false; lcdKart(this); }
        clear() { canli(); this.ekran = this.ekran.map(() => " ".repeat(this.c)); this.x = this.y = 0; lcdKart(this); } home() { this.x = this.y = 0; }
        setCursor(x, y) { this.x = x; this.y = Math.min(this.r - 1, Math.max(0, y)); }
        async print(v, b) { canli(); const t = bicim(v, b); const s2 = this.ekran[this.y].split(""); for (const ch of t) { if (this.x < this.c) s2[this.x] = ch; this.x++; } this.ekran[this.y] = s2.join(""); lcdKart(this); }
        async write(v) { return this.print(typeof v === "number" ? String.fromCharCode(v) : v); }
      }
      class RFID {
        constructor() { this.uid = { size: 4, uidByte: [0, 0, 0, 0] }; rfidKart(); }
        PCD_Init() { rfidKart(); } PICC_HaltA() {} PCD_StopCrypto1() {}
        PICC_IsNewCardPresent() { canli(); rfidKart(); if (st.rfid) { this.uid = { size: st.rfid.length, uidByte: st.rfid.slice() }; st.rfid = null; return true; } return false; }
        PICC_ReadCardSerial() { return true; }
      }
      class Stepper {
        constructor(adim, ...pp) { this.adim = adim || 2048; this.hiz = 10; this.aci = 0; st.stepPin = (st.stepPin || []).concat(pp.map(pinCoz)); stepKart(this); }
        setSpeed(r) { this.hiz = r || 1; }
        async step(n) { canli(); const sure = Math.abs(n) / this.adim * 60000 / this.hiz, bas2 = Date.now(), aci0 = this.aci;
          while (Date.now() - bas2 < sure) { canli(); this.aci = aci0 + (n / this.adim) * 360 * ((Date.now() - bas2) / sure); stepKart(this); await bekle(30); }
          this.aci = aci0 + (n / this.adim) * 360; stepKart(this); }
      }
      const IrReceiver = {
        decodedIRData: { command: 0, flags: 0, address: 0 },
        begin() { kumandaKart(); }, enableIRIn() { kumandaKart(); },
        decode() { canli(); kumandaKart(); if (st.ir.length) { this.decodedIRData = { command: st.ir.shift(), flags: 0, address: 0 }; return true; } return false; },
        resume() {},
      };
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
      const Serial = { begin() { seriKutu.hidden = false; seriGirHazirla(); }, print: yazici(seriYaz, false), println: yazici(seriYaz, true), write: yazici(seriYaz, false),
        available() { canli(); return st.seri.length; }, read() { return st.seri.length ? st.seri.shift() : -1; }, setTimeout() {},
        async parseInt() {
          const t0 = Date.now(); let s = "", basladi = false;
          while (Date.now() - t0 < 1000) {
            canli();
            if (!st.seri.length) { if (basladi) break; await bekle(10); continue; }
            const c = st.seri[0];
            if (/[0-9]/.test(c) || (c === "-" && !basladi)) { s += st.seri.shift(); basladi = true; } else if (basladi) break; else st.seri.shift();
          }
          return s ? parseInt(s, 10) : 0;
        } };
      return {
        HIGH: 1, LOW: 0, INPUT: 0, OUTPUT: 1, INPUT_PULLUP: 2, LED_BUILTIN: 13, A0: 14, A1: 15, A2: 16, A3: 17, A4: 18, A5: 19, DHT11: 11, DHT22: 22, true: true, false: false,
        pinMode(p, m) { p = pinCoz(p); st.mod[p] = m; },
        digitalWrite(p, v) { canli(); p = pinCoz(p); st.cikis[p] = v ? 1 : 0; delete st.pwm[p]; ledGuncelle(p); },
        analogWrite(p, v) { canli(); p = pinCoz(p); st.pwm[p] = Math.max(0, Math.min(255, Math.round(v))); ledGuncelle(p); },
        digitalRead(p) { canli(); p = pinCoz(p); if (st.mod[p] === 1) return st.cikis[p] ? 1 : 0; butonKart(p); const v = st.giris[p] ? 1 : 0; return st.mod[p] === 2 && butonMu(p) ? 1 - v : v; },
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
        randomSeed() {},
        __nefes: async () => { canli(); if (++nefesSay % 50 === 0) await bekle(1); },
        __i: (v) => (typeof v === "number" ? Math.trunc(v) : v), __f: (v) => Number(v).toFixed(2),
        __Servo: Servo, __DHT: DHTx, __bt: bt, Serial, __LCD: LCD, __RFID: RFID, __Stepper: Stepper, IrReceiver, SPI: { begin() {} }, Wire: { begin() {} },
        HEX: 16, DEC: 10, BIN: 2, OCT: 8, IRDATA_FLAGS_IS_REPEAT: 1, ENABLE_LED_FEEDBACK: true, DISABLE_LED_FEEDBACK: false,
        String: (v, b) => (v === undefined ? "" : typeof v === "number" && b ? Math.trunc(v).toString(b) : typeof v === "number" && !Number.isInteger(v) ? v.toFixed(2) : String(v)),
      };
    }
    const ADLAR = ["HIGH", "LOW", "INPUT", "OUTPUT", "INPUT_PULLUP", "LED_BUILTIN", "A0", "A1", "A2", "A3", "A4", "A5", "DHT11", "DHT22", "pinMode", "digitalWrite", "analogWrite", "digitalRead", "analogRead", "tone", "noTone", "__tetik", "pulseIn", "delay", "delayMicroseconds", "millis", "micros", "map", "constrain", "abs", "min", "max", "sqrt", "pow", "random", "__i", "__f", "randomSeed", "__nefes", "__Servo", "__DHT", "__bt", "Serial", "__LCD", "__RFID", "__Stepper", "IrReceiver", "SPI", "Wire", "HEX", "DEC", "BIN", "OCT", "IRDATA_FLAGS_IS_REPEAT", "ENABLE_LED_FEEDBACK", "DISABLE_LED_FEEDBACK", "String"];
    async function calistir() {
      durdur(); const benim = ++nesil; calisiyor = true; bas = Date.now();
      st = sifir(); parcalar.innerHTML = `<div class="ars-bos">${T.parcaYok}</div>`; seriPre.textContent = ""; seriKutu.hidden = true; seriGir.hidden = true;
      svg.querySelectorAll(".yuksek").forEach((x) => { x.classList.remove("yuksek"); x.style.opacity = ""; });
      ["ak-L", "ak-TX", "ak-RX"].forEach((k) => ledYak(svg, k, 0)); ledYak(svg, "ak-ON", 1);
      durum.textContent = "⏳ " + T.calisiyor; kap.classList.add("ars-calisiyor");
      sahneYenile();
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
    function hataGoster(e) { durum.textContent = (e && e.name === "ReferenceError" && !/void\s+setup/.test(ozgun) || (e && e.name === "ReferenceError" && ozgun !== hamKod) ? T.parcaNot + " " : "") + T.hata + (e && e.message ? e.message : e); durdur(true); }
    function durdur(hataVar) {
      if (!calisiyor) return;
      calisiyor = false; nesil++;
      Object.keys(osil).forEach(sesKes);
      kap.classList.remove("ars-calisiyor");
      kap.querySelector(".ars-basla").textContent = T.basla;
      if (!hataVar) durum.textContent = T.durdu;
      sahneYenile();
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
    let oncekiKod = null;
    kok.querySelectorAll(".kodpencere.arduino").forEach((p) => {
      const oncekiBu = oncekiKod; if (/void\s+setup\s*\(/.test(p.dataset.kod || "")) oncekiKod = p.dataset.kod;
      if (p.dataset.simBagli) return; p.dataset.simBagli = "1";
      const kod = p.dataset.kod || "";
      if (!/\b(digitalWrite|analogWrite|digitalRead|analogRead|tone|Serial\.print|\.write\(|pulseIn|readTemperature|bluetooth|lcd\.|IrReceiver|PICC_|\.step\()/.test(kod)) return;
      const btn = document.createElement("button"); btn.className = "kb-sim"; btn.type = "button"; btn.textContent = T.sim_ac;
      p.querySelector(".kodbtn").prepend(btn);
      const alan = document.createElement("div"); alan.className = "ardsim"; alan.hidden = true; p.appendChild(alan);
      let sim = null;
      btn.addEventListener("click", () => {
        if (alan.hidden) {
          alan.hidden = false; btn.textContent = "✕ " + T.sim_kapat; btn.classList.add("acik");
          if (!sim) sim = simulator(alan, kod, dil, sayfaSahnesi, oncekiBu);
        } else { alan.hidden = true; btn.textContent = T.sim_ac; btn.classList.remove("acik"); sim && sim.durdur(); }
      });
    });
  }
  // Montaj görseli yerine: breadboard sahnesi + haftanın kodlarından seçim
  const SIMKOD = /\b(digitalWrite|analogWrite|digitalRead|analogRead|tone|Serial\.print|\.write\(|pulseIn|readTemperature|bluetooth|lcd\.|IrReceiver|PICC_|\.step\()/;
  function kur(kap, spec, dil) {
    const T = YAZI[dil === "en" ? "en" : "tr"];
    sayfaSahnesi = spec;
    const kodlar = [...document.querySelectorAll(".kodpencere.arduino")].filter((p) => SIMKOD.test(p.dataset.kod || ""));
    const etiket = (p, i) => {
      let o = p.previousElementSibling, t = "";
      while (o && !t) {
        const li = o.matches("li, p") ? o : o.matches("ul, ol") ? o.querySelector("li:last-child") : null;
        if (li && li.textContent.trim().length > 12) t = li.textContent;
        o = o.previousElementSibling;
      }
      t = t.replace(/\s+/g, " ").trim();
      if (t.length > 70) t = t.slice(0, 68) + "…";
      return `${i + 1}. ${t || T.sim}`;
    };
    kap.innerHTML = `${kodlar.length ? `<div class="ars-kodsec"><label>💻 ${T.kodSec} <select>${kodlar.map((p, i) => `<option value="${i}">${kac(etiket(p, i))}</option>`).join("")}</select></label></div>` : ""}<div class="ardsim ars-gomulu"></div>`;
    const alan = kap.querySelector(".ardsim");
    let sim = simulator(alan, kodlar.length ? kodlar[0].dataset.kod : "void setup() {}\nvoid loop() {}", dil, spec);
    const sec = kap.querySelector("select");
    if (sec) sec.addEventListener("change", () => { sim && sim.durdur(); sim = simulator(alan, kodlar[+sec.value].dataset.kod, dil, spec); });
  }
  return { kesif, kur, bagla, hepsiniDurdur, cevir };
})();
