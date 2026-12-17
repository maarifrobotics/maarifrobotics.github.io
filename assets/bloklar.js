// ================= KOD BLOKLARI =================
// PictoBlox Junior / Pinoo tarzı yatay blokları SVG olarak çizer.
// Her bloğun üzerine gelince (veya dokununca) ne işe yaradığı gösterilir.
const KodBloklari = (() => {
  const H = 60, R = 9, TAB = 9;
  let CEVIR = (x) => x;

  const RENK = {
    olay: ["#FFD500", "#D9B400"], hareket: ["#4C97FF", "#3373CC"], kontrol: ["#FFAB19", "#CF8B17"],
    gorunum: ["#9966FF", "#774DCB"], ses: ["#CF63CF", "#A93FA9"],
    p_basla: ["#E0A81E", "#B8860B"], p_isik: ["#6FAE5A", "#4E8A3E"], p_bekle: ["#E08A1E", "#B86C10"],
    p_sensor: ["#5B9BE6", "#3A78C2"],
  };

  const YON = {
    tr: { yukari: "yukarı", asagi: "aşağı", sag: "sağ", sol: "sol" },
    en: { yukari: "up", asagi: "down", sag: "right", sol: "left" },
  };
  const GIT = { tr: { yukari: "Yukarı git", asagi: "Aşağı git", sag: "Sağa git", sol: "Sola git" },
                en: { yukari: "Move up", asagi: "Move down", sag: "Move right", sol: "Move left" } };

  // Blok açıklamaları (başlık, açıklama)
  const ACIKLAMA = {
    tr: {
      bayrak: () => ["Yeşil bayrağa tıklandığında", "Olay bloğu. Yeşil bayrağa tıklanınca yanındaki bloklar sırayla çalışmaya başlar."],
      tus: (b) => [`${YON.tr[b.yon][0].toUpperCase() + YON.tr[b.yon].slice(1)} ok tuşuna basıldığında`, `Olay bloğu. Klavyede ${YON.tr[b.yon]} ok tuşuna basılınca yanındaki bloklar çalışır. Hangi tuşun bekleneceği alttaki açılır listeden seçilir.`],
      tusbas: () => ["Boşluk tuşuna basıldığında", "Olay bloğu. Seçilen tuşa (burada boşluk tuşu) basılınca yanındaki bloklar çalışır. Makey Makey ile bir nesneye dokunmak da bu tuşa basmak gibi algılanır. Tuş, alttaki listeden seçilir."],
      mesaj_al: () => ["Mesaj alındığında", "Olay bloğu. Başka bir kukla seçilen renkteki mesajı gönderdiğinde yanındaki bloklar çalışmaya başlar. Mesajın rengi alttaki listeden seçilir."],
      mesaj_gonder: () => ["Mesaj gönder", "Seçilen renkteki mesajı tüm kuklalara gönderir. Bu mesajı bekleyen \"mesaj alındığında\" blokları o anda çalışır. Mesajın rengi alttaki listeden seçilir."],
      git: (b) => [`${GIT.tr[b.yon]} (${b.n})`, `Hareket bloğu. Kuklayı ${YON.tr[b.yon]} yönde hareket ettirir. Alttaki sayı kaç adım gideceğini belirtir.`],
      bekle: (b) => [`${b.n} saniye bekle`, `Kontrol bloğu. Bir sonraki bloğa geçmeden önce ${b.n} saniye bekler. Konuşmaların üst üste binmemesi veya hareketlerin görünmesi için kullanılır.`],
      de: (b) => ["De (konuşma balonu)", `Görünüm bloğu. Kuklanın üstünde konuşma balonu açar ve içine yazılan metni gösterir. Metin, bloğun içindeki yazıya tıklanarak değiştirilir.`],
      ses: (b) => [`Sesi çal: ${b.ad}`, "Ses bloğu. Seçilen ses efektini çalar. Ses, bloğun içindeki listeden seçilir."],
      nota: (b) => [`Notayı çal: ${b.n}`, "Ses bloğu. Alttaki kutuda seçili müzik notasını çalar. Her tuşa farklı bir nota verilerek piyano yapılabilir."],
      surekli: () => ["Sürekli tekrarla", "Kontrol bloğu. İçine yerleştirilen blokları durmadan, baştan sona tekrar tekrar çalıştırır."],
      p_basla: () => ["Başla", "Program başlatıldığında yanındaki bloklar sırayla çalışmaya başlar."],
      p_isik_ac: (b) => ["Işığı aç (LED'i yak)", `${b.n} numaralı porta bağlı LED'i yakar. Port numarası alttaki listeden seçilir.`],
      p_bekle: (b) => [`${b.n} saniye bekle`, `Bir sonraki bloğa geçmeden önce ${b.n} saniye bekler.`],
      p_isik_kapat: (b) => ["Işığı kapat (LED'i söndür)", `${b.n} numaralı porta bağlı LED'i söndürür. Port numarası alttaki listeden seçilir.`],
      p_buzzer: (b) => [`Buzzer'ı çal (${b.n})`, `${b.port || 2} numaralı porta bağlı buzzer'ı kısa bir süre öttürür. Alttaki sayı sesin inceliğini (frekansını) belirler: sayı büyüdükçe ses incelir.`],
      p_buton: (b) => [`Butona basılırsa (değer ${b.n})`, `Koşul bloğu. ${b.port || 4} numaralı porta bağlı butonun değeri ${b.n} ise içine aldığı blokları çalıştırır. Butona basılınca değer 1, bırakılınca 0 olur.`],
      p_isik_az: (b) => [`Işık ${b.n}'den azsa`, `Koşul bloğu. ${b.port || 9} numaralı porta bağlı ışık sensörünün değeri ${b.n}'den küçükse (ortam karanlıksa) içine aldığı blokları çalıştırır.`],
      p_isik_cok: (b) => [`Işık ${b.n} veya daha fazlaysa`, `Koşul bloğu. ${b.port || 9} numaralı porta bağlı ışık sensörünün değeri ${b.n} veya daha büyükse (ortam aydınlıksa) içine aldığı blokları çalıştırır.`],
    },
    en: {
      bayrak: () => ["When green flag clicked", "Event block. When the green flag is clicked, the blocks next to it start running in order."],
      tus: (b) => [`When ${YON.en[b.yon]} arrow key pressed`, `Event block. When the ${YON.en[b.yon]} arrow key is pressed on the keyboard, the blocks next to it run. The key to wait for is chosen from the drop-down list below.`],
      tusbas: () => ["When space key pressed", "Event block. When the selected key (here the space key) is pressed, the blocks next to it run. With Makey Makey, touching an object also counts as pressing this key. The key is chosen from the list below."],
      mesaj_al: () => ["When message received", "Event block. When another sprite sends the message of the selected color, the blocks next to it start running. The message color is chosen from the list below."],
      mesaj_gonder: () => ["Send message", "Sends the message of the selected color to all sprites. Any \"when message received\" blocks waiting for it run at that moment. The message color is chosen from the list below."],
      git: (b) => [`${GIT.en[b.yon]} (${b.n})`, `Motion block. Moves the sprite ${YON.en[b.yon]}. The number below sets how many steps it moves.`],
      bekle: (b) => [`Wait ${b.n} second(s)`, `Control block. Waits ${b.n} second(s) before moving on to the next block. Used so that speech does not overlap or so that movements can be seen.`],
      de: () => ["Say (speech bubble)", "Looks block. Opens a speech bubble above the sprite and shows the text written in it. Click the text inside the block to change it."],
      ses: (b) => [`Play sound: ${b.ad}`, "Sound block. Plays the selected sound effect. The sound is chosen from the list inside the block."],
      nota: (b) => [`Play note: ${b.n}`, "Sound block. Plays the musical note selected in the box below. Giving each key a different note turns it into a piano."],
      surekli: () => ["Repeat forever", "Control block. Runs the blocks placed inside it over and over, from start to end, without stopping."],
      p_basla: () => ["Start", "When the program starts, the blocks next to it run in order."],
      p_isik_ac: (b) => ["Light on (turn on LED)", `Turns on the LED connected to port ${b.n}. The port number is chosen from the list below.`],
      p_bekle: (b) => [`Wait ${b.n} second(s)`, `Waits ${b.n} second(s) before moving on to the next block.`],
      p_isik_kapat: (b) => ["Light off (turn off LED)", `Turns off the LED connected to port ${b.n}. The port number is chosen from the list below.`],
      p_buzzer: (b) => [`Play buzzer (${b.n})`, `Makes the buzzer connected to port ${b.port || 2} beep for a short time. The number below sets the pitch (frequency) of the sound: the bigger the number, the higher the sound.`],
      p_buton: (b) => [`If button is pressed (value ${b.n})`, `Condition block. Runs the blocks inside it if the value of the button connected to port ${b.port || 4} is ${b.n}. The value is 1 while the button is pressed and 0 when it is released.`],
      p_isik_az: (b) => [`If light is less than ${b.n}`, `Condition block. Runs the blocks inside it if the value of the light sensor connected to port ${b.port || 9} is less than ${b.n} (the room is dark).`],
      p_isik_cok: (b) => [`If light is ${b.n} or more`, `Condition block. Runs the blocks inside it if the value of the light sensor connected to port ${b.port || 9} is ${b.n} or greater (the room is bright).`],
    },
  };
  const ETIKET = { tr: { p_basla: "BAŞLA", p_isik_ac: "IŞIĞI AÇ", p_bekle: "BEKLE", p_isik_kapat: "IŞIĞI KAPAT" },
                   en: { p_basla: "START", p_isik_ac: "LIGHT ON", p_bekle: "WAIT", p_isik_kapat: "LIGHT OFF" } };

  const tur = (k) => ({ bayrak: "olay", tus: "olay", tusbas: "olay", mesaj_al: "olay", mesaj_gonder: "olay", git: "hareket",
    bekle: "kontrol", surekli: "kontrol", de: "gorunum", ses: "ses", nota: "ses", p_basla: "p_basla", p_isik_ac: "p_isik",
    p_isik_kapat: "p_isik", p_bekle: "p_bekle", p_buzzer: "p_isik", p_buton: "p_sensor", p_isik_az: "p_sensor", p_isik_cok: "p_sensor" }[k]);
  const KOSUL = ["p_buton", "p_isik_az", "p_isik_cok"];
  const kap = (k) => k === "surekli" || KOSUL.includes(k);
  // iç içe kap bloklarının derinliği (kap blokları içindekileri üstten sarar)
  const derinlik = (b) => (kap(b.k) ? 1 + Math.max(0, ...(b.ic || []).map(derinlik)) : 0);
  const sapka = (k) => ["bayrak", "tus", "tusbas", "mesaj_al", "p_basla"].includes(k);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- simgeler (40x40 kutu) ----------
  const ok = (yon, renk = "#fff", s = 1) => {
    const a = { yukari: 0, sag: 90, asagi: 180, sol: 270 }[yon];
    return `<g transform="rotate(${a} 20 20) translate(20 20) scale(${s}) translate(-20 -20)"><path d="M20 5 L33 19 H25 V35 H15 V19 H7 Z" fill="${renk}" stroke-linejoin="round"/></g>`;
  };
  const SIMGE = {
    tus: (b) => `<rect x="5" y="5" width="30" height="30" rx="8" fill="none" stroke="#fff" stroke-width="3.5"/>${ok(b.yon, "#fff", 0.6)}`,
    bayrak: () => `<rect x="11" y="5" width="3.5" height="31" rx="1.5" fill="#2E7D32"/><path d="M14 7 Q20 3 26 7 T35 7 V22 Q29 18 23 22 T14 22 Z" fill="#4CBF56" stroke="#2E7D32" stroke-width="1.5"/>`,
    tusbas: () => `<rect x="3" y="9" width="34" height="22" rx="5" fill="#fff"/><path d="M10 21 v4 h20 v-4" fill="none" stroke="#D9B400" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    mesaj_al: () => `<rect x="6" y="12" width="28" height="20" rx="3" fill="#29B6F6"/><path d="M6 14 L20 24 L34 14" fill="none" stroke="#fff" stroke-width="2"/><rect x="12" y="4" width="16" height="14" rx="2" fill="#fff" stroke="#29B6F6" stroke-width="1.5"/><path d="M15 9 h10 M15 13 h7" stroke="#29B6F6" stroke-width="1.8"/>`,
    mesaj_gonder: () => `<path d="M2 15 h6 M0 20 h8 M3 25 h5" stroke="#29B6F6" stroke-width="2" stroke-linecap="round"/><rect x="11" y="10" width="26" height="20" rx="3" fill="#29B6F6"/><path d="M11 12 L24 22 L37 12" fill="none" stroke="#fff" stroke-width="2"/>`,
    git: (b) => ok(b.yon),
    bekle: () => `<circle cx="20" cy="22" r="12.5" fill="#fff"/><rect x="16.5" y="4" width="7" height="4" rx="1.5" fill="#fff"/><path d="M20 22 V14 M20 22 L25 26" stroke="#FFAB19" stroke-width="3" stroke-linecap="round"/>`,
    de: () => `<path d="M6 8 h28 a3 3 0 0 1 3 3 v15 a3 3 0 0 1 -3 3 H15 l-7 6 v-6 h-2 a3 3 0 0 1 -3 -3 V11 a3 3 0 0 1 3 -3 Z" fill="#fff"/><path d="M10 14 h20 M10 19 h20 M10 24 h12" stroke="#9966FF" stroke-width="2.4"/>`,
    ses: () => `<path d="M6 15 h7 l9 -8 v26 l-9 -8 h-7 Z" fill="#fff"/><path d="M27 13 q5 7 0 14 M31 9 q9 11 0 22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    nota: () => `<path d="M16 8 L30 5 V26" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M16 8 V30" stroke="#fff" stroke-width="3.5"/><ellipse cx="12" cy="30" rx="5.5" ry="4.5" fill="#fff"/><ellipse cx="26" cy="27" rx="5.5" ry="4.5" fill="#fff"/>`,
    surekli: () => `<path d="M31 15 A12 12 0 0 0 9 17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M33 7 V16 H24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 25 A12 12 0 0 0 31 23" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M7 33 V24 H16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    p_basla: () => `<path d="M12 8 L32 20 L12 32 Z" fill="#3B6FB6" stroke="#1E3F73" stroke-width="2" stroke-linejoin="round"/>`,
    p_isik_ac: (b) => `<path d="M12 31 V17 a8 8 0 0 1 16 0 V31 Z" fill="#E53935"/><rect x="9" y="31" width="22" height="4" rx="1" fill="#555"/><text x="20" y="27" font-size="12" font-weight="900" fill="#fff" text-anchor="middle" font-family="Nunito,sans-serif">${esc(b.n)}</text><path d="M6 8 l4 4 M34 8 l-4 4 M20 2 v4" stroke="#FFF59D" stroke-width="2.4" stroke-linecap="round"/>`,
    p_isik_kapat: (b) => `<path d="M12 31 V17 a8 8 0 0 1 16 0 V31 Z" fill="#E57373" opacity=".75"/><rect x="9" y="31" width="22" height="4" rx="1" fill="#555"/><text x="20" y="27" font-size="12" font-weight="900" fill="#fff" text-anchor="middle" font-family="Nunito,sans-serif">${esc(b.n)}</text>`,
    p_buzzer: (b) => `<text x="3" y="13" font-size="12" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${esc(b.port || 2)}</text><path d="M6 22 L24 14 V36 L6 28 Z" fill="#F2A01C" stroke="#8a5a08" stroke-width="1.5" stroke-linejoin="round"/><rect x="2" y="21" width="6" height="8" rx="1.5" fill="#E04848"/><path d="M28 4 V15 M28 4 L36 2 V12" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="26" cy="15" r="2.8" fill="#fff"/><circle cx="34" cy="12" r="2.8" fill="#fff"/>`,
    p_buton: (b) => `<text x="2" y="13" font-size="12" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${esc(b.port || 4)}</text><text x="3" y="28" font-size="14" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">=</text><rect x="14" y="24" width="24" height="8" rx="2" fill="#e5e7eb"/><path d="M17 25 Q17 14 26 14 Q35 14 35 25 Z" fill="#E03B3B" stroke="#9b1c1c" stroke-width="1.5"/>`,
    p_isik_az: (b) => SIMGE._ldr(b, "<"),
    p_isik_cok: (b) => SIMGE._ldr(b, ">="),
    _ldr: (b, op) => `<text x="2" y="13" font-size="12" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${esc(b.port || 9)}</text><text x="2" y="30" font-size="12" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${esc(op)}</text><rect x="17" y="14" width="22" height="18" rx="5" fill="#f3c6d8" stroke="#fff" stroke-width="1.6"/><path d="M21 19 h14 M21 23 h14 M21 27 h14" stroke="#c0567f" stroke-width="1.6"/><path d="M24 4 q3 3 0 6 M28 3 q4 4 0 8 M32 4 q3 3 0 6" fill="none" stroke="#FFF59D" stroke-width="1.8" stroke-linecap="round"/>`,
    p_bekle: () => `<circle cx="20" cy="22" r="12.5" fill="#fff"/><rect x="16.5" y="4" width="7" height="4" rx="1.5" fill="#fff"/><path d="M20 22 V14 M20 22 L25 26" stroke="#E08A1E" stroke-width="3" stroke-linecap="round"/>`,
  };

  // ---------- şekiller ----------
  function govdeYolu(w, hat) {
    const sag = `H${w - R} Q${w} 0 ${w} ${R} V${H / 2 - 10} L${w + TAB} ${H / 2} L${w} ${H / 2 + 10} V${H - R} Q${w} ${H} ${w - R} ${H}`;
    if (hat) return `M${H / 2} 0 ${sag} H${H / 2} A${H / 2} ${H / 2} 0 0 1 ${H / 2} 0 Z`;
    return `M${R} 0 ${sag} H${R} Q0 ${H} 0 ${H - R} V${H / 2 + 10} L${TAB} ${H / 2} L0 ${H / 2 - 10} V${R} Q0 0 ${R} 0 Z`;
  }
  const metinGen = (s, px = 8.6) => Math.max(40, Math.round(String(s).length * px) + 26);

  function genislik(b) {
    if (b.k === "de") return 58 + metinGen(CEVIR(b.metin)) + 12;
    if (b.k === "ses" && b.ad) return 58 + metinGen(b.ad) + (b.liste ? 18 : 0) + 10;
    if (sapka(b.k)) return 74;
    if (b.k.startsWith("p_")) return 80;
    return 64;
  }

  // bir bloğu (x, y) konumuna çizer; svg parçası ve genişliği döndürür
  function blokCiz(b, x, y, dil, sayac, etiketsiz) {
    if (kap(b.k)) return donguCiz(b, x, y, dil, sayac);
    const [dolgu, cizgi] = RENK[tur(b.k)];
    const w = genislik(b);
    const hat = sapka(b.k);
    const ix = hat ? 22 : 12;
    let ic = `<g transform="translate(${ix} ${H / 2 - 20})">${SIMGE[b.k](b)}</g>`;
    if (b.k === "de" || (b.k === "ses" && b.ad)) {
      const yazi = b.k === "de" ? CEVIR(b.metin) : b.ad;
      const pw = w - 58 - 12;
      const beyaz = b.k === "de";
      ic += `<rect x="54" y="${H / 2 - 15}" width="${pw}" height="30" rx="15" fill="${beyaz ? "#fff" : "#B944B9"}" stroke="${beyaz ? cizgi : "none"}"/>
        <text x="${54 + 14}" y="${H / 2 + 5}" font-size="14" font-family="Nunito,sans-serif" font-weight="${beyaz ? 600 : 700}" fill="${beyaz ? "#4A4A5A" : "#fff"}">${esc(yazi)}</text>`;
      if (b.liste) ic += `<path d="M${54 + pw - 20} ${H / 2 - 3} l5 6 l5 -6 Z" fill="#fff"/>`;
    }
    // alttaki parametre kutusu
    let alt = "";
    const altVar = b.n !== undefined && !["p_isik_ac", "p_isik_kapat"].includes(b.k) || ["tus", "tusbas", "mesaj_al", "mesaj_gonder", "p_isik_ac", "p_isik_kapat"].includes(b.k);
    if (altVar) {
      const liste = ["tus", "tusbas", "mesaj_al", "mesaj_gonder", "p_isik_ac", "p_isik_kapat"].includes(b.k);
      const yazi = liste ? "" : String(b.n);
      const bw = liste ? 42 : Math.max(38, yazi.length * 10 + 22);
      const cx = hat ? H / 2 : w / 2;
      const bg = liste ? dolgu : "#fff";
      alt = `<rect x="${cx - bw / 2}" y="${H - 8}" width="${bw}" height="28" rx="14" fill="${bg}" stroke="${cizgi}" stroke-width="1.6"/>` +
        (liste ? `<path d="M${cx - 6} ${H + 3} l6 6 l6 -6 Z" fill="#fff"/>` : `<text x="${cx}" y="${H + 11}" font-size="15" font-family="Nunito,sans-serif" font-weight="700" fill="#4A4A5A" text-anchor="middle">${esc(yazi)}</text>`);
    }
    const [bas, ac] = ACIKLAMA[dil][b.k](b);
    const etiket = !etiketsiz && ETIKET[dil][b.k] ? `<text x="${(hat ? H / 2 + 10 : w / 2)}" y="-10" font-size="13" font-weight="900" font-family="Nunito,sans-serif" fill="#1d2b3a" text-anchor="middle">${ETIKET[dil][b.k]}</text>` : "";
    const id = sayac.n++;
    return {
      w, svg: `<g class="kb" tabindex="0" data-b="${esc(bas)}" data-a="${esc(ac)}" data-i="${id}" transform="translate(${x} ${y})" role="img" aria-label="${esc(bas)}: ${esc(ac)}">
        ${etiket}<path d="${govdeYolu(w, hat)}" fill="${dolgu}" stroke="${cizgi}" stroke-width="2" stroke-linejoin="round"/>${ic}${alt}</g>`,
    };
  }

  // Kap bloğu: "sürekli tekrarla" ya da Pinoo koşul blokları (buton, ışık sensörü).
  // y, içindeki blokların taban satırının üst kenarıdır; kap blokları içindekileri üstten sarar.
  function donguCiz(b, x, y, dil, sayac) {
    const kosul = KOSUL.includes(b.k);
    const [dolgu, cizgi] = RENK[kosul ? "p_sensor" : "kontrol"];
    const UST = 14 * derinlik(b), SOL = 12, KAP = kosul ? 66 : 60;
    const yt = y - UST; // kabın üst kenarı
    const [bas, ac] = ACIKLAMA[dil][b.k](b);
    const id = sayac.n++; // kap bloğu, içindekilerden önce numaralanır
    let ix = x + SOL, parca = "";
    for (const c of b.ic) { const r = blokCiz(c, ix, y, dil, sayac, true); parca += r.svg; ix += r.w; }
    const w = ix - x + KAP;
    const Y = y + H; // kabın alt kenarı (içindekilerle aynı hizada)
    const simge = kosul ? SIMGE[b.k](b) : SIMGE.surekli();
    let alt = "";
    if (kosul) {
      const yazi = String(b.n), bw = Math.max(38, yazi.length * 10 + 22), cx = ix + KAP / 2;
      alt = `<rect x="${cx - bw / 2}" y="${Y - 8}" width="${bw}" height="28" rx="14" fill="#fff" stroke="${cizgi}" stroke-width="1.6"/><text x="${cx}" y="${Y + 11}" font-size="15" font-family="Nunito,sans-serif" font-weight="700" fill="#4A4A5A" text-anchor="middle">${esc(yazi)}</text>`;
    }
    const govde = `<g class="kb" tabindex="0" data-b="${esc(bas)}" data-a="${esc(ac)}" data-i="${id}" role="img" aria-label="${esc(bas)}: ${esc(ac)}">
      <path d="M${x + R} ${yt} H${x + w - R} Q${x + w} ${yt} ${x + w} ${yt + R} V${y + H / 2 - 10} L${x + w + TAB} ${y + H / 2} L${x + w} ${y + H / 2 + 10} V${Y - R} Q${x + w} ${Y} ${x + w - R} ${Y} H${x + R} Q${x} ${Y} ${x} ${Y - R} V${y + H / 2 + 10} L${x + TAB} ${y + H / 2} L${x} ${y + H / 2 - 10} V${yt + R} Q${x} ${yt} ${x + R} ${yt} Z" fill="${dolgu}" stroke="${cizgi}" stroke-width="2" stroke-linejoin="round"/>
      <g transform="translate(${ix + (kosul ? 13 : 10)} ${y + H / 2 - 20})">${simge}</g>${alt}</g>`;
    return { w, svg: govde + parca };
  }

  function ciz(bloklar, dil = "tr", cevir = (x) => x) {
    CEVIR = cevir;
    if (!ACIKLAMA[dil]) dil = "tr";
    const D = Math.max(0, ...bloklar.map(derinlik));
    // blok adları (BAŞLA, BEKLE…) yalnızca kap bloğu olmayan kısa programlarda üstte yazılır
    const etiketli = !D && bloklar.some((b) => ETIKET[dil][b.k]);
    const y0 = (etiketli ? 26 : 4) + 14 * D;
    let x = 4, svg = "";
    const sayac = { n: 0 };
    for (const b of bloklar) { const r = blokCiz(b, x, y0, dil, sayac, !etiketli); svg += r.svg; x += r.w; }
    const W = x + TAB + 6, Hs = y0 + H + 26;
    const O = 1.3; // ekranda biraz büyük göster
    return `<svg class="kodsvg" viewBox="0 0 ${W} ${Hs}" width="${Math.round(W * O)}" height="${Math.round(Hs * O)}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  }

  // ---------- ipucu balonu ----------
  let ipucu;
  function goster(el) {
    if (!ipucu) { ipucu = document.createElement("div"); ipucu.className = "kb-ipucu"; }
    // tam ekrandayken balon tam ekrandaki alanın içinde olmalı, yoksa görünmez
    const kap = typeof TamEkran !== "undefined" ? TamEkran.balonKabi() : document.body;
    if (ipucu.parentNode !== kap) kap.appendChild(ipucu);
    ipucu.innerHTML = `<b>${el.dataset.b}</b><span>${el.dataset.a}</span>`;
    const r = el.getBoundingClientRect();
    ipucu.style.display = "block";
    const iw = ipucu.offsetWidth, ih = ipucu.offsetHeight;
    let left = r.left + r.width / 2 - iw / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - iw - 8));
    let top = r.top - ih - 12;
    const alta = top < 8;
    if (alta) top = r.bottom + 12;
    ipucu.style.left = left + "px";
    ipucu.style.top = top + "px";
    ipucu.classList.toggle("alta", alta);
    ipucu.style.setProperty("--ok", r.left + r.width / 2 - left + "px");
    document.querySelectorAll(".kb.secili").forEach((x) => x.classList.remove("secili"));
    el.classList.add("secili");
  }
  function gizle() {
    if (ipucu) ipucu.style.display = "none";
    document.querySelectorAll(".kb.secili").forEach((x) => x.classList.remove("secili"));
  }
  let dokunma = 0; // dokunmatik ekranda sahte "mouseleave" olaylarını yok saymak için
  document.addEventListener("touchstart", () => (dokunma = Date.now()), { passive: true });
  const yeniDokunma = () => Date.now() - dokunma < 1000;
  function bagla(kok) {
    kok.querySelectorAll(".kb").forEach((el) => {
      if (el.dataset.bagli) return; // aynı bloğa iki kez bağlanmasın
      el.dataset.bagli = "1";
      // iç içe bloklarda en içteki bloğun açıklaması gösterilir
      el.addEventListener("mouseover", (e) => { e.stopPropagation(); if (!el.classList.contains("secili")) goster(el); });
      el.addEventListener("mouseout", (e) => {
        e.stopPropagation();
        const hedef = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(".kb") : null;
        if (hedef && hedef !== el) { goster(hedef); return; }
        if (hedef === el) return;
        if (!yeniDokunma()) gizle();
      });
      el.addEventListener("focus", () => goster(el));
      el.addEventListener("blur", () => { if (!yeniDokunma()) gizle(); });
      el.addEventListener("click", (e) => { e.stopPropagation(); goster(el); });
    });
  }
  document.addEventListener("click", gizle);
  window.addEventListener("scroll", () => { if (!yeniDokunma()) gizle(); }, { passive: true });

  return { ciz, bagla };
})();
