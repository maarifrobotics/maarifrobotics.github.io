// Tarayıcı önbelleğinde eski veri kalmasın diye veri dosyaları sürüm numarasıyla istenir
const SURUM = "?v=20261222a";
// ?yazdir=1 ile açılan sayfa PDF'e çevrilmek içindir: simülasyonların yerine orijinal görseller konur
const YAZDIR = new URLSearchParams(location.search).has("yazdir");
if (YAZDIR) document.documentElement.classList.add("yazdir");
// ================= DİL DESTEĞİ =================
const METIN = {
  tr: {
    adim: "Adım", adim_geri: "Geri", adim_ileri: "İleri", adim_not: "Sağa kaydırarak ya da İleri düğmesiyle bir sonraki adıma geç.",
    tam_ekran: "Tam ekran", te_cik: "Çık", te_buyut: "Büyüt", te_kucult: "Küçült",
    menu_mufredat: "Müfredatlar",
    hero_ust: "Robotik Kodlama Müfredatı",
    hero_baslik: "3. sınıftan 12. sınıfa <span>robotik kodlama</span> müfredatları",
    hero_ac: "Haftalık ders planları, yıllık planlar ve çalışma kâğıtları. Her sınıfın tüm içeriklerini tek tıkla indirin.",
    ist_sinif: "sınıf", ist_hafta: "haftalık ders", ist_ck: "çalışma kâğıdı",
    ilkokul: "İlkokul", ortaokul: "Ortaokul", lise: "Lise",
    sinif: "Sınıf", hafta: "hafta", ck: "çalışma kâğıdı", yakinda: "Yakında", hazirlaniyor: "Hazırlanıyor",
    tum_siniflar: "← Tüm sınıflar",
    d_plan: "Ders Planı", d_plan_ac: "32 haftalık ders planının tamamı",
    d_ck: "Çalışma Kâğıtları", d_ck_ac: "Tüm çalışma kâğıtları tek dosyada",
    d_yillik: "Yıllık Plan", d_yillik_ac: "Kazanım, beceri ve değer tablosu",
    d_zip: "Tümünü İndir", d_zip_ac: "Ders planı + yıllık plan + tüm çalışma kâğıtları",
    indir: "İndir", sayfa: "sayfa",
    haftalik: "Haftalık Ders Planları", ara: "Konu veya kazanım ara…", hepsi: "Tümü",
    erdem: "Erdemli İnsan Nitelikleri", kazanimlar: "Kazanımlar", materyaller: "Materyaller",
    hafta_pdf: "Haftanın Ders Planı", ck_kisa: "ÇK", calisma_kagidi: "Çalışma Kâğıdı",
    ck_baslik: "Çalışma Kâğıtları", bos: "Aramanıza uygun hafta bulunamadı.",
    dk: "dk", dil_uyari: "", alt_bilgi: "Tüm içerikler eğitim amaçlı paylaşılmıştır.",
    bulunamadi: "Bu sınıfın içerikleri henüz yayınlanmadı.",
    istem: "YZ'ye verilecek istem", ogretmen_notu: "Öğretmen notu", ozellik: "Özellik", etiket: "Etiket", calistir: "Çalıştır", indir_kod: "İndir", kopyala: "Kopyala", kopyalandi: "Kopyalandı!", py_yukleniyor: "Python hazırlanıyor… İlk seferde birkaç saniye sürebilir.", calisiyor: "Çalışıyor…", cikti: "Çıktı", cikti_yok: "(Program ekrana bir şey yazdırmadı.)", hata_isim: "İpucu: Bu kod, yukarıdaki bir kod penceresinde tanımlanan değişkenleri kullanıyor. Önce o pencereyi çalıştırın.", py_hata: "Python yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.", py_paket: "📦 Kütüphaneler yükleniyor (pandas, matplotlib, scikit-learn)… İlk seferde biraz sürebilir.", py_ornek: "Örnek veri dosyası kullanılıyor: {d}", py_kendi: "Kendi dosyanı yükle", py_onkod: "ℹ️ Bu kod, daha önceki kodlarda hazırlanan veriyi ve modeli kullanıyor; o kısım önce otomatik olarak çalıştırıldı.", py_dosya_yok: "İpucu: Kodun okuduğu dosya bulunamadı. Dosyayı kodla aynı klasöre koyun (Colab'da sol paneldeki Dosyalar bölümüne yükleyin).",
    ders: "Robotik Kodlama Dersi", baglanti: "Modül Bağlantıları", kod_not: "Blokların üzerine gelin veya dokunun: ne işe yaradığını görün.", kurum: "Eğitim Teknolojileri Koordinatörlüğü",
    incele: "Haftayı İncele", uygulanis: "Etkinliğin Uygulanışı", farklilastirma: "Farklılaştırma",
    onceki: "Önceki hafta", sonraki: "Sonraki hafta", bolumler: "Bu sayfada", kullanilan: "Kullanılan Platform",
    ck_ac: "Bu haftanın çalışma kâğıdı. Yazdırıp öğrencilere dağıtabilirsiniz.", toplam: "Toplam",
    hafta_yok: "Bu haftanın detay sayfası henüz hazırlanmadı.",
  },
  en: {
    adim: "Step", adim_geri: "Back", adim_ileri: "Next", adim_not: "Swipe right or press Next to go to the next step.",
    tam_ekran: "Fullscreen", te_cik: "Exit", te_buyut: "Zoom in", te_kucult: "Zoom out",
    menu_mufredat: "Curricula",
    hero_ust: "Robotics & Coding Curriculum",
    hero_baslik: "<span>Robotics & coding</span> curricula from grade 3 to grade 12",
    hero_ac: "Weekly lesson plans, yearly plans and worksheets. Download all materials of each grade in one click.",
    ist_sinif: "grades", ist_hafta: "weekly lessons", ist_ck: "worksheets",
    ilkokul: "Primary School", ortaokul: "Middle School", lise: "High School",
    sinif: "Grade", hafta: "weeks", ck: "worksheets", yakinda: "Coming soon", hazirlaniyor: "In preparation",
    tum_siniflar: "← All grades",
    d_plan: "Lesson Plan", d_plan_ac: "The complete 32-week lesson plan",
    d_ck: "Worksheets", d_ck_ac: "All worksheets in one file",
    d_yillik: "Yearly Plan", d_yillik_ac: "Outcomes, skills and values table",
    d_zip: "Download All", d_zip_ac: "Lesson plan + yearly plan + all worksheets",
    indir: "Download", sayfa: "pages",
    haftalik: "Weekly Lesson Plans", ara: "Search topics or outcomes…", hepsi: "All",
    erdem: "Virtuous Person Qualities", kazanimlar: "Learning Outcomes", materyaller: "Materials",
    hafta_pdf: "Weekly Lesson Plan", ck_kisa: "WS", calisma_kagidi: "Worksheet",
    ck_baslik: "Worksheets", bos: "No weeks match your search.",
    dk: "min", dil_uyari: "", alt_bilgi: "All materials are shared for educational purposes.",
    bulunamadi: "Materials for this grade have not been published yet.",
    istem: "Prompt for the AI", ogretmen_notu: "Teacher's note", ozellik: "Feature", etiket: "Label", calistir: "Run", indir_kod: "Download", kopyala: "Copy", kopyalandi: "Copied!", py_yukleniyor: "Preparing Python… The first time may take a few seconds.", calisiyor: "Running…", cikti: "Output", cikti_yok: "(The program did not print anything.)", hata_isim: "Tip: This code uses variables defined in a code window above. Run that window first.", py_hata: "Python could not be loaded. Check your internet connection and try again.", py_paket: "📦 Loading libraries (pandas, matplotlib, scikit-learn)… The first time may take a while.", py_ornek: "Using a sample data file: {d}", py_kendi: "Upload your own file", py_onkod: "ℹ️ This code uses the data and model prepared in earlier code; that part was run automatically first.", py_dosya_yok: "Tip: The file the code reads was not found. Put the file in the same folder as the code (in Colab, upload it in the Files section of the left panel).",
    ders: "Robotics & Coding", baglanti: "Module Connections", kod_not: "Hover over or tap a block to see what it does.", kurum: "Educational Technologies Coordination Office",
    incele: "View Week", uygulanis: "Lesson Flow", farklilastirma: "Differentiation",
    onceki: "Previous week", sonraki: "Next week", bolumler: "On this page", kullanilan: "Platform Used",
    ck_ac: "This week's worksheet. Print it and hand it out to students.", toplam: "Total",
    hafta_yok: "The detail page for this week is not ready yet.",
  },
  fr: {
    tam_ekran: "Plein écran", te_cik: "Quitter", te_buyut: "Agrandir", te_kucult: "Réduire",
    menu_mufredat: "Programmes",
    hero_ust: "Programme de Robotique et Codage",
    hero_baslik: "Programmes de <span>robotique et codage</span> du CE2 à la terminale",
    hero_ac: "Plans de cours hebdomadaires, plans annuels et fiches d'activités. Téléchargez tous les contenus de chaque niveau en un clic.",
    ist_sinif: "niveaux", ist_hafta: "cours hebdomadaires", ist_ck: "fiches d'activités",
    ilkokul: "École primaire", ortaokul: "Collège", lise: "Lycée",
    sinif: "Niveau", hafta: "semaines", ck: "fiches", yakinda: "Bientôt", hazirlaniyor: "En préparation",
    tum_siniflar: "← Tous les niveaux",
    d_plan: "Plan de cours", d_plan_ac: "Le plan de cours complet sur 32 semaines",
    d_ck: "Fiches d'activités", d_ck_ac: "Toutes les fiches dans un seul fichier",
    d_yillik: "Plan annuel", d_yillik_ac: "Tableau des objectifs, compétences et valeurs",
    d_zip: "Tout télécharger", d_zip_ac: "Plan de cours + plan annuel + toutes les fiches",
    indir: "Télécharger", sayfa: "pages",
    haftalik: "Plans de cours hebdomadaires", ara: "Rechercher un sujet ou un objectif…", hepsi: "Tous",
    erdem: "Valeur", kazanimlar: "Objectifs", materyaller: "Matériel",
    hafta_pdf: "Plan de la semaine", ck_kisa: "FA", calisma_kagidi: "Fiche d'activités",
    ck_baslik: "Fiches d'activités", bos: "Aucune semaine ne correspond à votre recherche.",
    dk: "min", dil_uyari: "Remarque : les documents du programme sont en turc.", alt_bilgi: "Tous les contenus sont partagés à des fins éducatives.",
    bulunamadi: "Les contenus de ce niveau ne sont pas encore publiés.",
    ders: "Robotique et Codage",
    incele: "Voir la semaine", uygulanis: "Déroulement de l'activité", farklilastirma: "Différenciation",
    onceki: "Semaine précédente", sonraki: "Semaine suivante", bolumler: "Sur cette page", kullanilan: "Plateforme utilisée",
    ck_ac: "La fiche d'activités de la semaine. Imprimez-la pour les élèves.", toplam: "Total",
    hafta_yok: "La page de détail de cette semaine n'est pas encore prête.",
  },
};

const RENKLER = ["#00B0BA", "#F05A24", "#164678", "#7B4FBF", "#2E9E5B"];
const KADEME = [
  { k: "ilkokul", siniflar: [3, 4], renk: "#00B0BA" },
  { k: "ortaokul", siniflar: [5, 6, 7, 8], renk: "#F05A24" },
  { k: "lise", siniflar: [9, 10, 11, 12], renk: "#164678" },
];

let dil = new URLSearchParams(location.search).get("lang") || "tr";
if (!METIN[dil] || dil === "fr") dil = "tr";
// İçerik çevirisi (Türkçe metin → İngilizce). Bulunamazsa Türkçe gösterilir.
let CEVIRI = {};
const c = (s) => {
  if (dil === "en" && s && !CEVIRI[s] && /[a-zçğıöşüâ]/i.test(s)) (window.__ceviriEksik = window.__ceviriEksik || new Set()).add(s); // eksik çeviri takibi
  return (dil === "en" && s && CEVIRI[s]) || s;
};
async function ceviriYukle() {
  if (dil === "en" && !Object.keys(CEVIRI).length) {
    try { CEVIRI = await (await fetch("data/ceviri-en.json" + SURUM)).json(); } catch (e) {}
  }
}
const t = (k) => METIN[dil][k] ?? METIN.tr[k] ?? k;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Tablo: isteğe bağlı özellik/etiket sütunları renklendirilir
const tabloHTML = (b) => {
  const oz = b.ozellik || [], et = b.etiket ?? -1, renkli = oz.length || et >= 0;
  const sn = (i) => (oz.includes(i) ? ' class="sut-oz"' : i === et ? ' class="sut-et"' : "");
  const rozet = (i) => (oz.includes(i) ? `<small>${t("ozellik")}</small>` : i === et ? `<small>${t("etiket")}</small>` : "");
  return `<table class="btablo${renkli ? " oztablo" : ""}"><thead><tr>${b.satirlar[0].map((x, i) => `<th${sn(i)}>${esc(c(x))}${renkli ? rozet(i) : ""}</th>`).join("")}</tr></thead><tbody>${b.satirlar.slice(1).map((r) => `<tr>${r.map((x, i) => `<td${sn(i)}>${esc(c(x))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
};
const sinifAd = (n) => (dil === "tr" ? `${n}. Sınıf` : dil === "fr" ? `Niveau ${n}` : `Grade ${n}`);
const dl = (o) => (dil !== "tr" && o && o.en ? Object.assign({}, o, o.en) : o);
const hpdf = (w) => (w.web && (w.web[dil] || w.web.en || w.web.tr)) || w;
const link = (sayfa, ek = "") => `${sayfa}?lang=${dil}${ek}`;
let ciz = () => {};

async function diliUygula() {
  await ceviriYukle();
  document.documentElement.lang = dil;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll(".diller button").forEach((b) => b.classList.toggle("aktif", b.dataset.lang === dil));
  document.querySelectorAll("a[data-sayfa]").forEach((a) => (a.href = link(a.dataset.sayfa)));
  const u = document.querySelector(".uyari");
  if (u) { u.textContent = t("dil_uyari"); u.style.display = t("dil_uyari") ? "block" : "none"; }
  const p = new URLSearchParams(location.search);
  p.set("lang", dil);
  history.replaceState(null, "", "?" + p.toString() + location.hash);
  ciz();
}

document.querySelectorAll(".diller button").forEach((b) =>
  b.addEventListener("click", () => {
    if (b.dataset.lang === "fr") return yakindaGoster();
    dil = b.dataset.lang; diliUygula();
  })
);

const etiketHTML = (ad, renk) => `<span class="et" style="background:${renk}">${esc(c(ad))}</span>`;

function yakindaGoster() {
  document.querySelector(".toast")?.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<b>🇫🇷 Français</b><span>Bientôt disponible · ${dil === "en" ? "Coming soon" : "Yakında"}</span>`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add("gor"), 10);
  setTimeout(() => { el.classList.remove("gor"); setTimeout(() => el.remove(), 300); }, 2600);
}

// ================= ANA SAYFA =================
async function anaSayfa() {
  const veri = await (await fetch("data/siniflar.json" + SURUM)).json();
  const aktif = veri.siniflar.filter((s) => s.aktif);
  const renkler = {};
  // etiket renkleri için aktif sınıf verilerini oku
  const detay = await Promise.all(aktif.map((s) => fetch(`data/sinif-${s.sinif}.json${SURUM}`).then((r) => r.json())));
  detay.forEach((d) => d.etiketler.forEach((e) => (renkler[e.ad] = e.renk)));
  const toplamHafta = aktif.reduce((a, s) => a + (s.hafta || 0), 0);
  const toplamCk = aktif.reduce((a, s) => a + (s.ck || 0), 0);

  ciz = () => {
    document.getElementById("istat").innerHTML =
      `<div><b>${veri.siniflar.length}</b><span>${t("ist_sinif")}</span></div>` +
      `<div><b>${toplamHafta}</b><span>${t("ist_hafta")}</span></div>` +
      `<div><b>${toplamCk}</b><span>${t("ist_ck")}</span></div>`;
    document.getElementById("kademeler").innerHTML = KADEME.map((kd) => {
      const kartlar = kd.siniflar.map((n) => {
        const s = veri.siniflar.find((x) => x.sinif === n) || { sinif: n };
        if (!s.aktif)
          return `<div class="skart pasif"><span class="yakinda">${t("yakinda")}</span><div class="no">${n}.<small>${t("sinif")}</small></div><div class="ac">${t("hazirlaniyor")}</div></div>`;
        const et = (s.etiketler || []).map((e) => etiketHTML(e, renkler[e] || "#164678")).join("");
        return `<a class="skart" style="--renk:${kd.renk}" href="${link("sinif.html", "&s=" + n)}">
          <span class="ok">→</span><div class="no">${n}.<small>${t("sinif")}</small></div>
          <div class="ac">${esc(c(s.alt || ""))}</div><div class="mini-etiketler">${et}</div>
          <div class="bilgi"><span>📅 ${s.hafta} ${t("hafta")}</span><span>📄 ${s.ck} ${t("ck")}</span></div></a>`;
      }).join("");
      const ilk = kd.siniflar[0], son = kd.siniflar[kd.siniflar.length - 1];
      return `<section class="kademe"><h2><i style="background:${kd.renk}"></i>${t(kd.k)} <small>${ilk}–${son}. ${t("sinif")}</small></h2><div class="kartlar">${kartlar}</div></section>`;
    }).join("");
  };
  ciz();
}

// ================= SINIF SAYFASI =================
async function sinifSayfasi() {
  const n = new URLSearchParams(location.search).get("s") || "3";
  const kok = `dosyalar/${n}-sinif/`;
  let d;
  try {
    d = await (await fetch(`data/sinif-${n}.json${SURUM}`)).json();
  } catch (e) {
    ciz = () => (document.getElementById("icerik").innerHTML = `<p class="bos" style="display:block">${t("bulunamadi")}</p>`);
    ciz();
    return;
  }
  document.title = `${n}. Sınıf Robotik Kodlama | Maarif Robotics`;
  const renk = Object.fromEntries(d.etiketler.map((e) => [e.ad, e.renk]));
  let filtre = "", arama = "";
  const acik = new Set();
  const hash = location.hash.match(/^#hafta-(\d+)/);
  if (hash) acik.add(+hash[1]);

  function haftaHTML(w) {
    const et = w.etiketler.map((e) => etiketHTML(e, renk[e])).join("");
    const ck = w.ck.map((x) => `<span class="ck">📄 ${t("ck_kisa")} ${x}</span>`).join("");
    const bar = w.akis.map((p, i) => `<div title="${esc(c(p.baslik))} · ${p.dk} ${t("dk")}" style="flex:${p.dk || 1};background:${RENKLER[i % 5]}">${(p.dk || 0) > 5 ? esc(c(p.baslik)) + " · " : ""}${p.dk} ${t("dk")}</div>`).join("");
    const arac = w.araclar.filter((a) => a.link).map((a) => `<a href="${esc(a.link)}" target="_blank" rel="noopener">🔗 ${esc(a.ad.split(/[–:(]/)[0].trim())}</a>`).join("");
    const ckBtn = w.ck.map((no) => {
      const k = d.calisma_kagitlari.find((x) => x.no === no);
      return `<a class="btn ikinci kucuk" href="${kok + dl(k).dosya}" download>📄 ${t("calisma_kagidi")} ${no}: ${esc(c(k.baslik))}</a>`;
    }).join("");
    return `<article class="hafta ${acik.has(w.no) ? "acik" : ""}" id="hafta-${w.no}" data-no="${w.no}">
      <div class="hbas"><div class="hno"><small>${dil === "tr" ? "HAFTA" : dil === "fr" ? "SEM." : "WEEK"}</small><b>${w.no}</b></div>
        <div class="hbaslik"><div class="k">${esc(c(w.konu))}</div><div class="e">${et}${ck}</div></div>
        <div class="hdugme">${w.detay ? `<a class="btn ikinci kucuk" href="${link("hafta.html", `&s=${n}&h=${w.no}`)}" onclick="event.stopPropagation()">📖 ${t("incele")}</a>` : ""}<a class="btn kucuk" href="${kok + hpdf(w).dosya}" download onclick="event.stopPropagation()">⬇ PDF</a><span class="ac-kapa">▾</span></div></div>
      <div class="hdetay">
        ${w.erdem ? `<div class="erdem"><b>${t("erdem")}</b><strong>${esc(c(w.erdem))}</strong> — ${esc(c(w.gosterge))}</div>` : ""}
        <div class="iki"><div class="kutu kz"><h4>${t("kazanimlar")}</h4><ul>${w.kazanimlar.map((k) => `<li>${esc(c(k))}</li>`).join("")}</ul></div>
        <div class="kutu mt"><h4>${t("materyaller")}</h4><ul>${w.materyaller.map((k) => `<li>${esc(c(k))}</li>`).join("")}</ul></div></div>
        <div class="akis">${bar}</div>
        ${arac ? `<div class="araclar">${arac}</div>` : ""}
        <div class="hindir">${w.detay ? `<a class="btn ikinci" href="${link("hafta.html", `&s=${n}&h=${w.no}`)}">📖 ${t("incele")}</a>` : ""}<a class="btn" href="${kok + hpdf(w).dosya}" download>⬇ ${t("hafta_pdf")} (${hpdf(w).sayfa} ${t("sayfa")}, ${hpdf(w).mb} MB)</a>${ckBtn}</div>
      </div></article>`;
  }

  function listeyiCiz() {
    const q = arama.toLocaleLowerCase("tr");
    let say = 0;
    const html = d.haftalar.filter((w) => {
      if (filtre && !w.etiketler.includes(filtre)) return false;
      if (q) {
        const m = [w.konu, w.erdem, ...w.kazanimlar, ...w.materyaller, ...w.etiketler, "hafta " + w.no, "week " + w.no].flatMap((x) => [x, c(x)]).join(" ").toLocaleLowerCase("tr");
        if (!m.includes(q)) return false;
      }
      say++;
      return true;
    }).map(haftaHTML).join("");
    document.getElementById("haftalar").innerHTML = html;
    document.getElementById("bos").style.display = say ? "none" : "block";
    document.querySelectorAll(".hbas").forEach((h) =>
      h.addEventListener("click", () => {
        const a = h.parentElement, no = +a.dataset.no;
        a.classList.toggle("acik");
        a.classList.contains("acik") ? acik.add(no) : acik.delete(no);
      })
    );
  }

  ciz = () => {
    const f = Object.assign({}, d.dosyalar, { plan: dl(d.dosyalar.plan), ck: dl(d.dosyalar.ck), yillik: dl(d.dosyalar.yillik) });
    document.getElementById("shero").innerHTML = `
      <a class="geri" href="${link("index.html")}">${t("tum_siniflar")}</a>
      <div class="ust"><div class="buyuk-no">${n}.</div><div><h1>${sinifAd(n)} · ${t("ders")}</h1>
      <div class="alt">${esc(c(d.alt))}</div>
      <div class="istat"><div><b>${d.haftalar.length}</b><span>${t("hafta")}</span></div><div><b>${d.calisma_kagitlari.length}</b><span>${t("ck")}</span></div><div><b>${f.plan.sayfa}</b><span>${t("sayfa")}</span></div></div></div></div>`;
    const kart = (k, dosya, ac, resim, ek, cls = "") => `<a class="ikart" href="${kok + dosya}" download>
      ${cls ? `<div class="resim zip">⬇</div>` : `<div class="resim" style="background-image:url('${kok + resim}')"></div>`}
      <div class="ic"><div class="ad">${t(k)}</div><div class="ac">${t(ac)}</div><div class="ac">${ek}</div><span class="btn">⬇ ${t("indir")}</span></div></a>`;
    document.getElementById("indir").innerHTML =
      kart("d_plan", f.plan.dosya, "d_plan_ac", f.plan.gorsel, `PDF · ${f.plan.sayfa} ${t("sayfa")} · ${f.plan.mb} MB`) +
      kart("d_ck", f.ck.dosya, "d_ck_ac", f.ck.gorsel, `PDF · ${f.ck.adet} ${t("ck")} · ${f.ck.mb} MB`) +
      kart("d_yillik", f.yillik.dosya, "d_yillik_ac", f.yillik.gorsel, `PDF · ${f.yillik.mb} MB`) +
      kart("d_zip", f.zip.dosya, "d_zip_ac", null, `ZIP · ${f.zip.mb} MB`, "zip");
    document.getElementById("filtre").innerHTML =
      `<button data-f="" class="${filtre ? "" : "aktif"}">${t("hepsi")}</button>` +
      d.etiketler.map((e) => `<button data-f="${esc(e.ad)}" class="${filtre === e.ad ? "aktif" : ""}"><i style="background:${e.renk}"></i>${esc(c(e.ad))}</button>`).join("");
    document.querySelectorAll("#filtre button").forEach((b) =>
      b.addEventListener("click", () => {
        filtre = b.dataset.f;
        document.querySelectorAll("#filtre button").forEach((x) => x.classList.toggle("aktif", x === b));
        listeyiCiz();
      })
    );
    document.getElementById("ckgrid").innerHTML = d.calisma_kagitlari.map((k) => `
      <a class="ckkart" href="${kok + dl(k).dosya}" download><img src="${kok + dl(k).gorsel}" alt="${esc(c(k.baslik))}" loading="lazy">
      <div class="ic"><div class="ust">${t("calisma_kagidi")} ${k.no}</div><div class="ad">${esc(c(k.baslik))}</div>
      <div class="alt"><span>${dil === "tr" ? "Hafta" : dil === "fr" ? "Semaine" : "Week"} ${k.hafta}</span><b>⬇ PDF · ${dl(k).mb} MB</b></div></div></a>`).join("");
    listeyiCiz();
  };
  document.getElementById("ara").addEventListener("input", (e) => { arama = e.target.value; listeyiCiz(); });
  ciz();
  if (hash) setTimeout(() => document.getElementById(`hafta-${hash[1]}`)?.scrollIntoView({ block: "center" }), 100);
}

// ================= HAFTA DETAY SAYFASI =================
async function haftaSayfasi() {
  const q = new URLSearchParams(location.search);
  const n = q.get("s") || "3", h = +(q.get("h") || 1);
  const kok = `dosyalar/${n}-sinif/`;
  const d = await (await fetch(`data/sinif-${n}.json${SURUM}`)).json();
  const w = d.haftalar.find((x) => x.no === h);
  let det = null;
  try { det = await (await fetch(`data/sinif-${n}/hafta-${String(h).padStart(2, "0")}.json${SURUM}`)).json(); } catch (e) {}
  const renk = Object.fromEntries(d.etiketler.map((e) => [e.ad, e.renk]));
  const detayli = d.haftalar.filter((x) => x.detay).map((x) => x.no);
  document.title = `${n}. Sınıf · Hafta ${h} | Maarif Robotics`;

  const cozHtml = (s) => { const t = document.createElement("textarea"); t.innerHTML = s; return t.value; };
  // hazir: satırın İngilizce sürümü veride hazır (b.en), sözlükten çevrilmez
  const kodSatir = (h, hazir) => {
    const bosluk = h.match(/^\s*/)[0];
    let s = hazir ? h : bosluk + c(h.trim());
    const ham = cozHtml(s);
    const m = s.match(/(^|\s)(&lt;!--.*--&gt;)\s*$/) || s.match(/(^|\s|;|\{|\})(\/\*.*\*\/)\s*$/) || s.match(/(^|\s)(#\s.*)$/) || s.match(/(^|\s|;|\{|\))(\/\/.*)$/);
    if (m) s = s.slice(0, m.index + m[1].length) + `<span class="ym">${m[2]}</span>`;
    return [s, ham];
  };
  let kodNo = 0, sbSpecler = [], simSpecler = [];
  // Web dilleri: HTML, CSS, JavaScript, p5.js, JSON
  const kodDili = (L) => {
    const t = L.join("\n");
    if (L.some((l) => /^#{1,6}\s/.test(l)) && L.every((l) => !/[=(){};<>]/.test(l))) return "md";
    if (/^\s*[{\[]/.test(t) && L.every((l) => /^\s*([{}\[\],]+|"[^"]*"\s*:.*|-?[\d."].*)\s*$/.test(l))) return "json";
    if (L.some((l) => /^\s*<(!DOCTYPE|!--|html|head|body|div|p|h\d|ul|ol|li|button|script|meta|link|section|header|main|footer|form|input|label|canvas|img|a|span|table|style|nav|article|title)\b/i.test(l))) return "html";
    if (/\b(void\s+(setup|loop)|pinMode|#include|Serial\.)/.test(t)) return null;
    if (/\b(createCanvas|createCapture|loadImage|mousePressed|ml5\.|loadPixels|background\(|noStroke\(|filter\(\s*[A-Z]|image\(\w+,|function\s+(setup|draw|preload)\s*\()/.test(t)) return "p5";
    if (/(\b(let|var)\s+\w+|\bconst\s+[A-Za-z_]\w*\s*=|\bfunction\s*\w*\s*\(|document\.|console\.log|addEventListener|=>|\bawait\s|\.(textContent|innerHTML|style|classList)\b)/.test(t) && !/^\s*(def\s|import\s+(?![{*])[\w.]+\s*($|as\s|,)|from\s+[\w.]+\s+import|print\(|#\s)/m.test(t)) return "js";
    if (/\{/.test(t) && /[\w-]+\s*:\s*[^;{]+;/.test(t) && !/[=]|\bfunction\b/.test(t)) return "css";
    if (L.some((l) => /^\s*[@.#:\w\[\]*>,\s-]+\{\s*(\/\*.*\*\/)?\s*$/.test(l)) && L.some((l) => /^\s*[\w-]+\s*:\s*[^;]+;/.test(l))) return "css";
    if (L.every((l) => /^\s*(\/\*.*\*\/|[\w-]+\s*:\s*[^;]+;\s*(\/\*.*\*\/)?|)\s*$/.test(l))) return "css";
    return null;
  };
  const kodPencere = (satirlar, hamlar, onKod) => {
    const kod = hamlar.join("\n");
    const web = kodDili(hamlar);
    const arduino = !web && hamlar.some((l) => /\b(void\s+(setup|loop)|pinMode|digitalWrite|digitalRead|analogWrite|analogRead|Serial\.|delay\(|#include)\b|^\s*(const\s+)?(int|float|long|bool|String|byte|char|unsigned)\s+\w+.*;/.test(l));
    const kodular = !web && !arduino && hamlar.some((l) => /^\s*(when|set|initialize|call)\s/.test(l));
    const ciktiMi = !web && hamlar.every((l) => /^\s*(\w+(Error|Exception)\b|Traceback|File ")/.test(l));
    const python = !web && !arduino && !kodular && !ciktiMi;
    // seri port / donanım isteyen Python kodu tarayıcıda çalışmaz
    const pyCalisir = python && !/^\s*import\s+serial\b|serial\.Serial\(/m.test(kod);
    kodNo++;
    const UZ = { html: "html", css: "css", js: "js", p5: "js", json: "json", md: "md" }, ETK = { html: "🌐 HTML", css: "🎨 CSS", js: "📜 JavaScript", p5: "🖌️ p5.js", json: "{ } JSON", md: "📝 Markdown" };
    const dosya = `${n}-sinif-hafta-${String(h).padStart(2, "0")}-kod-${kodNo}.${web ? UZ[web] : python ? "py" : arduino ? "ino" : "txt"}`;
    return `<div class="kodpencere${arduino ? " arduino" : ""}${web ? " web" : ""}" data-python="${python ? 1 : 0}"${web ? ` data-dil="${web}"` : ""}${onKod ? ` data-onkod="${esc(onKod)}"` : ""} data-dosya="${dosya}" data-kod="${esc(kod)}">
      <div class="kodbar"><span class="kodetiket">${web ? ETK[web] : python ? "🐍 Python" : arduino ? "♾️ Arduino" : ciktiMi ? "⚠️ " + t("cikti") : "🧩 Kodular"}</span>
        <span class="kodbtn">${pyCalisir ? `<button class="kb-calistir">▶ ${t("calistir")}</button>` : ""}
        ${python || arduino || web ? `<button class="kb-indir">⬇ ${t("indir_kod")}</button>` : ""}
        <button class="kb-kopyala">⧉ ${t("kopyala")}</button></span></div>
      <pre class="kodblok"><code>${satirlar.join("\n")}</code></pre>
      <div class="kodcikti" hidden></div></div>`;
  };
  const blok = (bl) => {
    let o = "", ul = false, ks = null, kh = null;
    // Word'de arka arkaya yazılmış HTML + CSS / HTML + JS kutularını ayrı pencerelere böler
    const tur = (l) => (/^<[!a-zA-Z/]/.test(l) ? "h" : /^[.#@a-zA-Z][\w\s.#:>,\[\]="'-]*\{\s*(\/\*.*\*\/)?\s*$/.test(l) && !/^(if|for|while|function|else|switch)\b/.test(l) ? "c" : /^(\/\/|let\s|const\s|var\s|function\s|document\.|console\.)/.test(l) ? "j" : null);
    const bol = (ks, kh) => {
      if (!kh.some((l) => /^\s*</.test(l)) || kh.some((l) => /^\s*(#include|def |import )/.test(l))) return [[ks, kh]];
      const parcalar = []; let bas = 0, onceki = null;
      kh.forEach((l, i) => {
        const k = /^\S/.test(l) ? tur(l) : null;
        if (k && onceki && k !== onceki && i > bas && (onceki === "h" || k === "h")) { parcalar.push([ks.slice(bas, i), kh.slice(bas, i)]); bas = i; }
        if (k) onceki = k;
      });
      parcalar.push([ks.slice(bas), kh.slice(bas)]);
      return parcalar;
    };
    let ko = null;
    const kapat = () => { if (ks) { for (const [a, b] of bol(ks, kh)) { o += kodPencere(a, b, ko); ko = null; } ks = kh = null; } };
    for (const b of bl) {
      if (b.t === "kodsatir") {
        if (ul) { o += "</ul>"; ul = false; }
        const en = dil === "en" && b.en != null;
        if (!ks) { ks = []; kh = []; ko = (dil === "en" && b.onkod_en) || b.onkod || null; }
        const [s, ham] = kodSatir(en ? b.en : b.h, en);
        ks.push(s); kh.push(ham);
        continue;
      }
      kapat();
      if (b.t === "li" && b.h.startsWith("<b>Erdemli İnsan Nitelikleri Bağlantısı")) {
        if (ul) { o += "</ul>"; ul = false; }
        o += `<div class="bag"><span>💡</span><div>${c(b.h)}</div></div>`;
      } else if (b.t === "li") {
        if (!ul) { o += "<ul>"; ul = true; }
        o += `<li class="l${Math.min(b.lv || 0, 1)}">${c(b.h)}</li>`;
      } else {
        if (ul) { o += "</ul>"; ul = false; }
        if (b.t === "kod") o += `<div class="kodalan${b.satirlar ? " cok" : ""}" data-kod='${esc(JSON.stringify(b.satirlar || b.bloklar))}'>${b.satirlar ? `<div class="kod-satirlar">${b.satirlar.map((s) => KodBloklari.ciz(s, dil, c)).join("")}</div>` : KodBloklari.ciz(b.bloklar, dil, c)}<div class="kod-not">👆 ${t("kod_not")}</div>${b.cap ? `<div class="kod-cap">${c(b.cap)}</div>` : ""}</div>`;
        else if (YAZDIR && (b.t === "devresim" || b.t === "widget") && b.src) o += `<figure><img src="${kok + ((dil === "en" && b.src_en) || b.src)}">${b.cap ? `<figcaption>${c(b.cap)}</figcaption>` : ""}</figure>`;
        else if (b.t === "devresim") o += `<figure class="simalan"><div class="devresim" data-i="${simSpecler.push((dil === "en" && b.spec_en) || b.spec) - 1}"></div>${b.cap ? `<figcaption>${c(b.cap)}</figcaption>` : ""}</figure>`;
        else if (b.t === "widget") o += `<figure class="simalan"><div class="widget" data-tip="${b.tip}" data-i="${simSpecler.push(b.spec || {}) - 1}"></div>${b.cap ? `<figcaption>${c(b.cap)}</figcaption>` : ""}</figure>`;
        else if (b.t === "sbkod") o += `<figure class="sbalan"><div class="sbkod" data-i="${sbSpecler.push(b.spec) - 1}"></div>${YAZDIR ? "" : `<div class="kod-not">👆 ${t("kod_not")}</div>${b.spec.mbsim ? `<div class="mbsim" data-i="${sbSpecler.length - 1}"></div>` : ""}${b.spec.appsim ? `<div class="appsim" data-i="${sbSpecler.length - 1}"></div>` : ""}`}${b.cap ? `<figcaption>${c(b.cap)}</figcaption>` : ""}</figure>`;
        else if (b.t === "img") o += `<figure><img src="${kok + ((dil === "en" && b.src_en) || b.src)}" ${YAZDIR ? "" : 'loading="lazy"'} data-buyut>${b.cap ? `<figcaption>${c(b.cap)}</figcaption>` : ""}</figure>`;
        else if (b.t === "adimlar") {
          const res = (a) => kok + ((dil === "en" && a.src_en) || a.src), say = b.adimlar.length;
          if (YAZDIR) o += `<div class="adimlar-baski"><h4>${c(b.baslik)}</h4>${b.adimlar.map((a, i) => `<figure><img src="${res(a)}"><figcaption><b>${t("adim")} ${i + 1}: ${c(a.b)}. </b>${c(a.h)}</figcaption></figure>`).join("")}</div>`;
          else o += `<div class="adimlar"><div class="ad-bas"><h4>👣 ${c(b.baslik)}</h4><div class="ad-sag"><b class="ad-say">${t("adim")} 1 / ${say}</b><button type="button" class="ad-tam-btn" title="${t("tam_ekran")}">⛶ <span>${t("tam_ekran")}</span></button></div></div><div class="ad-cubuk"><i style="width:${100 / say}%"></i></div>
            <div class="ad-iz" tabindex="0">${b.adimlar.map((a, i) => `<figure class="ad-kart"><img src="${res(a)}" alt="${esc(c(a.b))}" ${i > 1 ? 'loading="lazy"' : ""} data-buyut><figcaption><h5><span>${i + 1}</span>${c(a.b)}</h5><p>${c(a.h)}</p></figcaption></figure>`).join("")}</div>
            <div class="ad-gez"><button type="button" class="ad-geri" disabled>‹ ${t("adim_geri")}</button><div class="ad-nokta">${b.adimlar.map((a, i) => `<button type="button" aria-label="${t("adim")} ${i + 1}"${i ? "" : ' class="on"'}></button>`).join("")}</div><button type="button" class="ad-ileri">${t("adim_ileri")} ›</button></div>
            <p class="ad-not">${t("adim_not")}</p></div>`;
        }
        else if (b.t === "senaryo") o += `<div class="senaryo"><div class="sen-bas">🧩 ${c(b.baslik)}</div><div class="sen-izgara">${b.ogeler.map((x, i) => `<div class="sen-kart"><span>${i + 1}</span><p>${c(x)}</p></div>`).join("")}</div></div>`;  // numaralı senaryo kartları
        else if (b.t === "istem") o += `<div class="istem"><div class="istem-bas"><span>💬 ${t("istem")}</span><button type="button" class="istem-kopyala">⧉ ${t("kopyala")}</button></div><div class="istem-metin">${c(b.h)}</div></div>`;
        else if (b.t === "ogretmen") o += `<div class="ogrnot"><div class="ogrnot-bas">👩‍🏫 ${t("ogretmen_notu")}</div><div class="ogrnot-metin">${c(b.h)}</div></div>`;  // öğretmene açıklama kutusu
        else if (b.t === "tablo") o += `<div class="tkaydir">${tabloHTML(b)}</div>`;
        else o += `<p>${c(b.h)}</p>`;
      }
    }
    kapat();
    return o + (ul ? "</ul>" : "");
  };

  ciz = () => {
    const haftaYazi = dil === "tr" ? "HAFTA" : dil === "fr" ? "SEMAINE" : "WEEK";
    if (!w || !det) {
      document.getElementById("hhero").innerHTML = `<a class="geri" href="${link("sinif.html", "&s=" + n)}">← ${sinifAd(n)}</a>`;
      document.getElementById("hicerik").innerHTML = `<p class="bos" style="display:block">${t("hafta_yok")}</p>`;
      return;
    }
    const m = det.meta;
    kodNo = 0; sbSpecler = []; simSpecler = [];
    const et = w.etiketler.map((e) => etiketHTML(e, renk[e])).join("");
    document.getElementById("hhero").innerHTML = `
      <a class="geri" href="${link("sinif.html", "&s=" + n + "#hafta-" + h)}">← ${sinifAd(n)} · ${t("haftalik")}</a>
      <div class="ust"><div class="hrozet"><small>${haftaYazi}</small><b>${h}</b></div>
      <div><h1>${esc(c(m.Konu))}</h1><div class="hchips"><span class="hc">⏱ ${esc(c(m["Süre"] || ""))}</span>${et}</div></div></div>
      <div class="haksiyon"><a class="btn" href="${kok + hpdf(w).dosya}" download>⬇ ${t("hafta_pdf")} · PDF</a>
      ${w.ck.map((no) => { const k = d.calisma_kagitlari.find((x) => x.no === no); return `<a class="btn beyaz" href="${kok + dl(k).dosya}" download>📄 ${t("calisma_kagidi")} ${no}</a>`; }).join("")}</div>`;

    const renkler = RENKLER;
    const toplam = det.akis.reduce((a, p) => a + (p.dk || 0), 0);
    const menu = [["kazanim", t("kazanimlar") + " & " + t("materyaller")], ...(det.baglanti ? [["baglanti", t("baglanti")]] : []), ["uygulanis", t("uygulanis")],
      ...det.akis.map((p, i) => [`asama-${i + 1}`, `<i style="background:${renkler[i % 5]}">${i + 1}</i>${esc(c(p.baslik))}`]),
      ["fark", t("farklilastirma")], ...(w.ck.length ? [["ck", t("ck_baslik")]] : [])];

    const araclar = det.araclar.map((a) => `<div class="arac">${a.logo ? `<img src="${kok + a.logo}" alt="">` : ""}<div><div class="ak">${t("kullanilan")}</div><div class="an">${c(a.ad)}</div>${a.aciklama.map((x) => `<div class="aa">${c(x)}</div>`).join("")}</div></div>`).join("");

    const baglanti = det.baglanti ? `<section id="baglanti" class="dkart bagkart"><h3>🔌 ${t("baglanti")}</h3>${det.baglanti.bloklar.map((b) => {
      if (b.t === "tablo") return tabloHTML(b);
      if (YAZDIR && b.t === "devresim" && b.src) return `<figure><img src="${kok + ((dil === "en" && b.src_en) || b.src)}">${b.cap ? `<figcaption>${c(b.cap)}</figcaption>` : ""}</figure>`;
      if (b.t === "devresim") return `<figure class="simalan"><div class="devresim" data-i="${simSpecler.push((dil === "en" && b.spec_en) || b.spec) - 1}"></div>${b.cap ? `<figcaption>${c(b.cap)}</figcaption>` : ""}</figure>`;
      if (b.t === "img") return `<figure><img src="${kok + ((dil === "en" && b.src_en) || b.src)}" ${YAZDIR ? "" : 'loading="lazy"'} data-buyut>${b.cap ? `<figcaption>${c(b.cap)}</figcaption>` : ""}</figure>`;
      return `<p>${c(b.h)}</p>`;
    }).join("")}</section>` : "";
    const fark = det.farklilastirma.map(c).map((f, i) => {
      const mm = f.match(/^<b>(.*?):?\s*<\/b>\s*([\s\S]*)$/);
      const bas = mm ? mm[1].replace(/:$/, "") : t("farklilastirma"), govde = mm ? mm[2] : f;
      return `<div class="fkart f${i % 2}"><h4>${i % 2 ? "🚀" : "🤝"} ${bas}</h4>${/<pre/.test(govde) ? `<div class="fgovde">${govde}</div>` : `<p>${govde}</p>`}</div>`;  // kod içeren kart
    }).join("");

    const ckler = w.ck.map((no) => { const k = d.calisma_kagitlari.find((x) => x.no === no);
      return `<div class="ckdetay"><img src="${kok + dl(k).gorsel}" alt="" data-buyut data-tam="${kok + (dl(k).gorsel_buyuk || dl(k).gorsel)}">
        <div><div class="ust">${t("calisma_kagidi")} ${no}</div><h3>${esc(c(k.baslik))}</h3><p>${t("ck_ac")}</p>
        <a class="btn" href="${kok + dl(k).dosya}" download>⬇ PDF · ${dl(k).mb} MB</a></div></div>`; }).join("");

    const once = detayli.filter((x) => x < h).pop(), sonra = detayli.find((x) => x > h);
    const gez = `<nav class="gezinti">${once ? `<a href="${link("hafta.html", `&s=${n}&h=${once}`)}"><small>← ${t("onceki")}</small>${haftaYazi} ${once}</a>` : "<span></span>"}
      ${sonra ? `<a class="sag" href="${link("hafta.html", `&s=${n}&h=${sonra}`)}"><small>${t("sonraki")} →</small>${haftaYazi} ${sonra}</a>` : "<span></span>"}</nav>`;

    document.getElementById("hicerik").innerHTML = `
      <aside class="yan"><div class="yan-ic"><div class="yb">${t("bolumler")}</div>${menu.map(([id, ad]) => `<a href="#${id}">${ad}</a>`).join("")}</div></aside>
      <div class="ana">
        ${m["Erdemli İnsan Nitelikleri"] ? `<div class="erdemkart"><div class="ek">⭐ ${t("erdem")}</div><div class="ev">${esc(c(m["Erdemli İnsan Nitelikleri"]))}</div><div class="eg">${esc(c(m["Davranış Göstergesi"] || ""))}</div></div>` : ""}
        <section id="kazanim" class="iki2">
          <div class="dkart kz"><h3>🎯 ${t("kazanimlar")}</h3><ul>${det.kazanim.map((k) => `<li>${c(k)}</li>`).join("")}</ul></div>
          <div class="dkart mt"><h3>🧰 ${t("materyaller")}</h3><ul>${det.materyal.map((k) => `<li>${c(k)}</li>`).join("")}</ul></div>
        </section>
        ${araclar}
        ${baglanti}
        <section id="uygulanis">
          <h2 class="dbas">${t("uygulanis")}</h2>
          <div class="zaman">${det.akis.map((p, i) => `<a href="#asama-${i + 1}" style="flex:${p.dk || 1};background:${renkler[i % 5]}" title="${esc(c(p.baslik))}"><b>${p.dk} ${t("dk")}</b><span>${esc(c(p.baslik))}</span></a>`).join("")}</div>
          <div class="zaman-alt">${t("toplam")}: ${toplam} ${t("dk")}</div>
          ${det.akis.map((p, i) => `<article class="asama" id="asama-${i + 1}" style="--c:${renkler[i % 5]}">
            <header><span class="an">${i + 1}</span><h3>${esc(c(p.baslik))}</h3>${p.dk ? `<span class="sure">⏱ ${p.dk} ${t("dk")}</span>` : ""}</header>
            <div class="govde">${blok(p.bloklar)}</div></article>`).join("")}
        </section>
        <section id="fark"><h2 class="dbas">${t("farklilastirma")}</h2><div class="iki2">${fark}</div></section>
        ${ckler ? `<section id="ck"><h2 class="dbas">${t("ck_baslik")}</h2>${ckler}</section>` : ""}
        ${gez}
      </div>`;
    if (typeof PinooBloklari !== "undefined") document.querySelectorAll(".sbkod").forEach((k) => {
      try { PinooBloklari.ciz(k, sbSpecler[+k.dataset.i], dil); } catch (e) { console.error(e); }
    });
    if (typeof MicrobitSim !== "undefined") MicrobitSim.hepsiniDurdur();
    if (typeof AppSim !== "undefined") document.querySelectorAll(".appsim").forEach((k) => {
      try { AppSim.kur(k, (dil === "en" && sbSpecler[+k.dataset.i].appsim_en) || sbSpecler[+k.dataset.i].appsim, dil); } catch (e) { console.error(e); }
    });
    if (typeof ArduinoSim !== "undefined") ArduinoSim.hepsiniDurdur();
    document.querySelectorAll(".widget").forEach((k) => {
      try {
        const sp = simSpecler[+k.dataset.i];
        if (k.dataset.tip === "makey" && typeof MakeySim !== "undefined") MakeySim.kur(k, sp, dil);
        if (k.dataset.tip === "mbkesif" && typeof MicrobitSim !== "undefined") MicrobitSim.kesif(k, dil);
        if (k.dataset.tip === "arduinokesif" && typeof ArduinoSim !== "undefined") ArduinoSim.kesif(k, dil);
        if (k.dataset.tip === "ardbb" && typeof ArduinoSim !== "undefined") ArduinoSim.kur(k, sp, dil);
      } catch (e) { console.error(e); }
    });
    if (typeof MicrobitSim !== "undefined") document.querySelectorAll(".mbsim").forEach((k) => {
      try { MicrobitSim.kur(k, sbSpecler[+k.dataset.i].mbsim, dil); } catch (e) { console.error(e); }
    });
    if (typeof DevreSim !== "undefined") DevreSim.hepsiniDurdur();
    if (typeof DevreSim !== "undefined") document.querySelectorAll(".devresim").forEach((k) => {
      try { DevreSim.kur(k, simSpecler[+k.dataset.i], dil); } catch (e) { console.error(e); }
    });
    if (typeof KodBloklari !== "undefined") KodBloklari.bagla(document.getElementById("hicerik"));
    if (typeof PythonCalistir !== "undefined") PythonCalistir.bagla(document.getElementById("hicerik"), t);
    if (typeof ArduinoSim !== "undefined") ArduinoSim.bagla(document.getElementById("hicerik"), dil);
    if (typeof WebCalistir !== "undefined") WebCalistir.bagla(document.getElementById("hicerik"), dil);
    // kod pencerelerinin düğmeleri eklendikten sonra: tam ekran düğmesi en sona gelsin
    if (typeof TamEkran !== "undefined") TamEkran.bagla(document.getElementById("hicerik"), t);
    document.querySelectorAll(".adimlar").forEach(adimlarBagla);
    document.querySelectorAll("[data-buyut]").forEach((im) => im.addEventListener("click", () => {
      if (im.closest(".ad-tam")) return;  // tam ekrandaki adım görseli zaten büyük
      const k = document.createElement("div"); k.className = "lightbox";
      k.innerHTML = `<img src="${im.dataset.tam || im.src}">`; k.onclick = () => k.remove(); document.body.appendChild(k);
    }));
  };
  ciz();
}

// Adım adım görsel kaydırıcı: sağa kaydırınca, ok tuşları veya İleri/Geri ile adımlar arasında geçilir
function adimlarBagla(k) {
  const iz = k.querySelector(".ad-iz"), kart = [...iz.children], n = kart.length, nok = [...k.querySelectorAll(".ad-nokta button")];
  const geri = k.querySelector(".ad-geri"), ileri = k.querySelector(".ad-ileri"), say = k.querySelector(".ad-say"), cub = k.querySelector(".ad-cubuk i");
  let cur = 0, hedef = null;
  const yer = (i) => kart[i].offsetLeft - iz.offsetLeft;
  const goster = (i) => { cur = i; say.textContent = `${t("adim")} ${i + 1} / ${n}`; cub.style.width = ((i + 1) / n) * 100 + "%"; geri.disabled = i === 0; ileri.disabled = i === n - 1; nok.forEach((b, j) => b.classList.toggle("on", j === i)); };
  const git = (i) => { i = Math.max(0, Math.min(n - 1, i)); hedef = i; goster(i); iz.scrollTo({ left: yer(i), behavior: "smooth" }); };
  iz.addEventListener("scroll", () => {
    if (hedef !== null) { if (Math.abs(iz.scrollLeft - yer(hedef)) < 4) hedef = null; return; }
    const i = Math.round(iz.scrollLeft / iz.clientWidth); if (i !== cur && i >= 0 && i < n) goster(i);
  }, { passive: true });
  ["pointerdown", "touchstart", "wheel"].forEach((e) => iz.addEventListener(e, () => (hedef = null), { passive: true }));
  geri.addEventListener("click", () => git(cur - 1)); ileri.addEventListener("click", () => git(cur + 1));
  nok.forEach((b, j) => b.addEventListener("click", () => git(j)));
  iz.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); git(cur + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); git(cur - 1); } });
  // Tam ekran: akıllı tahtada adımları büyük göstermek için
  const tb = k.querySelector(".ad-tam-btn"), fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const durum = (acik) => { k.classList.toggle("ad-tam", acik); document.body.classList.toggle("ad-tam-acik", acik); tb.querySelector("span").textContent = t(acik ? "te_cik" : "tam_ekran"); tb.firstChild.textContent = acik ? "✕ " : "⛶ "; requestAnimationFrame(() => { iz.scrollLeft = yer(cur); iz.focus({ preventScroll: true }); }); };
  tb.addEventListener("click", () => {
    if (k.classList.contains("ad-tam")) { if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else durum(false); return; }
    const iste = k.requestFullscreen || k.webkitRequestFullscreen;
    if (iste) { const r = iste.call(k); if (r && r.catch) r.catch(() => durum(true)); } else durum(true);  // destek yoksa sayfa üstünde tam pencere
    durum(true);
  });
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, () => { if (!fsEl() && k.classList.contains("ad-tam")) durum(false); }));
  document.addEventListener("keydown", (e) => {
    if (!k.classList.contains("ad-tam")) return;
    if (e.key === "Escape" && !fsEl()) durum(false);
    if (e.target !== iz && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); git(cur + (e.key === "ArrowRight" ? 1 : -1)); }  // tam ekranda ok tuşları her yerden çalışır
  });
  new ResizeObserver(() => { if (hedef === null) iz.scrollLeft = yer(cur); }).observe(iz);  // boyut değişince aynı adımda kal
}

if (document.body.dataset.sayfa === "hafta") haftaSayfasi().then(diliUygula);
if (document.body.dataset.sayfa === "ana") anaSayfa().then(diliUygula);
if (document.body.dataset.sayfa === "sinif") sinifSayfasi().then(diliUygula);
// İstem kutusundaki metni panoya kopyalar
document.addEventListener("click", async (e) => {
  const d = e.target.closest(".istem-kopyala");
  if (!d) return;
  try { await navigator.clipboard.writeText(d.closest(".istem").querySelector(".istem-metin").innerText); const eski = d.textContent; d.textContent = "✓ " + t("kopyalandi"); setTimeout(() => (d.textContent = eski), 1500); } catch (er) {}
});
