// ================= PINOO STUDIO / DİKEY KOD BLOKLARI =================
// Pinoo Studio'daki dikey blokları (Scratch tarzı) scratchblocks ile çizer,
// her bloğa açıklama balonu ve görseldeki numaraları ekler.
const PinooBloklari = (() => {
  // Açıklamalar: [başlık, açıklama]
  const A = {
    tr: {
      bayrak: ["Yeşil bayrak tıklandığında", "Olay bloğu. Yeşil bayrağa tıklanınca altındaki bloklar sırayla çalışmaya başlar."],
      surekli: ["Sürekli tekrarla", "Kontrol bloğu. İçindeki blokları program durdurulana kadar tekrar tekrar çalıştırır."],
      egerdegilse: ["Eğer … değilse", "Kontrol bloğu. Koşul doğruysa üst bölümdeki bloklar, yanlışsa \"değilse\" bölümündeki bloklar çalışır."],
      de: ["… de", "Görünüm bloğu. Kuklanın üstünde konuşma balonu açar ve içindeki metni ya da değeri gösterir."],
      bekle: ["… saniye bekle", "Kontrol bloğu. Bir sonraki bloğa geçmeden önce yazılan süre kadar bekler."],
      buyuk: ["… > …", "Operatör bloğu. Soldaki değer sağdakinden büyükse doğru, değilse yanlış sonucunu verir."],
      kucuk: ["… < …", "Operatör bloğu. Soldaki değer sağdakinden küçükse doğru, değilse yanlış sonucunu verir."],
      esit: ["… = …", "Operatör bloğu. İki değer birbirine eşitse doğru, değilse yanlış sonucunu verir."],
      ml_model: ["Model kullan", "Pinoo ML'de eğitilip sunucuya yüklenen modeli projeye yükler. Kutuya modelin bağlantısı (Model Linki) yapıştırılır."],
      video: ["Videoyu sahnede aç", "Bilgisayarın kamerasını açar ve görüntüyü sahnede gösterir. Listeden kapatma seçeneği de seçilebilir."],
      ml_analiz: ["Görüntüyü analiz et", "Sahnedeki kamera görüntüsünü modele gönderir; model görüntünün hangi sınıfa ait olduğunu tahmin eder. Döngü içinde olduğu için her turda yeniden yapılır."],
      ml_tahmin: ["Tahmin … mı?", "Görüntünün listeden seçilen sınıfa (burada Plastik) ait olma olasılığını 0 ile 1 arasında bir sayı olarak verir."],
      dil: ["Dili … olarak ayarla", "Konuşma tanımanın hangi dili dinleyeceğini seçer. Türkçe için listeden Turkish seçilir."],
      dinle: ["Dinlemeyi başlat", "Mikrofonu açar ve söylenenleri dinlemeye başlar."],
      duyunca: ["… ifadesini duyduğumda", "Olay bloğu. Mikrofonda kutuya yazılan söz duyulduğunda altındaki bloklar çalışır."],
      yuz_analiz: ["Görüntüyü analiz et", "Sahnedeki kamera görüntüsünde yüzleri arar. Döngü içinde olduğu için her turda yeniden yapılır."],
      yuz_sayi: ["Yüz sayısını al", "Son analiz edilen görüntüde algılanan yüz sayısını verir. Kişileri tanımaz, yalnızca sayar."],
      nesne_analiz: ["Görüntüyü analiz et", "Sahnedeki kamera görüntüsündeki nesneleri önceden eğitilmiş hazır modelle tanır. Döngü içinde olduğu için her turda yeniden yapılır."],
      algilandi: ["… algılandı mı?", "Koşul bloğu. Listeden seçilen nesne (burada cep telefonu) görüntüde varsa doğru, yoksa yanlış sonucunu verir."],
      led: ["LED Kapı … Değeri … Ayarla", "Seçilen kapıya takılı LED'i yakar veya söndürür. Değer 1 ise LED yanar, 0 ise söner."],
      buzzer: ["Buzzer Kapı … Değeri … Ayarla", "Seçilen kapıya takılı buzzer'ı öttürür veya susturur. Değer 1 ise öter, 0 ise susar."],
      hareket: ["Hareket Sensörü Kapı … Oku", "Seçilen kapıdaki hareket sensörünün değerini okur: hareket varsa 1, yoksa 0 verir."],
      toprak: ["Toprak Nemi Algılayıcı Kapı … Oku", "Seçilen analog kapıdaki toprak nemi algılayıcının değerini okur. Bu derste değer 300'ün altına düşünce toprak kuru kabul edilir."],
      egim: ["Eğim ve Darbe Sensörü Kapı … Oku", "Seçilen kapıdaki sensörün değerini okur: sarsıntı veya eğilme algılanırsa 1, algılanmazsa 0 verir."],
      mesafe: ["Mesafe Sensörü Kapı … Oku", "Seçilen kapıdaki mesafe sensörünün önündeki engele olan uzaklığı santimetre olarak verir."],
      lcd_hazir: ["LCD Kapı … Hazırla", "Seçilen kapıya takılı LCD ekranı kullanıma hazırlar. LCD'ye yazı yazmadan önce bir kez çalıştırılır."],
      lcd_yaz: ["LCD'yi Temizle ve Yaz", "Ekrandaki eski yazıyı siler ve kutudaki metni seçilen satır ve sütundan başlayarak yazar. Bir satıra 16 karakter sığar."],
      bot: ["PINOO Bot … Hız …", "Robot arabayı seçilen yönde (İleri, Geri, Sol, Sağ) ve seçilen hızda hareket ettirir. Araba durdurulana kadar hareket etmeye devam eder."],
      bot_dur: ["PINOO Bot Dur", "Robot arabanın iki motorunu da durdurur."],
    },
    en: {
      bayrak: ["When green flag clicked", "Event block. When the green flag is clicked, the blocks below it start running in order."],
      surekli: ["Forever", "Control block. Runs the blocks inside it again and again until the program is stopped."],
      egerdegilse: ["If … else", "Control block. If the condition is true, the blocks in the top part run; if not, the blocks in the \"else\" part run."],
      de: ["Say …", "Looks block. Opens a speech bubble above the sprite and shows the text or value in it."],
      bekle: ["Wait … seconds", "Control block. Waits for the given time before moving on to the next block."],
      buyuk: ["… > …", "Operator block. Gives true if the left value is greater than the right one, otherwise false."],
      kucuk: ["… < …", "Operator block. Gives true if the left value is less than the right one, otherwise false."],
      esit: ["… = …", "Operator block. Gives true if the two values are equal, otherwise false."],
      ml_model: ["Use model", "Loads into the project the model trained in Pinoo ML and uploaded to the server. The model's link (Model Link) is pasted into the box."],
      video: ["Turn video on stage", "Turns on the computer's camera and shows the image on the stage. The off option can also be chosen from the list."],
      ml_analiz: ["Analyze the image", "Sends the camera image on the stage to the model; the model predicts which class the image belongs to. Because it is inside the loop, this is repeated every round."],
      ml_tahmin: ["Prediction is …?", "Gives the probability, as a number between 0 and 1, that the image belongs to the class chosen from the list (here Plastic)."],
      dil: ["Set language to …", "Chooses which language speech recognition listens for. For English, English is chosen from the list."],
      dinle: ["Start listening", "Turns on the microphone and starts listening to what is said."],
      duyunca: ["When I hear …", "Event block. When the word written in the box is heard through the microphone, the blocks below it run."],
      yuz_analiz: ["Analyze the image", "Looks for faces in the camera image on the stage. Because it is inside the loop, this is repeated every round."],
      yuz_sayi: ["Get face count", "Gives the number of faces detected in the last analyzed image. It does not recognize people, it only counts."],
      nesne_analiz: ["Analyze the image", "Recognizes the objects in the camera image on the stage with a ready-made, pre-trained model. Because it is inside the loop, this is repeated every round."],
      algilandi: ["Is … detected?", "Condition block. Gives true if the object chosen from the list (here a cell phone) is in the image, otherwise false."],
      led: ["Set LED port … value …", "Turns the LED plugged into the selected port on or off. Value 1 turns it on, 0 turns it off."],
      buzzer: ["Set buzzer port … value …", "Makes the buzzer plugged into the selected port sound or stop. Value 1 makes it sound, 0 stops it."],
      hareket: ["Read motion sensor port …", "Reads the value of the motion sensor on the selected port: 1 if there is motion, 0 if not."],
      toprak: ["Read soil moisture sensor port …", "Reads the value of the soil moisture sensor on the selected analog port. In this lesson, the soil counts as dry when the value falls below 300."],
      egim: ["Read tilt and shock sensor port …", "Reads the value of the sensor on the selected port: 1 if a shake or tilt is detected, 0 if not."],
      mesafe: ["Read distance sensor port …", "Gives the distance, in centimeters, from the distance sensor on the selected port to the obstacle in front of it."],
      lcd_hazir: ["Prepare LCD port …", "Prepares the LCD screen plugged into the selected port for use. It is run once before writing on the LCD."],
      lcd_yaz: ["Clear LCD and write", "Deletes the old text on the screen and writes the text in the box starting from the selected row and column. 16 characters fit on one row."],
      bot: ["PINOO Bot … speed …", "Moves the robot car in the chosen direction (Forward, Backward, Left, Right) at the chosen speed. The car keeps moving until it is stopped."],
      bot_dur: ["PINOO Bot stop", "Stops both motors of the robot car."],
    },
  };

  let dilHazir = false;
  function klon(temel, komutlar, ad) {
    const d = JSON.parse(JSON.stringify(temel));
    Object.assign(d.commands, komutlar);
    d.aliases = {}; d.name = ad;
    return d;
  }
  function dilleriYukle() {
    if (dilHazir) return;
    const en = scratchblocks.allLanguages.en;
    const diller = {
      // Pinoo Studio (Türkçe)
      pinootr: klon(en, {
        EVENT_WHENFLAGCLICKED: "@greenFlag tıklandığında", CONTROL_FOREVER: "sürekli tekrarla", CONTROL_IF: "eğer %1 ise",
        CONTROL_ELSE: "değilse", LOOKS_SAY: "%1 de", CONTROL_WAIT: "%1 saniye bekle", DATA_SETVARIABLETO: "%1 i %2 yap",
        CONTROL_REPEAT: "%1 kez tekrarla", DATA_CHANGEVARIABLEBY: "%1 i %2 kadar değiştir",
        OPERATORS_JOIN: "%1 ve %2 'i birleştir", OPERATORS_OR: "%1 veya %2", OPERATORS_AND: "%1 ve %2",
        SENSING_ASKANDWAIT: "%1 diye sor ve bekle", SENSING_ANSWER: "cevap",
      }, "Pinoo TR"),
      // mBlock 5 (Türkçe arayüz)
      mbltr: klon(en, {
        EVENT_WHENFLAGCLICKED: "@greenFlag tıklandığında", CONTROL_FOREVER: "sürekli tekrarla", CONTROL_IF: "eğer %1 ise",
        CONTROL_ELSE: "değilse", LOOKS_SAY: "%1 de", CONTROL_WAIT: "%1 saniye bekle", DATA_SETVARIABLETO: "%1 i %2 yap",
        DATA_CHANGEVARIABLEBY: "%1 i %2 ile değiştir", MOTION_CHANGEXBY: "x'i %1 değiştir", MOTION_CHANGEYBY: "y'yi %1 değiştir",
        MOTION_GOTOXY: "x: %1 y: %2 konumuna git", MOTION_YPOSITION: "y konumu", MOTION_MOVESTEPS: "%1 adım git",
        OPERATORS_RANDOM: "%1 ile %2 arasında bir sayı tut", SENSING_KEYPRESSED: "%1 tuşu basılı?", SENSING_TOUCHINGOBJECT: "%1 'a değdi?",
        LOOKS_SWITCHBACKDROPTO: "%1 dekoruna geç", CONTROL_REPEATUNTIL: "%1 olana kadar tekrarla", CONTROL_WAITUNTIL: "%1 olana kadar bekle",
        CONTROL_STOP: "dur %1", OPERATORS_AND: "%1 ve %2", OPERATORS_OR: "%1 veya %2", OPERATORS_NOT: "%1 değil",
        OPERATORS_CONTAINS: "%1 %2 içeriyor?", OPERATORS_JOIN: "%1 ile %2 birleştir", LOOKS_SHOW: "görün", LOOKS_HIDE: "gizlen",
        SOUND_PLAY: "%1 sesini başlat",
      }, "mBlock TR"),
      // MakeCode (İngilizce): "while" döngüsü
      mcen: klon(en, { CONTROL_REPEATUNTIL: "while %1" }, "MakeCode EN"),
      // Microsoft MakeCode micro:bit (Türkçe)
      mbtr: klon(en, { CONTROL_FOREVER: "her zaman", CONTROL_IF: "eğer %1 ise", CONTROL_ELSE: "değilse", CONTROL_REPEAT: "%1 kere tekrarla" }, "MakeCode TR"),
      // Minecraft Education MakeCode (Türkçe)
      mctr: klon(en, { CONTROL_IF: "eğer %1 ise", CONTROL_ELSE: "değilse", CONTROL_REPEAT: "%1 kere tekrarla", CONTROL_REPEATUNTIL: "%1 olduğunda" }, "Minecraft TR"),
    };
    if (window.SB_TR) diller.tr = window.SB_TR; // Scratch 3 Türkçe
    scratchblocks.loadLanguages(diller);
    dilHazir = true;
  }
  function dilSec(spec, en) {
    if (en) return spec.dil === "minecraft" ? ["mcen"] : ["en"];
    return { scratch: ["tr", "en"], microbit: ["mbtr"], minecraft: ["mctr"], kodular: ["en"], mblock: ["mbltr"] }[spec.dil] || ["pinootr"];
  }
  // LED ekran desenleri: betikteki "§x" girdileri 5x5 ızgaraya dönüştürülür
  const SIMGE = {
    mutlu: "0000001010000001000101110", uzgun: "0000001010000000111010001", saskin: "0101000000001000101000100",
    kalp: "0101011111111110111000100", kucukkalp: "0000001010011100010000000", tik: "0000000001000101010001000",
    kucukkare: "0000001110010100111000000", kare: "1111110001100011000111111", makas: "1100111010001001101011001",
    uyku: "0000011011000000111000000",
  };
  function ledCiz(svg, spec) {
    const NS = "http://www.w3.org/2000/svg";
    svg.querySelectorAll("text").forEach((t) => {
      const m = (t.textContent || "").replace(/\s|\u00a0/g, "").match(/^§(\w+)$/);
      if (!m) return;
      const desen = (spec.led && spec.led[m[1]]) || SIMGE[m[1]];
      if (!desen) return;
      const g = t.parentNode, r = g.querySelector("rect, path");
      const bb = r.getBBox();
      const boy = Math.min(bb.height - 4, 30), h = boy / 5;
      const x0 = bb.x + 6, y0 = bb.y + (bb.height - boy) / 2;
      t.remove();
      if (/sb3-input-string/.test(r.getAttribute("class") || "")) { r.setAttribute("fill", "#0b4f9c"); r.style.fill = "#0b4f9c"; }
      for (let i = 0; i < 25; i++) {
        const c = document.createElementNS(NS, "rect");
        c.setAttribute("x", x0 + (i % 5) * h + 0.6); c.setAttribute("y", y0 + Math.floor(i / 5) * h + 0.6);
        c.setAttribute("width", h - 1.2); c.setAttribute("height", h - 1.2); c.setAttribute("rx", 1);
        c.setAttribute("fill", desen[i] === "1" ? "#ffffff" : "rgba(0,0,40,.35)");
        g.appendChild(c);
      }
    });
  }

  // Bir <g> öğesi blok mu? (girdi kutuları ve etiketler değil)
  function blokMu(g) {
    const ilk = g.firstElementChild;
    if (!ilk || (ilk.tagName !== "path" && ilk.tagName !== "rect")) return false;
    const cls = ilk.getAttribute("class") || "";
    if (!/sb3-/.test(cls) || /sb3-input|sb3-label/.test(cls)) return false;
    return [...g.children].some((x) => x.tagName === "text");
  }

  // Otomatik açıklama: bloğun kendi yazıları BLOK_ACIKLAMA desenleriyle eşleştirilir
  const ONEK = { scratch: "s_", microbit: "mb_", minecraft: "mc_", kodular: "kd_", mblock: "s_" };
  function otomatikAnahtar(g, lehce, en) {
    if (typeof BLOK_ACIKLAMA === "undefined") return null;
    const ilk = g.firstElementChild;
    if (/sb3-variables/.test(ilk.getAttribute("class") || "") && ilk.tagName === "rect") return "degisken";
    const yazi = [...g.children].filter((x) => x.tagName === "text").map((x) => x.textContent.trim()).join(" ").replace(/\s+/g, " ").toLocaleLowerCase(en ? "en" : "tr").trim();
    const uyan = BLOK_ACIKLAMA.filter((a) => (en ? a[2] : a[1]).test(yazi));
    if (!uyan.length) return ilk.tagName === "rect" && [...g.children].filter((x) => x.tagName === "text").length === 1 ? "degisken" : null;
    const onek = ONEK[lehce] || "p_";
    const tum = ["s_", "mb_", "mc_", "p_", "kd_"];
    const sec = uyan.find((a) => a[0].startsWith(onek)) || uyan.find((a) => !tum.some((o) => a[0].startsWith(o))) || uyan[0];
    return sec[0];
  }
  let aciklamaHazir = false;
  function aciklamalariYukle() {
    if (aciklamaHazir || typeof BLOK_ACIKLAMA === "undefined") return;
    BLOK_ACIKLAMA.forEach(([k, , , tr, en]) => { if (!A.tr[k] && tr[0]) A.tr[k] = tr; if (!A.en[k] && en[0]) A.en[k] = en; });
    aciklamaHazir = true;
  }

  function ciz(kap, spec, dil, sec = {}) {
    aciklamalariYukle();
    if (typeof scratchblocks === "undefined") return false;
    dilleriYukle();
    const en = dil === "en";
    // "(distance)" gibi değişkenler scratchblocks'ta EV3/WeDo eklenti blokları sanılıp onların ikonuyla çizilir: değişken olarak işaretle
    const metin = (en ? spec.en : spec.tr).replace(/\((distance|brightness|tilt angle)\)/g, "($1 :: variables)");
    const doc = scratchblocks.parse(metin, { languages: dilSec(spec, en) });
    const svg = scratchblocks.render(doc, { style: "scratch3", scale: 0.9 });
    kap.innerHTML = "";
    kap.appendChild(svg);
    // scratchblocks sınıfla renk verdiği için özel renkleri stil olarak uygula
    svg.querySelectorAll("[fill]").forEach((e) => {
      e.style.fill = e.getAttribute("fill");
      if (e.getAttribute("stroke")) e.style.stroke = e.getAttribute("stroke");
    });

    ledCiz(svg, spec);
    const metinler = A[en ? "en" : "tr"];
    const gruplar = [...svg.querySelectorAll("g")].filter(blokMu);
    // bloklar listesi verilmemişse açıklamalar bloğun kendi yazısından bulunur
    const bloklar = spec.bloklar || gruplar.map((g) => otomatikAnahtar(g, spec.dil, en));
    if (gruplar.length !== bloklar.length) console.warn("Blok sayısı uyuşmuyor", gruplar.length, bloklar.length);

    const svgKutu = svg.getBoundingClientRect();
    const olcek = svgKutu.width / (svg.width.baseVal.value || svgKutu.width);
    let maxX = svg.width.baseVal.value;
    const numaralar = [];
    gruplar.forEach((g, i) => {
      g.classList.add("sb-blok");
      const s = bloklar[i];
      if (!s) return;
      const k = typeof s === "string" ? s : s.k;
      const [bas, ac] = metinler[k] || ["", ""];
      g.classList.add("kb");
      g.setAttribute("tabindex", "0");
      g.dataset.b = bas;
      g.dataset.a = ac;
      g.setAttribute("aria-label", `${bas}: ${ac}`);
      if (s.no && !sec.numarasiz) {
        const r = g.getBoundingClientRect();
        // blok içine yerleşmiş girdi bloklarında numara, dış bloğun sağına konur
        let dis = g;
        while (dis.parentNode && dis.parentNode.classList && dis.parentNode.classList.contains("kb")) dis = dis.parentNode;
        let sag = dis.getBoundingClientRect().right;
        if (dis !== g) {
          // C bloklarında yalnızca üst satırın genişliği: aynı satırdaki metinlere bak
          sag = r.right;
          dis.querySelectorAll(":scope > text, :scope > g").forEach((x) => {
            const q = x.getBoundingClientRect();
            if (q.bottom > r.top && q.top < r.bottom) sag = Math.max(sag, q.right);
          });
          sag += 14 * olcek;
        }
        const yuk = Math.min(r.height, 52 * olcek);
        numaralar.push({ no: s.no, x: (sag - svgKutu.left) / olcek + 8, y: (r.top - svgKutu.top) / olcek + yuk / olcek / 2 });
      }
    });
    const NS = "http://www.w3.org/2000/svg";
    numaralar.forEach(({ no, x, y }) => {
      const c = document.createElementNS(NS, "g");
      c.setAttribute("class", "sb-no");
      c.innerHTML = `<circle cx="${x + 11}" cy="${y}" r="11" fill="#d62828"/><text x="${x + 11}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${no}</text>`;
      svg.appendChild(c);
      maxX = Math.max(maxX, x + 26);
    });
    const vb = (svg.getAttribute("viewBox") || "").split(/\s+/).map(Number);
    const w0 = svg.width.baseVal.value;
    if (vb.length === 4 && maxX > w0) {
      svg.setAttribute("viewBox", `${vb[0]} ${vb[1]} ${(vb[2] * maxX) / w0} ${vb[3]}`);
      svg.setAttribute("width", Math.ceil(maxX));
    }
    return true;
  }

  // başka dosyalardan açıklama eklemek için: { tr: {anahtar: [başlık, açıklama]}, en: {...} }
  function aciklamaEkle(ek) { for (const d in ek) Object.assign(A[d], ek[d]); }
  return { ciz, aciklamaEkle };
})();
