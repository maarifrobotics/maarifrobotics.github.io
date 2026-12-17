// ================= MAKEY MAKEY SİMÜLASYONU =================
// Kablolar sürüklenerek nesnelere takılır; nesneye tıklamak "diğer elle dokunmak" demektir.
// Devre tamamlanırsa (EARTH tutuluyor + nesne iletken) Makey Makey bilgisayara tuşa basılmış gibi bilgi gönderir
// ve sahnedeki Scratch kodu çalışır.
const MakeySim = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const M = {
    tr: {
      ipucu: "👆 Kabloların uçlarındaki timsah kıskaçlarını sürükleyip nesnelere takın. Sonra nesneye tıklayarak dokunun.",
      kart: "Makey Makey kartı", usb: "Bilgisayara (USB)", el: "Bu el EARTH kablosunu tutar", sahne: "Scratch sahnesi",
      tus: { yukari: "yukarı ok", asagi: "aşağı ok", sol: "sol ok", sag: "sağ ok", bosluk: "boşluk" },
      bagli_degil: (n) => `${n} nesnesine kablo takılı değil. Önce bir tuş kablosunu bu nesneye takın.`,
      toprak_yok: "Devre tamamlanmadı: EARTH kablosunu tutan bir el yok. Siyah EARTH kablosunu ele (veya EARTH şeridine) takın.",
      yalitkan: (n) => `${n} yalıtkandır; elektrik geçmediği için devre tamamlanmadı ve hiçbir tuşa basılmadı.`,
      basildi: (n, t) => `${n} iletkendir: devre vücudunuz üzerinden tamamlandı ve bilgisayar "${t}" tuşuna basılmış gibi algıladı.`,
      sifirla: "↺ Sıfırla", tablo: "Deney sonuçları", iletken: "İletken", yalitkan_k: "Yalıtkan", denenmedi: "Denenmedi",
      ses: "🔊 Ses", puan: "Puan", kod: "Kod",
    },
    en: {
      ipucu: "👆 Drag the alligator clips at the ends of the cables onto the objects. Then click an object to touch it.",
      kart: "Makey Makey board", usb: "To the computer (USB)", el: "This hand holds the EARTH cable", sahne: "Scratch stage",
      tus: { yukari: "up arrow", asagi: "down arrow", sol: "left arrow", sag: "right arrow", bosluk: "space" },
      bagli_degil: (n) => `No cable is clipped to the ${n}. First clip a key cable onto this object.`,
      toprak_yok: "The circuit is not complete: no hand is holding the EARTH cable. Clip the black EARTH cable onto the hand (or the EARTH strip).",
      yalitkan: (n) => `The ${kucuk(n)} is an insulator; electricity cannot pass, so the circuit is not complete and no key is pressed.`,
      basildi: (n, t) => `The ${kucuk(n)} is a conductor: the circuit was completed through your body and the computer detected the "${t}" key as pressed.`,
      sifirla: "↺ Reset", tablo: "Experiment results", iletken: "Conductor", yalitkan_k: "Insulator", denenmedi: "Not tested",
      ses: "🔊 Sound", puan: "Score", kod: "Code",
    },
  };
  // İngilizce cümle içinde ad küçük harfle başlar (ama "E key", "EARTH strip" gibi adlar bozulmaz)
  const kucuk = (s) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
  const PED = { yukari: [330, 92], sol: [290, 132], sag: [370, 132], asagi: [330, 172], bosluk: [445, 132], tikla: [515, 132] };
  const OK = { yukari: "↑", asagi: "↓", sol: "←", sag: "→" };
  let ses = null;
  const sesBaglam = () => (ses = ses || new (window.AudioContext || window.webkitAudioContext)());

  function el(ad, oz, eb) { const e = document.createElementNS(NS, ad); for (const k in oz) e.setAttribute(k, oz[k]); if (eb) eb.appendChild(e); return e; }
  function yazi(g, x, y, t, oz = {}) { const e = el("text", { x, y, ...oz }, g); e.textContent = t; return e; }

  // ---------- sesler (WebAudio ile üretilir) ----------
  function cal(tur, deger, acik) {
    if (!acik) return;
    try {
      const c = sesBaglam(), t = c.currentTime, g = c.createGain();
      g.connect(c.destination);
      if (tur === "miyav") {
        const o = c.createOscillator(); o.type = "sawtooth"; o.connect(g);
        o.frequency.setValueAtTime(500, t); o.frequency.linearRampToValueAtTime(800, t + 0.15); o.frequency.linearRampToValueAtTime(380, t + 0.45);
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.08, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
        o.start(t); o.stop(t + 0.5);
      } else if (tur === "trampet") {
        const b = c.createBuffer(1, c.sampleRate * 0.2, c.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
        const s = c.createBufferSource(); s.buffer = b; s.connect(g); g.gain.value = 0.25; s.start(t);
      } else if (tur === "bas") {
        const o = c.createOscillator(); o.connect(g);
        o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.3);
        g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        o.start(t); o.stop(t + 0.36);
      } else if (tur === "nota") {
        const o = c.createOscillator(); o.type = "triangle"; o.connect(g);
        o.frequency.value = 440 * Math.pow(2, (deger - 69) / 12);
        g.gain.setValueAtTime(0.2, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        o.start(t); o.stop(t + 0.42);
      } else if (tur === "grunt") {
        const o = c.createOscillator(); o.type = "sawtooth"; o.connect(g);
        o.frequency.setValueAtTime(130, t); o.frequency.linearRampToValueAtTime(90, t + 0.35);
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.12, t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        o.start(t); o.stop(t + 0.42);
      } else if (tur === "cig") {
        const o = c.createOscillator(); o.type = "square"; o.connect(g);
        o.frequency.setValueAtTime(220, t); o.frequency.setValueAtTime(330, t + 0.08);
        g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        o.start(t); o.stop(t + 0.2);
      }
    } catch (e) { /* ses desteklenmiyor */ }
  }

  function kur(kap, spec, dil) {
    const en = dil === "en", m = M[en ? "en" : "tr"];
    const ad = (n) => (en ? n.ad_en : n.ad);
    const H = spec.yukseklik || 520;
    kap.innerHTML = `<div class="ds-ipucu">${m.ipucu}</div>
      <div class="mk-duzen">
        <div class="mk-sol"><svg class="ds-svg mk-svg" viewBox="0 0 900 ${H}" xmlns="${NS}"></svg></div>
        <div class="mk-sag">
          <div class="mk-sahne-ad">${spec.platform ? (en ? `${spec.platform} stage` : `${spec.platform} sahnesi`) : m.sahne}${spec.sahne === "oyun" ? ` · ${m.puan}: <b class="mk-puan">0</b>` : ""}</div>
          <div class="mk-sahne"><div class="mk-elma" hidden>🍎</div><div class="mk-kedi"><span class="mk-govde">🐱</span><div class="mk-balon" hidden></div></div></div>
          ${spec.tablo ? `<div class="mk-tablo"><b>${m.tablo}</b><ul></ul></div>` : ""}
        </div>
      </div>
      <div class="ds-cubuk"><button type="button" class="ds-sifirla">${m.sifirla}</button>
        <label class="ds-ses"><input type="checkbox" checked> ${m.ses}</label>
        <div class="ds-durum" role="status"></div></div>
      ${spec.kod ? `<div class="ds-kod"><b>${m.kod}</b><div class="ds-sb"></div></div>` : ""}`;
    const svg = kap.querySelector("svg");
    const gArka = el("g", {}, svg), gKablo = el("g", {}, svg), gUst = el("g", {}, svg);
    const durum = kap.querySelector(".ds-durum");
    const sesAcik = () => kap.querySelector(".ds-ses input").checked;
    const durumYaz = (t, tur = "") => { durum.textContent = t; durum.className = "ds-durum " + tur; };

    // ---------- kart ----------
    el("path", { d: "M40 150 C120 150 160 150 250 150", stroke: "#2d6fd6", "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, gArka);
    yazi(gArka, 40, 138, m.usb, { class: "ds-alt" });
    el("rect", { x: 250, y: 40, width: 310, height: 200, rx: 22, fill: "#d62f2f", stroke: "#8f1c1c", "stroke-width": 4 }, gArka);
    yazi(gArka, 405, 30, m.kart, { "text-anchor": "middle", class: "ds-et", fill: "#8f1c1c" });
    for (const k of ["yukari", "sol", "sag", "asagi"]) {
      const [x, y] = PED[k];
      el("circle", { cx: x, cy: y, r: 19, fill: "#fff", stroke: "#8f1c1c", "stroke-width": 2 }, gArka);
      yazi(gArka, x, y + 8, OK[k], { "text-anchor": "middle", "font-size": 22, "font-weight": 900, fill: "#d62f2f" });
    }
    for (const [k, t] of [["bosluk", "SPACE"], ["tikla", "CLICK"]]) {
      const [x, y] = PED[k];
      el("circle", { cx: x, cy: y, r: 30, fill: "#fff", stroke: "#8f1c1c", "stroke-width": 2 }, gArka);
      yazi(gArka, x, y + 5, t, { "text-anchor": "middle", "font-size": 14, "font-weight": 900, fill: "#d62f2f" });
    }
    el("rect", { x: 300, y: 204, width: 210, height: 24, rx: 5, fill: "#fff" }, gArka);
    yazi(gArka, 405, 221, "EARTH", { "text-anchor": "middle", "font-size": 14, "font-weight": 900, fill: "#d62f2f" });
    const EARTH = [405, 216];

    // ---------- el ----------
    const elNokta = spec.el ? { x: spec.el[0], y: spec.el[1] } : null;
    if (elNokta) {
      yazi(gArka, elNokta.x, elNokta.y + 10, "✋", { "text-anchor": "middle", "font-size": 54 });
      yazi(gArka, elNokta.x, elNokta.y + 44, m.el, { "text-anchor": "middle", class: "ds-alt" });
    }

    // ---------- nesneler ----------
    if (spec.kagit) el("rect", { x: spec.kagit[0], y: spec.kagit[1], width: spec.kagit[2], height: spec.kagit[3], rx: 6, fill: "#fff", stroke: "#cbd5e1", "stroke-width": 2 }, gArka);
    if (spec.karton) el("rect", { x: spec.karton[0], y: spec.karton[1], width: spec.karton[2], height: spec.karton[3], rx: 18, fill: "#c9a06b", stroke: "#8a6a3c", "stroke-width": 3 }, gArka);
    const nesneler = spec.nesneler.map((n) => {
      const g = el("g", { class: "mk-nesne", tabindex: 0, role: "button" }, gArka);
      if (n.cizim === "folyo") el("rect", { x: n.x - 32, y: n.y - 26, width: 64, height: 52, rx: 8, fill: "#d9dde3", stroke: "#8a929c", "stroke-width": 2 }, g);
      else if (n.cizim === "serit") el("rect", { x: n.x - 22, y: n.y - 90, width: 44, height: 180, rx: 8, fill: "#d9dde3", stroke: "#8a929c", "stroke-width": 2 }, g);
      else if (n.cizim === "grafit") {
        el("rect", { x: n.x - 27, y: n.y - 38, width: 54, height: 76, rx: 6, fill: "#5b6270", stroke: "#3a3f48", "stroke-width": 2 }, g);
        el("path", { d: `M${n.x - 21} ${n.y - 28} l42 10 M${n.x - 21} ${n.y - 12} l42 10 M${n.x - 21} ${n.y + 4} l42 10 M${n.x - 21} ${n.y + 20} l42 8`, stroke: "#8b93a1", "stroke-width": 2 }, g);
      }
      else if (n.cizim === "hamur") el("ellipse", { cx: n.x, cy: n.y, rx: 42, ry: 28, fill: n.renk, stroke: "rgba(0,0,0,.35)", "stroke-width": 2 }, g);
      else el("rect", { x: n.x - 40, y: n.y - 34, width: 80, height: 68, rx: 12, fill: "#fff", stroke: "#cfd6df", "stroke-width": 2 }, g);
      if (n.simge) yazi(g, n.x, n.y + 12, n.simge, { "text-anchor": "middle", "font-size": n.cizim === "folyo" ? 28 : 34, "font-weight": 900, fill: n.cizim === "grafit" ? "#fff" : "#4b5563" });
      yazi(g, n.x, n.y + (n.cizim === "serit" ? 110 : n.cizim === "hamur" ? 46 : n.cizim === "grafit" ? 58 : 54), ad(n), { "text-anchor": "middle", class: "ds-alt" });
      return { ...n, g };
    });

    // ---------- kablolar ----------
    const kablolar = spec.kablolar.map((k, i) => {
      const bas = k.tus === "earth" ? EARTH : PED[k.tus];
      const yol = el("path", { fill: "none", stroke: k.renk, "stroke-width": 6, "stroke-linecap": "round", "pointer-events": "none" }, gKablo);
      const kiskac = el("g", { class: "ds-fis", tabindex: 0 }, gUst);
      el("rect", { x: -16, y: -7, width: 32, height: 14, rx: 4, fill: "#b9bec6", stroke: "#6b7280" }, kiskac);
      el("path", { d: "M16 -5 L24 0 L16 5", fill: "#6b7280" }, kiskac);
      el("rect", { x: -22, y: -18, width: 50, height: 36, fill: "transparent" }, kiskac);
      const dinlenme = { x: k.x, y: k.y };
      return { ...k, bas, yol, kiskac, dinlenme, x: k.x, y: k.y, hedef: null };
    });
    const hedefler = () => [...nesneler.map((n) => ({ id: n.id, x: n.x, y: n.y })), ...(elNokta ? [{ id: "el", x: elNokta.x, y: elNokta.y }] : [])];
    function ciz(k) {
      k.kiskac.setAttribute("transform", `translate(${k.x} ${k.y})`);
      const [bx, by] = k.bas;
      k.yol.setAttribute("d", `M${bx} ${by} C${bx} ${by + 120} ${k.x - 60} ${k.y} ${k.x - 16} ${k.y}`);
    }
    const nokta = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    kablolar.forEach((k) => {
      ciz(k);
      let sur = false, dx = 0, dy = 0;
      k.kiskac.addEventListener("pointerdown", (e) => {
        e.preventDefault(); sur = true; gUst.appendChild(k.kiskac);
        try { k.kiskac.setPointerCapture(e.pointerId); } catch (x) {}
        const p = nokta(e); dx = k.x - p.x; dy = k.y - p.y; k.hedef = null;
      });
      k.kiskac.addEventListener("pointermove", (e) => {
        if (!sur) return; const p = nokta(e);
        k.x = Math.max(20, Math.min(880, p.x + dx)); k.y = Math.max(20, Math.min(H - 20, p.y + dy)); ciz(k);
      });
      const birak = () => {
        if (!sur) return; sur = false;
        const izinli = (h) => (k.tus === "earth" ? h.id === "el" || h.id === spec.earthNesne : h.id !== "el" && h.id !== spec.earthNesne);
        let en = null, d0 = 60;
        for (const h of hedefler().filter(izinli)) { const d = Math.hypot(h.x - k.x, h.y - k.y); if (d < d0) { d0 = d; en = h; } }
        if (en) {
          const ayni = kablolar.filter((o) => o !== k && o.hedef === en.id).length;
          k.hedef = en.id; k.x = en.x - 30 - ayni * 8; k.y = en.y - 30 + ayni * 14;
        }
        ciz(k);
      };
      k.kiskac.addEventListener("pointerup", birak);
      k.kiskac.addEventListener("pointercancel", birak);
    });

    // ---------- sahne ----------
    const sahne = kap.querySelector(".mk-sahne"), kedi = kap.querySelector(".mk-kedi"), balon = kap.querySelector(".mk-balon"), elma = kap.querySelector(".mk-elma");
    let kx = 30, ky = 60, puan = 0, balonZaman = null, kostum = 0;
    const kediCiz = () => { kedi.style.left = kx + "%"; kedi.style.top = ky + "%"; };
    const de = (t, sn) => { balon.hidden = false; balon.textContent = t; clearTimeout(balonZaman); balonZaman = setTimeout(() => (balon.hidden = true), (sn || 2) * 1000); };
    let ex = 75, ey = 25;
    const elmaYerlestir = () => { ex = 10 + Math.random() * 75; ey = 10 + Math.random() * 65; elma.style.left = ex + "%"; elma.style.top = ey + "%"; };
    if (spec.sahne === "oyun") { elma.hidden = false; elmaYerlestir(); kx = 10; ky = 70; }
    kediCiz();
    // koddaki bloklar sırayla: Scratch bloklarında sb-blok, yatay bloklarda her satırdaki .kb (numara sırasıyla)
    const kodBloklari = () => spec.kod && spec.kod.tip === "yatay"
      ? [...kap.querySelectorAll(".ds-sb svg")].flatMap((sv) => [...sv.querySelectorAll(".kb")].sort((a, b) => a.dataset.i - b.dataset.i))
      : [...kap.querySelectorAll(".ds-sb g.sb-blok")];
    const vurgula = (liste) => {
      const bl = kodBloklari();
      liste.forEach((i) => bl[i] && bl[i].classList.add("ds-aktif"));
      setTimeout(() => liste.forEach((i) => bl[i] && bl[i].classList.remove("ds-aktif")), 700);
    };
    function calistir(tus) {
      const adimlar = (spec.program || {})[tus];
      if (!adimlar) return;
      if (spec.vurgu && spec.vurgu[tus]) vurgula(spec.vurgu[tus]);
      kedi.classList.remove("mk-zipla"); void kedi.offsetWidth; kedi.classList.add("mk-zipla");
      for (const [t, a, b] of adimlar) {
        if (t === "de") de(a, b);
        else if (t === "ses") cal(a === "grunt" ? "grunt" : "miyav", 0, sesAcik());
        else if (t === "davul") cal(a, 0, sesAcik());
        else if (t === "nota") cal("nota", a, sesAcik());
        else if (t === "x") { kx = Math.max(0, Math.min(88, kx + a)); kediCiz(); }
        else if (t === "y") { ky = Math.max(0, Math.min(78, ky - a)); kediCiz(); }
        else if (t === "kostum") { kostum = 1 - kostum; kedi.querySelector(".mk-govde").style.transform = kostum ? "scaleX(-1)" : ""; }
      }
      if (spec.sahne === "oyun" && Math.hypot(ex - kx, ey - ky) < 12) {
        puan++; kap.querySelector(".mk-puan").textContent = puan; de("Nefis bir elma!", 1.5); cal("cig", 0, sesAcik()); elmaYerlestir();
      }
    }

    // ---------- dokunma ----------
    const sonuc = {};
    const tablo = kap.querySelector(".mk-tablo ul");
    const tabloYaz = () => {
      if (!tablo) return;
      tablo.innerHTML = nesneler.map((n) => `<li class="${sonuc[n.id] === undefined ? "" : sonuc[n.id] ? "ok" : "yok"}">${n.simge || ""} ${ad(n)}: <b>${sonuc[n.id] === undefined ? m.denenmedi : sonuc[n.id] ? m.iletken : m.yalitkan_k}</b></li>`).join("");
    };
    tabloYaz();
    const toprakVar = () => kablolar.some((k) => k.tus === "earth" && (k.hedef === "el" || (spec.earthNesne && k.hedef === spec.earthNesne)));
    nesneler.forEach((n) => {
      const dokun = (e) => {
        e.preventDefault();
        n.g.classList.remove("mk-dokun"); void n.g.getBBox(); n.g.classList.add("mk-dokun");
        if (n.id === spec.earthNesne) return;
        const bagli = kablolar.filter((k) => k.hedef === n.id && k.tus !== "earth");
        if (!bagli.length) { durumYaz(m.bagli_degil(en ? kucuk(ad(n)) : ad(n)), "uyari"); return; }
        if (!toprakVar()) { durumYaz(m.toprak_yok, "uyari"); return; }
        sonuc[n.id] = !!n.iletken; tabloYaz();
        if (!n.iletken) { durumYaz(m.yalitkan(ad(n)), "uyari"); return; }
        bagli.forEach((k) => calistir(k.tus));
        durumYaz(m.basildi(ad(n), bagli.map((k) => m.tus[k.tus]).join(", ")), "ok");
      };
      n.g.addEventListener("pointerdown", dokun);
      n.g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") dokun(e); });
    });

    kap.querySelector(".ds-sifirla").addEventListener("click", () => {
      kablolar.forEach((k) => { k.x = k.dinlenme.x; k.y = k.dinlenme.y; k.hedef = null; ciz(k); });
      for (const k in sonuc) delete sonuc[k];
      tabloYaz(); puan = 0; if (kap.querySelector(".mk-puan")) kap.querySelector(".mk-puan").textContent = 0;
      kx = spec.sahne === "oyun" ? 10 : 30; ky = spec.sahne === "oyun" ? 70 : 60; kediCiz(); durumYaz("");
    });

    if (spec.kod && spec.kod.tip === "yatay" && typeof KodBloklari !== "undefined") {
      const sb = kap.querySelector(".ds-sb");
      sb.innerHTML = `<div class="kod-satirlar">${spec.kod.satirlar.map((x) => KodBloklari.ciz(x, dil)).join("")}</div>`;
      KodBloklari.bagla(sb);
    } else if (spec.kod && typeof PinooBloklari !== "undefined") {
      const sb = kap.querySelector(".ds-sb");
      PinooBloklari.ciz(sb, spec.kod, dil, { numarasiz: true });
      if (typeof KodBloklari !== "undefined") KodBloklari.bagla(sb);
    }
  }
  return { kur };
})();
