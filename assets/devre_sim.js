// ================= DEVRE SİMÜLASYONU (Byte Kit) =================
// Modül kablolarını karttaki kapılara, USB kablosunu bilgisayara sürükleyerek
// bağlanır; kod çalıştırılınca LED / buzzer kodun gönderdiği kapıya göre çalışır.
const DevreSim = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const M = {
    tr: {
      bilgisayar: "Bilgisayar", usb: "USB kablosu", led: "LED modülü", buzzer: "Buzzer modülü", kapi: "Kapı",
      takili_degil: "takılı değil", ipucu: "👆 Kabloların uçlarını sürükleyerek takın: modülleri karttaki kapılara, USB kablosunu bilgisayara.",
      gorev: "Bağlantılar", usb_gorev: "USB kablosu → Bilgisayar", calistir: "Kodu çalıştır", durdur: "Durdur", sifirla: "Sıfırla",
      buzzer_ekle: "Buzzer bloğunu da ekle (Ek Etkinlik)", ses: "Ses",
      kod: "Çalışan kod", bekle: "saniye bekle", surekli: "sürekli tekrarla", bayrak: "tıklandığında",
      usb_yok: "Kod karta gönderilemiyor: önce USB kablosunu bilgisayara takın.",
      hazir: "Kart bilgisayara bağlandı. Kodu çalıştırabilirsiniz.",
      calisiyor: "Kod çalışıyor.",
      tamam: "Harika! Tüm bağlantılar doğru: modüller kodda seçilen kapılara takılı.",
      yanlis: (ad, k, dk) => `${ad} Kapı ${k}'${ek(k)} takılı ama kod Kapı ${dk}'${ek(dk)} komut gönderiyor. Kodda seçilen kapı numarası, modülün takıldığı kapıyla aynı olmalıdır.`,
      bos: (ad, dk) => `${ad} henüz takılı değil. Kod Kapı ${dk}'${ek(dk)} komut gönderiyor.`,
    },
    en: {
      bilgisayar: "Computer", usb: "USB cable", led: "LED module", buzzer: "Buzzer module", kapi: "Port",
      takili_degil: "not plugged in", ipucu: "👆 Drag the cable ends to plug them in: the modules into the ports on the board, the USB cable into the computer.",
      gorev: "Connections", usb_gorev: "USB cable → Computer", calistir: "Run the code", durdur: "Stop", sifirla: "Reset",
      buzzer_ekle: "Also add the buzzer block (Extra Activity)", ses: "Sound",
      kod: "Running code", bekle: "seconds", surekli: "forever", bayrak: "when clicked",
      usb_yok: "The code cannot be sent to the board: plug the USB cable into the computer first.",
      hazir: "The board is connected to the computer. You can run the code.",
      calisiyor: "The code is running.",
      tamam: "Great! All connections are correct: the modules are plugged into the ports selected in the code.",
      yanlis: (ad, k, dk) => `The ${ad} is plugged into port ${k}, but the code sends commands to port ${dk}. The port number selected in the code must be the same as the port the module is plugged into.`,
      bos: (ad, dk) => `The ${ad} is not plugged in yet. The code sends commands to port ${dk}.`,
    },
  };
  // Türkçe yönelme hâli eki (1'e, 2'ye, 3'e, 4'e, 5'e, 6'ya, 7'ye, 8'e, 9'a, 10'a)
  function ek(n) { return { 1: "e", 2: "ye", 3: "e", 4: "e", 5: "e", 6: "ya", 7: "ye", 8: "e", 9: "a", 10: "a" }[n] || "e"; }

  // Kart geometrisi
  const XS = [467, 528, 590, 651, 712];
  const KAPILAR = {};
  XS.forEach((x, i) => { KAPILAR[i + 1] = { x, y: 518, alt: true }; KAPILAR[10 - i] = { x, y: 192, alt: false }; });
  const LAPTOP_USB = { x: 196, y: 333 };
  const USB_KART = { x: 398, y: 406 };

  const aktifler = [];
  let sesBaglam = null;

  function el(ad, ozellik, ebeveyn) {
    const e = document.createElementNS(NS, ad);
    for (const k in ozellik) e.setAttribute(k, ozellik[k]);
    if (ebeveyn) ebeveyn.appendChild(e);
    return e;
  }

  function kartCiz(g, m) {
    // bilgisayar
    el("rect", { x: 45, y: 266, width: 128, height: 86, rx: 7, fill: "#3b3f46" }, g);
    el("rect", { x: 52, y: 273, width: 114, height: 72, rx: 3, fill: "#a8d8f4" }, g);
    el("rect", { x: 58, y: 283, width: 46, height: 7, rx: 2, fill: "#e8f6ff" }, g);
    el("rect", { x: 106, y: 305, width: 20, height: 9, rx: 2, fill: "#f2c230" }, g);
    el("rect", { x: 128, y: 305, width: 20, height: 9, rx: 2, fill: "#2d6fd6" }, g);
    el("path", { d: "M28 352 H190 L178 368 H40 Z", fill: "#c9cdd3", stroke: "#a8adb5" }, g);
    el("rect", { x: 173, y: 326, width: 10, height: 14, rx: 2, fill: "#1e2228", class: "ds-lport" }, g);
    const bt = el("text", { x: 109, y: 392, "text-anchor": "middle", class: "ds-et" }, g); bt.textContent = m.bilgisayar;
    // kart
    el("rect", { x: 415, y: 212, width: 355, height: 295, rx: 12, fill: "#3b8ad8", stroke: "#e03b3b", "stroke-width": 5 }, g);
    el("rect", { x: 428, y: 227, width: 325, height: 32, rx: 4, fill: "#26282d" }, g);
    el("rect", { x: 428, y: 457, width: 325, height: 34, rx: 4, fill: "#26282d" }, g);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 10; c++) {
      const cx = 447 + c * 31.5, cy = 275 + r * 30;
      if (c === 0 && r > 0 && r < 4) continue;
      el("circle", { cx, cy, r: 11, fill: "#2f78c4", stroke: "#2363a8", "stroke-width": 2 }, g);
    }
    el("rect", { x: 431, y: 292, width: 30, height: 80, rx: 2, fill: "#26282d" }, g);
    for (let i = 0; i < 4; i++) el("rect", { x: 435, y: 302 + i * 18, width: 10, height: 5, fill: "#d9a520" }, g);
    el("rect", { x: 746, y: 322, width: 22, height: 76, rx: 3, fill: "#fff", stroke: "#ccc" }, g);
    el("rect", { x: 398, y: 395, width: 18, height: 22, rx: 2, fill: "#d8dade", stroke: "#888" }, g);
    el("rect", { x: 396, y: 450, width: 22, height: 26, rx: 4, fill: "#26282d" }, g);
    el("circle", { cx: 407, cy: 463, r: 5, fill: "#666" }, g);
    for (const no in KAPILAR) {
      const k = KAPILAR[no];
      const ly = k.alt ? 474 : 243;
      el("rect", { x: k.x - 17, y: ly - 13, width: 34, height: 26, rx: 2, fill: no == 10 ? "#fff" : k.alt ? "#7c2550" : "#c8283f" }, g);
      const t = el("text", { x: k.x, y: ly + 7, "text-anchor": "middle", class: "ds-no", fill: no == 10 ? "#111" : "#fff" }, g); t.textContent = no;
      const sy = k.alt ? 506 : 196;
      k.yuva = el("rect", { x: k.x - 21, y: sy, width: 42, height: 18, rx: 3, fill: "#1b1c20", class: "ds-yuva", "stroke-width": 3, stroke: "transparent" }, g);
      el("rect", { x: k.x - 12, y: sy + 5, width: 24, height: 8, rx: 1, fill: "#000" }, g);
    }
  }

  function modulCiz(g, tip, x, m) {
    const mg = el("g", {}, g);
    el("rect", { x: x - 35, y: 661, width: 80, height: 170, rx: 8, fill: "rgba(0,0,0,.12)" }, mg);
    el("rect", { x: x - 40, y: 656, width: 80, height: 170, rx: 8, fill: "#1f2026" }, mg);
    el("rect", { x: x - 24, y: 646, width: 48, height: 36, rx: 4, fill: "#d8304f" }, mg);
    el("rect", { x: x - 15, y: 654, width: 30, height: 14, rx: 2, fill: "#a91d38" }, mg);
    for (let i = 0; i < 4; i++) el("circle", { cx: x - 15 + i * 10, cy: 702, r: 3, fill: "#e0a920" }, mg);
    [[-14, 720], [14, 720], [-14, 746], [14, 746]].forEach(([dx, dy]) => el("circle", { cx: x + dx, cy: dy, r: 6, fill: "#4a3a2a", stroke: "#8a7050" }, mg));
    el("circle", { cx: x, cy: 733, r: 8, fill: "none", stroke: "#ccc", "stroke-width": 2 }, mg);
    let parca;
    if (tip === "led") {
      el("circle", { cx: x, cy: 790, r: 27, fill: "#3a1414" }, mg);
      parca = el("circle", { cx: x, cy: 790, r: 19, fill: "#7a1c1c", class: "ds-led" }, mg);
      el("circle", { cx: x - 6, cy: 783, r: 5, fill: "rgba(255,255,255,.35)" }, mg);
    } else {
      el("circle", { cx: x, cy: 790, r: 27, fill: "#2a2b30", stroke: "#888", "stroke-width": 2 }, mg);
      el("circle", { cx: x, cy: 790, r: 4, fill: "#111" }, mg);
      const p = el("text", { x: x + 16, y: 775, fill: "#ddd", "font-size": 12 }, mg); p.textContent = "+";
      parca = el("g", { class: "ds-dalga" }, mg);
      [34, 44, 54].forEach((r) => el("path", { d: `M${x + r * 0.7} ${790 - r * 0.7} A${r} ${r} 0 0 1 ${x + r * 0.7} ${790 + r * 0.7}`, fill: "none", stroke: "#f05a24", "stroke-width": 3, "stroke-linecap": "round" }, parca));
    }
    const t = el("text", { x, y: 852, "text-anchor": "middle", class: "ds-et" }, g); t.textContent = m[tip];
    const alt = el("text", { x, y: 872, "text-anchor": "middle", class: "ds-alt" }, g);
    return { parca, alt };
  }

  function kur(kap, spec, dil) {
    // önceki simülasyonları durdur
    while (aktifler.length) aktifler.pop().durdur();
    const m = M[dil === "en" ? "en" : "tr"];
    const program = spec.program || [];
    const moduller = spec.moduller.map((x, i) => ({ ...x, renk: x.renk || ["#f08a24", "#2e9b4f", "#8e44ad"][i % 3] }));

    kap.innerHTML = `<div class="ds-ipucu">${m.ipucu}</div>
      <div class="ds-kapsam"><svg class="ds-svg" viewBox="0 0 800 885" xmlns="${NS}"></svg></div>
      <div class="ds-panel">
        <div class="ds-sol">
          <div class="ds-gorev"><b>${m.gorev}</b><ul></ul></div>
          <label class="ds-sec"><input type="checkbox" class="ds-buz"> ${m.buzzer_ekle}</label>
        </div>
        <div class="ds-sag">
          <div class="ds-kod"><b>${m.kod}</b><ol></ol></div>
        </div>
      </div>
      <div class="ds-cubuk">
        <button class="ds-calistir" type="button">▶ ${m.calistir}</button>
        <button class="ds-sifirla" type="button">↺ ${m.sifirla}</button>
        <label class="ds-ses"><input type="checkbox" checked> 🔊 ${m.ses}</label>
        <div class="ds-durum" role="status"></div>
      </div>`;
    const svg = kap.querySelector("svg");
    const gArka = el("g", {}, svg), gKablo = el("g", {}, svg), gUst = el("g", {}, svg);
    kartCiz(gArka, m);
    const kutu = kap.querySelector(".ds-buz");
    if (!program.some((a) => a.buzzer)) kutu.parentNode.remove();

    // modüller ve kabloları
    const uclar = [];
    moduller.forEach((md, i) => {
      const mx = 520 + i * 140;
      const { parca, alt } = modulCiz(gArka, md.tip, mx, m);
      const kablo = el("path", { fill: "none", stroke: md.renk, "stroke-width": 7, "stroke-linecap": "round" }, gKablo);
      const fis = el("g", { class: "ds-fis", tabindex: 0, "data-ad": md.tip }, gUst);
      el("rect", { x: -10, y: 0, width: 20, height: 22, rx: 3, fill: "#f4f4f4", stroke: "#9aa" }, fis);
      el("rect", { x: -4, y: -9, width: 8, height: 10, fill: "#d9a520" }, fis);
      el("rect", { x: -16, y: -16, width: 32, height: 52, fill: "transparent" }, fis);
      const dinlenme = { x: mx - 55, y: 590 };
      uclar.push({ tur: "modul", md, mx, parca, alt, kablo, fis, dinlenme, x: dinlenme.x, y: dinlenme.y, kapi: null });
    });
    // USB
    const usbKablo = el("path", { fill: "none", stroke: "#2d6fd6", "stroke-width": 8, "stroke-linecap": "round" }, gKablo);
    const usbFis = el("g", { class: "ds-fis", tabindex: 0, "data-ad": "usb" }, gUst);
    el("rect", { x: -8, y: -6, width: 12, height: 12, fill: "#c9ccd2", stroke: "#888" }, usbFis);
    el("rect", { x: 4, y: -9, width: 26, height: 18, rx: 3, fill: "#2d6fd6" }, usbFis);
    el("rect", { x: -14, y: -16, width: 50, height: 32, fill: "transparent" }, usbFis);
    const usbEt = el("text", { x: 300, y: 300, "text-anchor": "middle", class: "ds-alt" }, gArka); usbEt.textContent = m.usb;
    const usb = { tur: "usb", kablo: usbKablo, fis: usbFis, dinlenme: { x: 290, y: 470 }, x: 290, y: 470, bagli: false };
    uclar.push(usb);

    function ciz(u) {
      if (u.tur === "usb") {
        u.fis.setAttribute("transform", `translate(${u.x} ${u.y})`);
        u.kablo.setAttribute("d", `M${USB_KART.x} ${USB_KART.y} C${USB_KART.x - 70} ${USB_KART.y} ${u.x + 90} ${u.y} ${u.x + 28} ${u.y}`);
        usbEt.setAttribute("x", (USB_KART.x + u.x) / 2 + 10); usbEt.setAttribute("y", Math.min(USB_KART.y, u.y) - 40);
        return;
      }
      const ust = u.kapi && !KAPILAR[u.kapi].alt;
      u.fis.setAttribute("transform", `translate(${u.x} ${u.y})${ust ? " rotate(180)" : ""}`);
      const ay = ust ? u.y - 22 : u.y + 22;
      const c1 = ust ? `${u.x + (u.x > 590 ? 90 : -90)} ${u.y - 150}` : `${u.x} ${u.y + 70}`;
      const c2 = ust ? `${u.mx + (u.mx > 590 ? 260 : -260)} 560` : `${u.mx} 590`;
      u.kablo.setAttribute("d", `M${u.mx} 646 C${c2} ${c1} ${u.x} ${ay}`);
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
        const k = KAPILAR[no], d = Math.hypot(x - k.x, y - k.y);
        if (d < d0) { d0 = d; en = +no; }
      }
      return en;
    }
    function vurgula(hedef) {
      for (const no in KAPILAR) KAPILAR[no].yuva.setAttribute("stroke", uclar.some((v) => v.kapi == no) ? "#f2c230" : no == hedef ? "#fff" : "transparent");
      svg.querySelector(".ds-lport").setAttribute("stroke", hedef === "laptop" ? "#fff" : usb.bagli ? "#f2c230" : "transparent");
      svg.querySelector(".ds-lport").setAttribute("stroke-width", 3);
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
        u.x = Math.max(20, Math.min(780, p.x + dx)); u.y = Math.max(20, Math.min(640, p.y + dy));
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

    // kod listesi
    const ol = kap.querySelector(".ds-kod ol");
    function kodYaz() {
      const buz = kutu.checked;
      const adimlar = program.filter((a) => !a.buzzer || buz);
      ol.innerHTML = `<li class="ds-k0">🚩 ${m.bayrak}</li><li class="ds-k0">${m.surekli}</li>` + adimlar.map((a) =>
        `<li data-i="${program.indexOf(a)}" class="${a.bekle ? "ds-kb" : a.buzzer ? "ds-kz" : "ds-kl"}">${a.bekle ? `${dil === "en" ? "wait " : ""}${a.bekle} ${m.bekle}` : dil === "en" ? `set ${a.buzzer ? "buzzer" : "LED"} port ${a.kapi} value ${a.deger}` : `${a.buzzer ? "Buzzer" : "LED"} Kapı ${a.kapi} Değeri ${a.deger} Ayarla`}</li>`).join("");
    }
    kutu.addEventListener("change", () => { kodYaz(); if (calisiyor) { durdur(); baslat(); } });
    kodYaz();

    // çalışma
    const durumEl = kap.querySelector(".ds-durum");
    const btn = kap.querySelector(".ds-calistir");
    const sesKutu = kap.querySelector(".ds-ses input");
    let calisiyor = false, zaman = null, osc = null;
    const kapiDurum = {};
    function cikislar() {
      uclar.filter((u) => u.tur === "modul").forEach((u) => {
        const acik = u.kapi && kapiDurum[u.kapi] && kapiDurum[u.kapi].tip === u.md.tip && kapiDurum[u.kapi].deger == 1;
        if (u.md.tip === "led") { u.parca.setAttribute("fill", acik ? "#ff3b3b" : "#7a1c1c"); u.parca.classList.toggle("yanik", !!acik); }
        else { u.parca.classList.toggle("calan", !!acik); sesAyarla(!!acik); }
      });
    }
    function sesAyarla(ac) {
      if (ac && sesKutu.checked) {
        try {
          sesBaglam = sesBaglam || new (window.AudioContext || window.webkitAudioContext)();
          if (!osc) {
            osc = sesBaglam.createOscillator(); const gn = sesBaglam.createGain();
            osc.type = "square"; osc.frequency.value = 2200; gn.gain.value = 0.03;
            osc.connect(gn).connect(sesBaglam.destination); osc.start();
          }
        } catch (e) { /* ses desteklenmiyor */ }
      } else if (osc) { try { osc.stop(); } catch (e) {} osc = null; }
    }
    sesKutu.addEventListener("change", () => { if (!sesKutu.checked) sesAyarla(false); });
    function adimVurgula(i) { ol.querySelectorAll("li").forEach((li) => li.classList.toggle("simdi", li.dataset.i == i)); }
    function baslat() {
      if (!usb.bagli) { guncelle(m.usb_yok); return; }
      calisiyor = true; btn.innerHTML = `■ ${m.durdur}`; btn.classList.add("dur");
      const buz = kutu.checked;
      const adimlar = program.filter((a) => !a.buzzer || buz);
      let i = 0;
      const adim = () => {
        if (!calisiyor) return;
        // bekleme olmayan ardışık blokları hemen çalıştır
        while (true) {
          const a = adimlar[i % adimlar.length];
          adimVurgula(program.indexOf(a));
          i++;
          if (a.bekle) { cikislar(); zaman = setTimeout(adim, a.bekle * 1000); return; }
          kapiDurum[a.kapi] = { tip: a.buzzer ? "buzzer" : "led", deger: a.deger };
        }
      };
      adim(); guncelle();
    }
    function durdur() {
      calisiyor = false; clearTimeout(zaman);
      for (const k in kapiDurum) delete kapiDurum[k];
      cikislar(); adimVurgula(-1); sesAyarla(false);
      btn.innerHTML = `▶ ${m.calistir}`; btn.classList.remove("dur");
    }
    btn.addEventListener("click", () => (calisiyor ? (durdur(), guncelle()) : baslat()));
    kap.querySelector(".ds-sifirla").addEventListener("click", () => {
      durdur();
      uclar.forEach((u) => { u.x = u.dinlenme.x; u.y = u.dinlenme.y; u.kapi = null; u.bagli = false; ciz(u); });
      guncelle();
    });

    function guncelle(mesaj) {
      vurgula(null);
      if (!usb.bagli && calisiyor) durdur();
      if (calisiyor) cikislar();
      const ul = kap.querySelector(".ds-gorev ul");
      const isler = moduller.map((md) => {
        const u = uclar.find((v) => v.md === md);
        return { ok: u.kapi === md.kapi, yazi: `${m[md.tip]} → ${m.kapi} ${md.kapi}` };
      });
      isler.push({ ok: usb.bagli, yazi: m.usb_gorev });
      ul.innerHTML = isler.map((x) => `<li class="${x.ok ? "ok" : ""}">${x.ok ? "✅" : "⬜"} ${x.yazi}</li>`).join("");
      btn.disabled = false;
      let d = mesaj, tur = mesaj ? "uyari" : "";
      if (!d) {
        if (!usb.bagli) { d = isler.every((x, j) => x.ok || j === isler.length - 1) ? m.usb_yok : ""; tur = "uyari"; }
        else if (calisiyor) {
          // kodun kullandığı kapılarla modüllerin kapılarını karşılaştır
          const buz = kutu.checked;
          const sorun = moduller.filter((md) => md.tip === "led" || buz).map((md) => {
            const u = uclar.find((v) => v.md === md);
            if (u.kapi === md.kapi) return null;
            return u.kapi ? m.yanlis(m[md.tip], u.kapi, md.kapi) : m.bos(m[md.tip], md.kapi);
          }).filter(Boolean);
          if (sorun.length) { d = sorun[0]; tur = "uyari"; }
          else if (isler.every((x) => x.ok)) { d = m.tamam; tur = "ok"; }
          else { d = m.calisiyor; }
        } else d = m.hazir;
      }
      durumEl.className = "ds-durum " + tur;
      durumEl.textContent = d || "";
    }
    guncelle();
    aktifler.push({ durdur });
  }

  return { kur };
})();
