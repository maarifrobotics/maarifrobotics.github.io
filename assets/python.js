// ================= PYTHON ÇALIŞTIRICI =================
// Haftalık sayfalardaki Python kodlarını tarayıcıda (Pyodide ile) çalıştırır.
// Python yalnızca ilk "Çalıştır" tıklamasında yüklenir. Aynı sayfadaki
// pencereler ortak değişkenleri paylaşır (yukarıdaki kod önce çalıştırılabilir).
const PythonCalistir = (() => {
  const PYODIDE = window.PYODIDE_URL || "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";
  let hazir = null; // Promise<pyodide>
  let cikti = null; // o an yazılan çıktı alanı

  function betikYukle(src) {
    return new Promise((ok, hata) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = hata;
      document.head.appendChild(s);
    });
  }

  function yaz(metin, sinif) {
    if (!cikti) return;
    const span = document.createElement("span");
    if (sinif) span.className = sinif;
    span.textContent = metin + "\n";
    cikti.appendChild(span);
  }

  function pythonHazirla() {
    if (!hazir) {
      hazir = (async () => {
        await betikYukle(PYODIDE + "pyodide.js");
        const py = await loadPyodide({ indexURL: PYODIDE });
        py.setStdout({ batched: (s) => yaz(s) });
        py.setStderr({ batched: (s) => yaz(s, "hata") });
        // input(): tarayıcı penceresiyle sorar, soruyu ve cevabı çıktıya yazar
        await py.runPythonAsync(`
import builtins, js
def _girdi(soru=""):
    cevap = js.window.prompt(str(soru))
    if cevap is None:
        cevap = ""
    print(f"{soru}{cevap}")
    return cevap
builtins.input = _girdi
`);
        return py;
      })();
      hazir.catch(() => (hazir = null));
    }
    return hazir;
  }

  function bagla(kok, t) {
    kok.querySelectorAll(".kodpencere").forEach((p) => {
      const kod = p.dataset.kod;
      const alan = p.querySelector(".kodcikti");
      const calistir = p.querySelector(".kb-calistir");

      p.querySelector(".kb-kopyala")?.addEventListener("click", async (e) => {
        try { await navigator.clipboard.writeText(kod); } catch (err) {
          const ta = document.createElement("textarea"); ta.value = kod; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
        }
        const b = e.currentTarget, eski = b.innerHTML;
        b.innerHTML = "✓ " + t("kopyalandi");
        setTimeout(() => (b.innerHTML = eski), 1500);
      });

      p.querySelector(".kb-indir")?.addEventListener("click", () => {
        const blob = new Blob([kod + "\n"], { type: "text/x-python;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = p.dataset.dosya;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });

      calistir?.addEventListener("click", async () => {
        alan.hidden = false;
        alan.innerHTML = `<div class="cikti-baslik">${t("cikti")}</div>`;
        cikti = alan;
        calistir.disabled = true;
        const eski = calistir.innerHTML;
        calistir.innerHTML = "⏳ " + t("calisiyor");
        let py;
        try {
          if (!hazir) yaz(t("py_yukleniyor"), "bilgi");
          py = await pythonHazirla();
          alan.querySelectorAll(".bilgi").forEach((x) => x.remove());
        } catch (err) {
          alan.querySelectorAll(".bilgi").forEach((x) => x.remove());
          yaz(t("py_hata"), "hata");
          calistir.disabled = false; calistir.innerHTML = eski;
          return;
        }
        const once = alan.childNodes.length;
        try {
          await py.runPythonAsync(kod);
        } catch (err) {
          const satirlar = String(err.message || err).trim().split("\n");
          yaz(satirlar[satirlar.length - 1], "hata");
          if (/NameError/.test(err.message)) yaz(t("hata_isim"), "ipucu");
        }
        if (alan.childNodes.length === once) yaz(t("cikti_yok"), "bilgi");
        calistir.disabled = false; calistir.innerHTML = eski;
      });
    });
  }

  return { bagla };
})();
