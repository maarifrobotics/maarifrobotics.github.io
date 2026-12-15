// ================= PYTHON ÇALIŞTIRICI =================
// Haftalık sayfalardaki Python kodlarını tarayıcıda (Pyodide ile) çalıştırır.
// Python yalnızca ilk "Çalıştır" tıklamasında yüklenir. Aynı sayfadaki
// pencereler ortak değişkenleri paylaşır (yukarıdaki kod önce çalıştırılabilir).
const PythonCalistir = (() => {
  const PYODIDE = window.PYODIDE_URL || "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";
  let hazir = null; // Promise<pyodide>
  let cikti = null; // o an yazılan çıktı alanı
  const TURTLE_PY = `
import math as _m
_komutlar = []
_ekran = {"bg": "white"}
def _renk(a):
    if len(a) == 1:
        a = a[0]
    if isinstance(a, (tuple, list)):
        r, g, b = a[:3]
        if max(r, g, b) <= 1 and Screen._mod == 1.0:
            r, g, b = r * 255, g * 255, b * 255
        return "rgb(%d,%d,%d)" % (r, g, b)
    return str(a)
class Turtle:
    def __init__(self, shape="classic", **k):
        self.x = 0.0; self.y = 0.0; self.a = 0.0; self.kalem = True; self.renk = "black"; self.dolgu = "black"
        self.kal = 1; self.dolguda = False; self.nokta = []; self.gorunur = True; self.id = len(_Turtles); _Turtles.append(self)
        _komutlar.append(["yeni", self.id])
    def _git(self, x, y):
        if self.kalem:
            _komutlar.append(["cizgi", self.x, self.y, x, y, self.renk, self.kal, self.id])
        else:
            _komutlar.append(["tasi", x, y, self.id])
        self.x, self.y = x, y
        if self.dolguda: self.nokta.append((x, y))
    def forward(self, d):
        self._git(self.x + d * _m.cos(_m.radians(self.a)), self.y + d * _m.sin(_m.radians(self.a)))
    fd = forward
    def backward(self, d): self.forward(-d)
    bk = back = backward
    def right(self, a): self.a = (self.a - a) % 360; _komutlar.append(["yon", self.a, self.id])
    rt = right
    def left(self, a): self.a = (self.a + a) % 360; _komutlar.append(["yon", self.a, self.id])
    lt = left
    def setheading(self, a): self.a = a % 360; _komutlar.append(["yon", self.a, self.id])
    seth = setheading
    def heading(self): return self.a
    def penup(self): self.kalem = False
    pu = up = penup
    def pendown(self): self.kalem = True
    pd = down = pendown
    def isdown(self): return self.kalem
    def goto(self, x, y=None):
        if y is None: x, y = x
        self._git(float(x), float(y))
    setpos = setposition = goto
    def setx(self, x): self.goto(x, self.y)
    def sety(self, y): self.goto(self.x, y)
    def home(self): self.goto(0, 0); self.setheading(0)
    def position(self): return (round(self.x, 2), round(self.y, 2))
    pos = position
    def xcor(self): return round(self.x, 2)
    def ycor(self): return round(self.y, 2)
    def distance(self, x, y=None):
        if y is None: x, y = x
        return _m.hypot(self.x - x, self.y - y)
    def pensize(self, w=None):
        if w is None: return self.kal
        self.kal = w
    width = pensize
    def pencolor(self, *a):
        if a: self.renk = _renk(a)
        return self.renk
    def fillcolor(self, *a):
        if a: self.dolgu = _renk(a)
        return self.dolgu
    def color(self, *a):
        if len(a) == 2 and not all(isinstance(v, (int, float)) for v in a):
            self.renk = _renk((a[0],)); self.dolgu = _renk((a[1],))
        elif a:
            self.renk = self.dolgu = _renk(a)
        return (self.renk, self.dolgu)
    def begin_fill(self): self.dolguda = True; self.nokta = [(self.x, self.y)]
    def end_fill(self):
        if self.dolguda and len(self.nokta) > 2:
            _komutlar.append(["dolgu", self.nokta[:], self.dolgu, self.id])
        self.dolguda = False
    def circle(self, r, extent=360, steps=None):
        n = steps or max(12, int(abs(extent) / 6))
        adim = extent / n
        uz = 2 * abs(r) * _m.sin(_m.radians(abs(adim) / 2))
        yon = 1 if r >= 0 else -1
        for _ in range(n):
            self.a += yon * adim / 2
            self.forward(uz if extent >= 0 else -uz)
            self.a += yon * adim / 2
        self.a %= 360
        _komutlar.append(["yon", self.a, self.id])
    def dot(self, size=None, *color):
        _komutlar.append(["nokta", self.x, self.y, size or max(self.kal + 4, self.kal * 2), _renk(color) if color else self.renk, self.id])
    def write(self, arg, move=False, align="left", font=("Arial", 8, "normal")):
        _komutlar.append(["yazi", self.x, self.y, str(arg), self.renk, align, list(font), self.id])
    def stamp(self): self.dot(12)
    def speed(self, s=None): return 0
    def shape(self, s=None): return "classic"
    def shapesize(self, *a, **k): pass
    def hideturtle(self): self.gorunur = False; _komutlar.append(["gizle", self.id])
    ht = hideturtle
    def showturtle(self): self.gorunur = True; _komutlar.append(["goster", self.id])
    st = showturtle
    def isvisible(self): return self.gorunur
    def clear(self): _komutlar.append(["temizle", self.id])
    def reset(self): self.clear(); self.home()
    def towards(self, x, y=None):
        if y is None: x, y = x
        return _m.degrees(_m.atan2(y - self.y, x - self.x)) % 360
    def getscreen(self): return _ekranNesne
class Screen:
    _mod = 1.0
    def bgcolor(self, *a):
        if a: _ekran["bg"] = _renk(a); _komutlar.append(["arka", _ekran["bg"]])
        return _ekran["bg"]
    def title(self, t): pass
    def setup(self, *a, **k): pass
    def tracer(self, *a, **k): pass
    def update(self): pass
    def colormode(self, m=None):
        if m is None: return Screen._mod
        Screen._mod = m
    def exitonclick(self): pass
    def mainloop(self): pass
    def bye(self): pass
    def listen(self): pass
    def onkey(self, *a): pass
    def onclick(self, *a): pass
    def ontimer(self, *a): pass
    def delay(self, *a): pass
    def screensize(self, *a, **k): pass
_ekranNesne = Screen()
_Turtles = []
Pen = RawTurtle = Turtle
def _sifirla():
    global _varsayilan
    _komutlar.clear(); _Turtles.clear(); _ekran["bg"] = "white"; Screen._mod = 1.0
    _varsayilan = None
_varsayilan = None
def getturtle():
    global _varsayilan
    if _varsayilan is None: _varsayilan = Turtle()
    return _varsayilan
def _vekil(ad):
    def f(*a, **k): return getattr(getturtle(), ad)(*a, **k)
    return f
for _ad in ["forward","fd","backward","bk","back","right","rt","left","lt","setheading","seth","heading","penup","pu","up","pendown","pd","down","isdown","goto","setpos","setposition","setx","sety","home","position","pos","xcor","ycor","distance","pensize","width","pencolor","fillcolor","color","begin_fill","end_fill","circle","dot","write","stamp","speed","shape","shapesize","hideturtle","ht","showturtle","st","isvisible","clear","reset","towards"]:
    globals()[_ad] = _vekil(_ad)
def _ekranVekil(ad):
    def f(*a, **k): return getattr(_ekranNesne, ad)(*a, **k)
    return f
for _ad in ["bgcolor","title","setup","tracer","update","colormode","exitonclick","mainloop","bye","listen","onkey","onclick","ontimer","delay","screensize"]:
    globals()[_ad] = _ekranVekil(_ad)
done = mainloop
`;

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
        py.FS.writeFile("/home/pyodide/turtle.py", TURTLE_PY);
        await py.runPythonAsync("import sys\nif '/home/pyodide' not in sys.path: sys.path.insert(0, '/home/pyodide')");
        return py;
      })();
      hazir.catch(() => (hazir = null));
    }
    return hazir;
  }

  // Turtle komutlarını tuval üzerinde adım adım (canlandırarak) çizer
  function kaplumbagaCiz(alan, json) {
    const K = JSON.parse(json);
    const W = 460, H = 380, cv = document.createElement("canvas");
    const oran = window.devicePixelRatio || 1;
    cv.width = W * oran; cv.height = H * oran; cv.className = "kaplumbaga"; cv.style.width = W + "px"; cv.style.maxWidth = "100%";
    alan.appendChild(cv);
    const g = cv.getContext("2d"); g.scale(oran, oran);
    // ölçek: çizim sığmazsa küçült
    let mx = 10;
    K.forEach((k) => { if (k[0] === "cizgi") mx = Math.max(mx, Math.abs(k[1]), Math.abs(k[2]), Math.abs(k[3]), Math.abs(k[4])); if (k[0] === "tasi") mx = Math.max(mx, Math.abs(k[1]), Math.abs(k[2])); });
    const s = Math.min(1, (Math.min(W, H) / 2 - 15) / mx);
    const X = (x) => W / 2 + x * s, Y = (y) => H / 2 - y * s;
    let arka = "white";
    const tk = {}; // kaplumbağa durumları
    const adimlar = K.filter((k) => k[0] === "cizgi").length;
    const hiz = Math.max(1, Math.ceil(adimlar / 120)); // ~2 saniyede bitir
    let i = 0, sahne = [];
    function okUc() {
      Object.values(tk).forEach((d) => {
        if (!d.g) return;
        g.save(); g.translate(X(d.x), Y(d.y)); g.rotate(-d.a * Math.PI / 180);
        g.fillStyle = d.r || "black"; g.beginPath(); g.moveTo(9, 0); g.lineTo(-6, 5); g.lineTo(-3, 0); g.lineTo(-6, -5); g.closePath(); g.fill(); g.restore();
      });
    }
    function yeniden() {
      g.fillStyle = arka; g.fillRect(0, 0, W, H);
      sahne.forEach((f) => f()); okUc();
    }
    function uygula(k) {
      const id = k[k.length - 1];
      if (k[0] === "yeni") tk[k[1]] = { x: 0, y: 0, a: 0, g: true };
      else if (k[0] === "arka") arka = k[1];
      else if (k[0] === "cizgi") {
        const [, x1, y1, x2, y2, r, w] = k;
        sahne.push(() => { g.strokeStyle = r; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(X(x1), Y(y1)); g.lineTo(X(x2), Y(y2)); g.stroke(); });
        Object.assign(tk[id] || (tk[id] = { g: true, a: 0 }), { x: x2, y: y2, r });
      } else if (k[0] === "tasi") Object.assign(tk[id] || (tk[id] = { g: true, a: 0 }), { x: k[1], y: k[2] });
      else if (k[0] === "yon") (tk[id] || (tk[id] = { g: true, x: 0, y: 0 })).a = k[1];
      else if (k[0] === "dolgu") { const [, n, r] = k; sahne.push(() => { g.fillStyle = r; g.beginPath(); n.forEach(([x, y], j) => (j ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.closePath(); g.fill(); }); }
      else if (k[0] === "nokta") { const [, x, y, sz, r] = k; sahne.push(() => { g.fillStyle = r; g.beginPath(); g.arc(X(x), Y(y), sz * s / 2, 0, 7); g.fill(); }); }
      else if (k[0] === "yazi") { const [, x, y, m, r, hz, f] = k; sahne.push(() => { g.fillStyle = r; g.font = `${f[2] === "bold" ? "bold " : ""}${Math.round((f[1] || 8) * 1.3)}px ${f[0] || "Arial"}`; g.textAlign = hz === "center" ? "center" : hz === "right" ? "right" : "left"; g.fillText(m, X(x), Y(y)); }); }
      else if (k[0] === "gizle") tk[id] && (tk[id].g = false);
      else if (k[0] === "goster") tk[id] && (tk[id].g = true);
      else if (k[0] === "temizle") sahne = [];
    }
    function kare() {
      let n = 0;
      while (i < K.length && n < hiz) { if (K[i][0] === "cizgi") n++; uygula(K[i++]); }
      yeniden();
      if (i < K.length) requestAnimationFrame(kare);
    }
    kare();
  }

  // Veri bilimi desteği: paketler, örnek CSV dosyaları, matplotlib grafikleri
  const VERI = (window.SITE_KOK || "") + "assets/veri/";
  const OTO_IMPORT = [
    [/\bpd\./, "import pandas as pd"], [/\bnp\./, "import numpy as np"], [/\bplt\./, "import matplotlib.pyplot as plt"],
    [/\bLinearRegression\b/, "from sklearn.linear_model import LinearRegression"],
    [/\btrain_test_split\b/, "from sklearn.model_selection import train_test_split"],
    [/\bmean_absolute_error\b/, "from sklearn.metrics import mean_absolute_error"],
    [/\baccuracy_score\b/, "from sklearn.metrics import accuracy_score"],
    [/\b(DecisionTreeClassifier|export_text)\b/, "from sklearn.tree import DecisionTreeClassifier, export_text"],
  ];
  const GRAFIK_PY = `
import matplotlib
matplotlib.use("agg")
import matplotlib.pyplot as plt, io as _io, base64 as _b64, js as _js
def _goster(*a, **k):
    for _n in plt.get_fignums():
        _f = plt.figure(_n); _b = _io.BytesIO()
        _f.savefig(_b, format="png", dpi=90, bbox_inches="tight")
        _js._pyGrafik(_b64.b64encode(_b.getvalue()).decode())
    plt.close("all")
plt.show = _goster
`;
  let grafikHazir = false;
  window._pyGrafik = (b64) => {
    if (!cikti) return;
    const im = document.createElement("img"); im.className = "py-grafik"; im.src = "data:image/png;base64," + b64; im.alt = "";
    cikti.appendChild(im);
  };
  function veriBilimi(kod) { return /^\s*(import|from)\s+(pandas|numpy|matplotlib|sklearn|scipy)\b/m.test(kod) || OTO_IMPORT.some(([r]) => r.test(kod)); }
  function otoImport(kod) {
    // kodda kullanılan ama içe aktarılmamış bilinen kütüphane adları
    return OTO_IMPORT.filter(([r, imp]) => {
      if (!r.test(kod)) return false;
      const ad = imp.split(/[\s,]+/).pop();
      return !new RegExp("^\\s*(import|from)\\b[^\\n]*\\b" + ad + "\\b", "m").test(kod) && !new RegExp("^\\s*" + ad + "\\s*=", "m").test(kod);
    }).map(([, imp]) => imp);
  }
  async function csvHazirla(py, kod, alan, t, yeniden) {
    const adlar = [...new Set([...kod.matchAll(/["']([\w.-]+\.csv)["']/g)].map((m) => m[1]))];
    for (const ad of adlar) {
      if (new RegExp("open\\(\\s*[\"']" + ad.replace(/\./g, "\\.") + "[\"']\\s*,\\s*[\"']w").test(kod)) continue; // kod bu dosyayı kendisi yazıyor
      let var_ = false;
      try { py.FS.stat(ad); var_ = true; } catch (e) {}
      if (!var_) {
        try {
          const r = await fetch(VERI + (new URLSearchParams(location.search).get("s") || "0") + "/" + ad);
          if (r.ok) { py.FS.writeFile(ad, new Uint8Array(await r.arrayBuffer())); var_ = "ornek"; }
        } catch (e) {}
      }
      if (var_ === "ornek" || (var_ && py._ornekler && py._ornekler.has(ad))) {
        (py._ornekler || (py._ornekler = new Set())).add(ad);
        const not = document.createElement("div"); not.className = "py-veri";
        not.innerHTML = `📄 <span>${t("py_ornek").replace("{d}", ad)}</span> <label class="py-yukle">📂 ${t("py_kendi")}<input type="file" accept=".csv,text/csv" hidden></label>`;
        not.querySelector("input").addEventListener("change", async (e) => {
          const f = e.target.files[0]; if (!f) return;
          py.FS.writeFile(ad, new Uint8Array(await f.arrayBuffer())); py._ornekler.delete(ad); yeniden();
        });
        alan.insertBefore(not, alan.children[1] || null);
      }
    }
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
        // Parça kodlarda (import ve Turtle() satırı önceki kutudaysa) kaplumbağa nesnesi kendiliğinden tanımlanır
        const tanimsiz = new Set();
        for (const m of kod.matchAll(/\b([A-Za-z_]\w*)\.(forward|fd|backward|bk|back|right|rt|left|lt|penup|pu|pendown|pd|goto|setheading|circle|dot|color|pencolor|fillcolor|begin_fill|end_fill|pensize|speed|hideturtle)\(/g)) {
          const ad = m[1];
          if (ad !== "turtle" && !new RegExp("(^|\\n)\\s*" + ad + "\\s*=|\\b(as|for)\\s+" + ad + "\\b|def\\s+\\w+\\([^)]*\\b" + ad + "\\b").test(kod)) tanimsiz.add(ad);
        }
        const kaplumbaga = /\bturtle\b/.test(kod) || tanimsiz.size > 0;
        const onKod = p.dataset.onkod || "";
        const vb = veriBilimi(kod + "\n" + onKod);
        const onEk = (tanimsiz.size ? "import turtle\n" + [...tanimsiz].map((ad) => ad + " = turtle.Turtle()\n").join("") : "") + (vb ? otoImport(kod).map((x) => x + "\n").join("") : "");
        try {
          if (vb) {
            const bilgi = document.createElement("span"); bilgi.className = "bilgi"; bilgi.textContent = t("py_paket") + "\n"; alan.appendChild(bilgi);
            await py.loadPackagesFromImports(onKod + "\n" + onEk + kod + (/\bplt\b|matplotlib/.test(kod + onKod) ? "\nimport matplotlib" : ""));
            bilgi.remove();
            if (/\bplt\b|matplotlib/.test(kod + onKod) && !grafikHazir) { await py.runPythonAsync(GRAFIK_PY); grafikHazir = true; }
            await csvHazirla(py, onKod + "\n" + kod, alan, t, () => calistir.click());
            if (onKod) {
              const sus = cikti; cikti = null;
              try { await py.runPythonAsync(onKod); } catch (e) {} finally { cikti = sus; }
              yaz(t("py_onkod"), "bilgi");
            }
          }
          if (kaplumbaga) await py.runPythonAsync("import turtle as _t\n_t._sifirla()");
          const sonuc = await py.runPythonAsync(onEk + kod);
          if (vb && sonuc !== undefined && sonuc !== null) { yaz(String(sonuc)); if (sonuc.destroy) sonuc.destroy(); }
          if (vb && grafikHazir) await py.runPythonAsync("_goster()");
        } catch (err) {
          const satirlar = String(err.message || err).trim().split("\n");
          yaz(satirlar[satirlar.length - 1], "hata");
          if (/NameError/.test(err.message)) yaz(t("hata_isim"), "ipucu");
          if (/FileNotFoundError/.test(err.message)) yaz(t("py_dosya_yok"), "ipucu");
          if (vb && grafikHazir) { try { await py.runPythonAsync("_goster()"); } catch (e) {} }
        }
        if (kaplumbaga) {
          try { kaplumbagaCiz(alan, py.runPython("import turtle as _t, json\njson.dumps(_t._komutlar)")); } catch (e) { yaz(String(e), "hata"); }
        } else if (alan.childNodes.length === once && !alan.querySelector(".py-grafik")) yaz(t("cikti_yok"), "bilgi");
        calistir.disabled = false; calistir.innerHTML = eski;
      });
    });
  }

  return { bagla };
})();
