// ================= WEB KODLARINI ÇALIŞTIRMA (HTML, CSS, JavaScript, p5.js) =================
// Her HTML penceresi bir "proje" başlatır; ardından gelen CSS ve JavaScript pencereleri bu
// projeye eklenir. Çalıştır'a basınca kod, korumalı bir çerçevede (iframe) önizlenir ve
// console.log çıktıları altta gösterilir.
const WebCalistir = (() => {
  const YAZI = {
    tr: { calistir: "Çalıştır", onizle: "Önizle", kapat: "Kapat", konsol: "Konsol", yenile: "↺ Yeniden", bos: "(konsola bir şey yazılmadı)",
      not_css: "Bu stil, sayfadaki önceki HTML koduna uygulanarak gösterilir.", not_js: "Bu kod, sayfadaki önceki HTML koduyla birlikte çalıştırılır.",
      not_p5: "p5.js kütüphanesiyle tuval üzerinde çalışır.", not_kamera: "Kamera izni istenirse izin verin.", not_foto: "Kendi fotoğrafınızı seçin:", not_onkod: "Bu parça, fotoğrafı yükleyip çizen hazır bir başlangıç koduyla birlikte çalıştırılır." },
    en: { calistir: "Run", onizle: "Preview", kapat: "Close", konsol: "Console", yenile: "↺ Rerun", bos: "(nothing was written to the console)",
      not_css: "This style is shown applied to the earlier HTML code on the page.", not_js: "This code runs together with the earlier HTML code on the page.",
      not_p5: "Runs on a canvas with the p5.js library.", not_kamera: "Allow camera access if asked.", not_foto: "Choose your own photo:", not_onkod: "This snippet runs together with ready-made starter code that loads and draws the photo." },
  };
  const P5 = new URL("assets/vendor/p5.min.js", location.href).href;
  const ML5 = "https://unpkg.com/ml5@0.12.2/dist/ml5.min.js";
  // Varsayılan örnek fotoğraf: renkli bir desen (loadImage("foto.jpg") için)
  const ORNEK_FOTO = (() => {
    try {
      const c = document.createElement("canvas"); c.width = 320; c.height = 240; const g = c.getContext("2d");
      const gr = g.createLinearGradient(0, 0, 320, 240); gr.addColorStop(0, "#ffb347"); gr.addColorStop(0.5, "#ff5e62"); gr.addColorStop(1, "#4facfe");
      g.fillStyle = gr; g.fillRect(0, 0, 320, 240);
      g.fillStyle = "#2e9e4f"; g.fillRect(0, 170, 320, 70);
      g.fillStyle = "#fff6a3"; g.beginPath(); g.arc(250, 60, 32, 0, 7); g.fill();
      g.fillStyle = "#7b4a26"; g.fillRect(70, 110, 18, 70); g.fillStyle = "#1f7a3a"; g.beginPath(); g.arc(79, 100, 40, 0, 7); g.fill();
      g.fillStyle = "#fff"; g.fillRect(150, 120, 70, 55); g.fillStyle = "#d32f2f"; g.beginPath(); g.moveTo(140, 122); g.lineTo(185, 85); g.lineTo(230, 122); g.fill();
      return c.toDataURL("image/jpeg", 0.85);
    } catch (e) { return ""; }
  })();

  const konsolKoprusu = (id) => `<script>(function(){var g=function(t,a){try{parent.postMessage({webcalistir:${JSON.stringify(id)},tur:t,metin:[].map.call(a,function(x){try{return typeof x==="object"?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(" ")},"*")}catch(e){}};
["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){g(k,arguments);o&&o.apply(console,arguments)}});
window.addEventListener("error",function(e){g("error",[e.message+(e.lineno?" (satır "+e.lineno+")":"")])});
window.addEventListener("unhandledrejection",function(e){g("error",[String(e.reason&&e.reason.message||e.reason)])});
window.alert=function(m){g("info",["alert: "+m])};})();<\/script>`;

  function belge(grup, pencere, id) {
    const dil = pencere.dataset.dil, kod = pencere.dataset.kod || "";
    const html = grup ? grup.html : "";
    let css = [], js = [];
    if (grup) {
      const sira = grup.uyeler.indexOf(pencere);
      grup.uyeler.forEach((u, i) => {
        if (u.dataset.dil === "css" && (dil !== "css" || i <= sira)) css.push(u.dataset.kod);
        if ((u.dataset.dil === "js" || u.dataset.dil === "p5") && (dil === "html" || u === pencere)) js.push(u.dataset.kod);
      });
    }
    if (dil === "css" && !grup) return null;
    if (!grup && (dil === "js" || dil === "p5")) js = [...(pencere._onceki || []).map((x) => x.dataset.kod), kod];
    // hazır başlangıç kodu (data-onkod): parça kod /*KOD*/ yerine ya da sonuna eklenerek çalıştırılır
    if (!grup && pencere.dataset.onkod) { const ok = pencere.dataset.onkod; js = [ok.includes("/*KOD*/") ? ok.replace("/*KOD*/", kod) : ok + "\n" + kod]; }
    const p5 = dil === "p5" || js.some((k) => /\b(createCanvas|setup\s*\(\)|draw\s*\(\))/.test(k));
    const ml5 = /ml5\./.test(js.join("\n") + kod) || /ml5/.test(html);
    let govde = dil === "html" ? kod : html;
    // JavaScript'in aradığı ama sayfada olmayan öğeler için basit yer tutucular
    const tumJs = js.join("\n");
    for (const m of tumJs.matchAll(/getElementById\(\s*["']([\w-]+)["']\s*\)/g)) {
      const k = m[1];
      if (new RegExp(`id=["']${k}["']`).test(govde)) continue;
      govde += /btn|dugme|button|gonder|buton/i.test(k) ? `<button id="${k}">${k}</button>` : /kutu|giris|input|ad$|yas$/i.test(k) ? `<input id="${k}" placeholder="${k}">` : /^h\d|baslik|title/i.test(k) ? `<h1 id="${k}">${k}</h1>` : `<div id="${k}"></div>`;
    }
    // dış dosya bağlantılarını kaldır (style.css, kod.js): içerik zaten ekleniyor
    govde = govde.replace(/<link[^>]+href="[^"]*\.css"[^>]*>/gi, "").replace(/<script[^>]+src="(?!https?:)[^"]*"[^>]*>\s*<\/script>/gi, "");
    const ek = `${konsolKoprusu(id)}${css.length ? `<style>${css.join("\n")}</style>` : ""}${p5 ? `<script src="${P5}"><\/script>` : ""}${ml5 && !/ml5\.min\.js/.test(govde) ? `<script src="${ML5}"><\/script>` : ""}
      <script>window.__ORNEK_FOTO=${JSON.stringify(ORNEK_FOTO)};${p5 ? `window.addEventListener("load",function(){if(window.p5&&window.loadImage===undefined){}});` : ""}<\/script>`;
    const jsBlok = js.map((k) => `<script>${p5 ? k.replace(/loadImage\(\s*["'][^"']+\.(jpe?g|png)["']/g, "loadImage(window.__ORNEK_FOTO") : k}\n<\/script>`).join("");
    if (/<head[^>]*>/i.test(govde)) govde = govde.replace(/<head[^>]*>/i, (m) => m + ek);
    else govde = ek + govde;
    if (/<\/body>/i.test(govde)) govde = govde.replace(/<\/body>/i, jsBlok + "</body>");
    else govde += jsBlok;
    if (!/<meta charset/i.test(govde)) govde = `<meta charset="utf-8">` + govde;
    if (p5 && !/<style/i.test(govde)) govde = govde.replace(/(<\/head>|$)/i, `<style>body{margin:0;font-family:sans-serif}</style>$1`);
    return govde;
  }

  let sayac = 0;
  function bagla(kok, dil) {
    if (document.documentElement.classList.contains("yazdir")) return;
    const T = YAZI[dil === "en" ? "en" : "tr"];
    const pencereler = [...kok.querySelectorAll(".kodpencere.web")];
    // grupları kur
    let grup = null;
    pencereler.forEach((p) => {
      const d = p.dataset.dil;
      if (d === "html" && /<(body|!DOCTYPE|html|div|p|h\d|button|label|input|section|main|ul)\b/i.test(p.dataset.kod)) { grup = { html: p.dataset.kod, uyeler: [p] }; p._grup = grup; }
      else if (grup && d !== "json" && d !== "md") { grup.uyeler.push(p); p._grup = grup; }
    });
    // Grubu olmayan JS/p5 parçaları: önceki pencerede tanımlanan adları kullanıyorsa o pencereler de çalıştırılır
    const tanimlar = (k) => new Set([...k.matchAll(/\b(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g)].map((m) => m[1]));
    const tekil = pencereler.filter((p) => !p._grup && (p.dataset.dil === "js" || p.dataset.dil === "p5"));
    tekil.forEach((p, i) => {
      const kendi = tanimlar(p.dataset.kod), onceki = [];
      const kullanilan = new Set(p.dataset.kod.match(/[A-Za-z_$][\w$]*/g) || []);
      for (let j = 0; j < i; j++) {
        const q = tekil[j];
        if (q.dataset.dil !== p.dataset.dil) continue;
        const ad = [...tanimlar(q.dataset.kod)].filter((x) => !kendi.has(x));
        const p5Taban = p.dataset.dil === "p5" && !/function\s+setup\s*\(/.test(p.dataset.kod) && /function\s+setup\s*\(/.test(q.dataset.kod);
        if (ad.some((x) => kullanilan.has(x)) || p5Taban) onceki.push(q);
      }
      p._onceki = onceki;
    });
    pencereler.forEach((p) => {
      if (p.dataset.webBagli) return; p.dataset.webBagli = "1";
      const d = p.dataset.dil;
      if (d === "json" || d === "md") return;
      if (d === "html" && !/<(body|!DOCTYPE|html|div|p|h\d|button|label|input|section|main|ul|header)\b/i.test(p.dataset.kod)) return;
      if (d === "css" && !p._grup) return;
      // p5 parçası: ne kendi setup/draw/olay fonksiyonu var ne de çalıştırılabilecek taban çizim
      if (d === "p5" && !p.dataset.onkod && !/function\s+(setup|draw|preload|mousePressed|keyPressed|mouseMoved)\s*\(/.test(p.dataset.kod)) return;
      // sayfasız JS parçası: dış kütüphane, donanım (seri port), mikrofon ya da modül gerektiriyorsa önizleme anlamsız
      // sayfası olmayan DOM parçası: aradığı öğe yok, çalıştırmak hata verir
      if (d === "js" && !p._grup && !(p._onceki || []).length && /querySelector|getElementById|\bform\.addEventListener/.test(p.dataset.kod)) return;
      if (d === "js" && !p._grup && /tmImage\.|navigator\.serial|^\s*import\s|SpeechRecognition|Landmarker|\byazici\b|\bgonder\(|\bport\.(writable|readable)/m.test(p.dataset.kod + "\n" + (p._onceki || []).map((x) => x.dataset.kod).join("\n"))) return;
      const btn = document.createElement("button"); btn.className = "kb-calistir kb-web"; btn.type = "button"; btn.textContent = "▶ " + (d === "html" || d === "css" ? T.onizle : T.calistir);
      p.querySelector(".kodbtn").prepend(btn);
      const alan = document.createElement("div"); alan.className = "webonizle"; alan.hidden = true; p.appendChild(alan);
      const id = "w" + ++sayac;
      let iframe, konsol;
      const calistir = () => {
        const html = belge(p._grup, p, id);
        if (!html) return;
        alan.hidden = false;
        const not = (p.dataset.onkod ? T.not_onkod + " " : "") + (d === "css" ? T.not_css : (d === "js" && p._grup && p._grup.uyeler[0] !== p) ? T.not_js : d === "p5" ? T.not_p5 + (/createCapture/.test(p.dataset.kod) ? " " + T.not_kamera : "") : "");
        const foto = /loadImage\(/.test(p.dataset.kod + (p.dataset.onkod || ""));
        alan.innerHTML = `<div class="wo-ust"><span>${not}</span>${foto ? `<label class="wo-foto">${T.not_foto} <input type="file" accept="image/*"></label>` : ""}<button type="button" class="wo-yenile">${T.yenile}</button></div>
          <iframe class="wo-cerceve" sandbox="allow-scripts allow-modals allow-forms" allow="camera; microphone; serial" title="${T.onizle}"></iframe>
          <div class="wo-konsol"><div class="wo-konsol-bas">${T.konsol}</div><pre>${T.bos}</pre></div>`;
        iframe = alan.querySelector("iframe"); konsol = alan.querySelector("pre"); konsol.dataset.bos = "1";
        iframe.srcdoc = html;
        alan.querySelector(".wo-yenile").onclick = calistir;
        const fi = alan.querySelector(".wo-foto input");
        if (fi) fi.onchange = () => {
          const f = fi.files[0]; if (!f) return;
          const r = new FileReader(); r.onload = () => { konsol.textContent = T.bos; konsol.dataset.bos = "1"; iframe.srcdoc = html.replace(/window\.__ORNEK_FOTO=("[^"]*"|'[^']*')/, "window.__ORNEK_FOTO=" + JSON.stringify(r.result)); }; r.readAsDataURL(f);
        };
        btn.textContent = "✕ " + T.kapat;
      };
      btn.addEventListener("click", () => {
        if (!alan.hidden) { alan.hidden = true; alan.innerHTML = ""; btn.textContent = "▶ " + (d === "html" || d === "css" ? T.onizle : T.calistir); return; }
        calistir();
      });
      window.addEventListener("message", (e) => {
        if (!e.data || e.data.webcalistir !== id || !konsol) return;
        if (konsol.dataset.bos) { konsol.textContent = ""; delete konsol.dataset.bos; }
        const satir = document.createElement("div"); satir.className = "wo-" + e.data.tur; satir.textContent = e.data.metin;
        konsol.appendChild(satir); konsol.scrollTop = konsol.scrollHeight;
      });
    });
  }
  return { bagla };
})();
