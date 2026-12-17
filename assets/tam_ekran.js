// ================= TAM EKRAN (kod pencereleri ve simülasyonlar) =================
// bagla(kok, t): kod pencerelerine, blok kodlarına ve simülasyonlara "Tam ekran" düğmesi ekler.
// Öğretmen dersi akıllı tahtada / projeksiyonda anlatırken içeriği tüm ekranda, büyük yazıyla gösterebilir.
// Tam ekranda sağ altta A− / A+ (yazıyı küçült / büyüt) ve Çık düğmeleri olur; Esc ile de çıkılır.
// Tarayıcı tam ekranı desteklemiyorsa (ör. iPhone) içerik sayfanın üstüne tam pencere olarak açılır.
const TamEkran = (() => {
  // Tam ekran düğmesi eklenecek alanlar
  const HEDEF = ".kodpencere, .kodalan, figure.sbalan, figure.simalan";
  const destek = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const tamEleman = () => document.fullscreenElement || document.webkitFullscreenElement || null;
  let acik = null, metin = (k) => k;

  // Kod penceresi: alt öğeler CSS zoom ile büyütülür (yazı büyür, kod yeniden dizilir).
  // Simülasyonlar: içerik sayfadaki genişliğiyle bir sahneye konur ve transform ile ekrana sığacak kadar büyütülür;
  // böylece düzen sayfadakiyle aynı kalır, sürükle-bırak gibi etkileşimler de doğru çalışır.
  let gozlemci = null;
  function olcekYaz(el, z) {
    z = Math.max(0.5, Math.min(4, z));
    el.dataset.teOlcek = z;
    el.style.setProperty("--te-olcek", z.toFixed(3));
    const sahne = el.querySelector(":scope > .te-kutu > .te-sahne");
    if (sahne) boyutla(el);
  }
  // ölçeklenen sahnenin kapladığı yeri kutuya yazar (transform düzeni etkilemez)
  function boyutla(el) {
    const kutu = el.querySelector(":scope > .te-kutu"), sahne = kutu.firstElementChild, z = +el.dataset.teOlcek || 1;
    kutu.style.width = sahne.offsetWidth * z + "px";
    kutu.style.height = sahne.offsetHeight * z + "px";
  }
  // İçeriği ekrana sığacak en büyük boyuta getirir
  function sigdir(el) {
    const W = el.clientWidth, H = el.clientHeight;
    const pre = el.querySelector(":scope > .kodblok");
    if (pre) {
      // kod penceresinde yalnızca kodun genişliği ölçülür (uzun kod aşağı kaydırılabilir)
      olcekYaz(el, 1);
      const z = Math.min((W - 24) / (pre.querySelector("code").getBoundingClientRect().width + 44), 2.2);
      olcekYaz(el, Math.max(z, 1.25));
      return;
    }
    const sahne = el.querySelector(":scope > .te-kutu > .te-sahne");
    if (!sahne) return;
    const gW = W - 56, gH = H - 110;
    const genFit = gW / sahne.offsetWidth, hepsi = Math.min(genFit, gH / sahne.offsetHeight);
    // uzun simülasyonlarda her şeyi sığdırmak çizimi çok küçültür: o zaman ana çizim (en büyük svg/canvas) ekranı doldursun,
    // altındaki paneller kaydırılarak görülsün
    const z0 = +el.dataset.teOlcek || 1;
    const ana = [...sahne.querySelectorAll("svg, canvas, img")].map((x) => x.getBoundingClientRect())
      .reduce((a, r) => (r.width * r.height > a.width * a.height ? r : a), { width: 0, height: 0 });
    const cizim = ana.height ? Math.min(genFit, gH / (ana.height / z0)) : hepsi;
    const z = !el.classList.contains("simalan") || hepsi >= cizim * 0.8 ? hepsi : cizim;
    olcekYaz(el, Math.max(0.6, Math.min(z, 3)));
  }
  // simülasyonun öğelerini ölçeklenecek sahneye taşır / geri koyar
  function sahneKur(el, gen) {
    if (el.classList.contains("kodpencere")) return;
    const kutu = document.createElement("div"); kutu.className = "te-kutu";
    const sahne = document.createElement("div"); sahne.className = "te-sahne";
    sahne.style.maxWidth = gen + "px";
    // devre simülasyonu tam ekranda iki sütun olur (solda devre, sağda paneller): daha geniş dizilir
    if (el.querySelector(".devresim")) sahne.style.width = sahne.style.maxWidth = Math.max(gen, 1000) + "px";
    [...el.childNodes].filter((c) => !(c.classList && (c.classList.contains("te-dugme") || c.classList.contains("te-arac")))).forEach((c) => sahne.appendChild(c));
    kutu.appendChild(sahne); el.insertBefore(kutu, el.firstChild);
    // içerik büyüyüp küçülünce (ör. panel açılınca) kutu da güncellensin
    if (window.ResizeObserver) { gozlemci = new ResizeObserver(() => acik === el && boyutla(el)); gozlemci.observe(sahne); }
  }
  function sahneKaldir(el) {
    if (gozlemci) { gozlemci.disconnect(); gozlemci = null; }
    const kutu = el.querySelector(":scope > .te-kutu"); if (!kutu) return;
    [...kutu.firstElementChild.childNodes].forEach((c) => el.insertBefore(c, kutu));
    kutu.remove();
  }

  function aracCubugu(el) {
    let a = el.querySelector(":scope > .te-arac");
    if (a) return a;
    a = document.createElement("div"); a.className = "te-arac";
    a.innerHTML = `<button type="button" class="te-kucult" title="${metin("te_kucult")}" aria-label="${metin("te_kucult")}">A−</button>` +
      `<button type="button" class="te-buyut" title="${metin("te_buyut")}" aria-label="${metin("te_buyut")}">A+</button>` +
      `<button type="button" class="te-cik">✕ ${metin("te_cik")} <small>Esc</small></button>`;
    a.querySelector(".te-kucult").onclick = (e) => { e.stopPropagation(); olcekYaz(el, +el.dataset.teOlcek / 1.15); };
    a.querySelector(".te-buyut").onclick = (e) => { e.stopPropagation(); olcekYaz(el, +el.dataset.teOlcek * 1.15); };
    a.querySelector(".te-cik").onclick = (e) => { e.stopPropagation(); kapat(); };
    el.appendChild(a);
    return a;
  }

  function hazirla(el, gen) {
    acik = el;
    sahneKur(el, gen);
    el.classList.add("te-acik");
    document.documentElement.classList.add("te-var");
    aracCubugu(el);
    const d = el.querySelector(".te-dugme"); if (d) { d.classList.add("te-aktif"); d.setAttribute("aria-pressed", "true"); d.querySelector(".te-yazi").textContent = metin("te_cik"); }
    // düzen oturduktan sonra ölç
    requestAnimationFrame(() => requestAnimationFrame(() => sigdir(el)));
  }
  function temizle() {
    const el = acik; if (!el) return;
    acik = null;
    el.classList.remove("te-acik", "te-yedek");
    sahneKaldir(el);
    document.documentElement.classList.remove("te-var");
    el.style.removeProperty("--te-olcek");
    const a = el.querySelector(":scope > .te-arac"); if (a) a.remove();
    const d = el.querySelector(".te-dugme"); if (d) { d.classList.remove("te-aktif"); d.setAttribute("aria-pressed", "false"); d.querySelector(".te-yazi").textContent = metin("tam_ekran"); }
    // blok açıklama balonu kapansın
    document.querySelectorAll(".kb-ipucu").forEach((x) => { x.style.display = "none"; document.body.appendChild(x); });
  }

  async function ac(el) {
    if (acik) await kapat();
    // sayfadaki iç genişlik: simülasyon tam ekranda da bu genişlikte dizilip büyütülür
    const st = getComputedStyle(el);
    const gen = Math.max(320, el.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight));
    if (destek()) {
      try {
        if (el.requestFullscreen) await el.requestFullscreen({ navigationUI: "hide" });
        else el.webkitRequestFullscreen();
        hazirla(el, gen);
        return;
      } catch (e) { /* tarayıcı izin vermezse sayfa içi tam pencereye geç */ }
    }
    el.classList.add("te-yedek");
    hazirla(el, gen);
  }
  async function kapat() {
    if (tamEleman()) {
      try { await (document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen()); } catch (e) {}
    }
    temizle();
  }

  // Esc ile tarayıcı tam ekranı kapanınca (veya başka bir yoldan çıkılınca) temizle
  const degisti = () => { if (acik && tamEleman() !== acik && !acik.classList.contains("te-yedek")) temizle(); };
  document.addEventListener("fullscreenchange", degisti);
  document.addEventListener("webkitfullscreenchange", degisti);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && acik && acik.classList.contains("te-yedek")) kapat(); });
  // pencere boyutu değişince (ör. projeksiyona geçince) yeniden sığdır
  window.addEventListener("resize", () => { if (acik) sigdir(acik); });

  function bagla(kok, t) {
    if (document.documentElement.classList.contains("yazdir")) return;
    metin = t;
    if (acik && !acik.isConnected) temizle(); // dil değişince sayfa yeniden çizildi
    kok.querySelectorAll(HEDEF).forEach((el) => {
      if (el.querySelector(".te-dugme")) return;
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "te-dugme"; btn.setAttribute("aria-pressed", "false");
      btn.title = t("tam_ekran");
      btn.innerHTML = `<span class="te-ikon" aria-hidden="true">⛶</span><span class="te-yazi">${t("tam_ekran")}</span>`;
      btn.addEventListener("click", (e) => { e.stopPropagation(); acik === el ? kapat() : ac(el); });
      const bar = el.classList.contains("kodpencere") && el.querySelector(".kodbtn");
      if (bar) bar.appendChild(btn);
      else { btn.classList.add("te-kose"); el.appendChild(btn); }
    });
  }
  // Blok açıklama balonu tam ekrandaki alanın içine taşınmalı, yoksa görünmez
  const balonKabi = () => acik || document.body;
  return { bagla, balonKabi };
})();
