// KALEMO promotion site: the page's behaviour

// 1. Give the top menu a dark background when the page is scrolled
const ust = document.querySelector(".ust");
window.addEventListener("scroll", () => {
  ust.classList.toggle("kaydi", window.scrollY > 40);
});

// 2. Open / close the menu on phones
const menu = document.querySelector(".menu");
document.querySelector(".menu-ac").addEventListener("click", () => {
  menu.classList.toggle("acik");
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("acik")));

// 3. Show sections smoothly on scroll
const gozcu = new IntersectionObserver((girdiler) => {
  girdiler.forEach((g) => {
    if (g.isIntersecting) {
      g.target.classList.add("gorundu");
      gozcu.unobserve(g.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".belir").forEach((el) => gozcu.observe(el));

// 4. FAQ: open the clicked question, close the others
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

// 5. Check the pre-order form (the data is not sent anywhere)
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

// 6. Write the year in the footer automatically
document.querySelector("#yil").textContent = new Date().getFullYear();
