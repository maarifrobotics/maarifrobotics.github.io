// KALEMO tanıtım sitesi: sayfanın davranışları

// 1. Sayfa kaydırılınca üst menüye koyu arka plan ver
const ust = document.querySelector(".ust");
window.addEventListener("scroll", () => {
  ust.classList.toggle("kaydi", window.scrollY > 40);
});

// 2. Telefonda menüyü aç / kapat
const menu = document.querySelector(".menu");
document.querySelector(".menu-ac").addEventListener("click", () => {
  menu.classList.toggle("acik");
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("acik")));

// 3. Kaydırınca bölümleri yumuşakça göster
const gozcu = new IntersectionObserver((girdiler) => {
  girdiler.forEach((g) => {
    if (g.isIntersecting) {
      g.target.classList.add("gorundu");
      gozcu.unobserve(g.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".belir").forEach((el) => gozcu.observe(el));

// 4. Sıkça sorulan sorular: tıklanan soruyu aç, diğerlerini kapat
document.querySelectorAll(".soru button").forEach((dugme) => {
  dugme.addEventListener("click", () => {
    const soru = dugme.parentElement;
    const acikMi = soru.classList.contains("acik");
    document.querySelectorAll(".soru").forEach((s) => {
      s.classList.remove("acik");
      s.querySelector(".cevap").style.maxHeight = null;
      s.querySelector("button").setAttribute("aria-expanded", "false");
    });
    if (!acikMi) {
      soru.classList.add("acik");
      const cevap = soru.querySelector(".cevap");
      cevap.style.maxHeight = cevap.scrollHeight + "px";
      dugme.setAttribute("aria-expanded", "true");
    }
  });
});

// 5. Ön sipariş formunu kontrol et (bilgiler hiçbir yere gönderilmez)
const form = document.querySelector("#siparis-formu");
const hata = form.querySelector(".hata");
form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  const ad = form.ad.value.trim();
  const adet = Number(form.adet.value);
  if (ad.length < 2) {
    hata.textContent = form.dataset.hataAd;
  } else if (!(adet >= 1 && adet <= 30)) {
    hata.textContent = form.dataset.hataAdet;
  } else if (!form.onay.checked) {
    hata.textContent = form.dataset.hataOnay;
  } else {
    hata.textContent = "";
    form.querySelector(".tesekkur-ad").textContent = ad;
    form.classList.add("gonderildi");
  }
});

// 6. Alt bilgideki yılı otomatik yaz
document.querySelector("#yil").textContent = new Date().getFullYear();
