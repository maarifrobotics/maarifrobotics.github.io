# Maarif Robotics · Robotik Kodlama Müfredatları

Site adresi: https://maarifrobotics.github.io

## Klasör yapısı

```
index.html              → Ana sayfa (sınıf kartları)
sinif.html              → Sınıf sayfası (sinif.html?s=3)
assets/                 → Tasarım (style.css), kodlar (app.js), logo, yazı tipi
data/siniflar.json      → Hangi sınıfların yayında olduğu
data/sinif-3.json       → 3. sınıfın haftaları, kazanımları, dosyaları
dosyalar/3-sinif/       → 3. sınıfın indirilebilir PDF'leri
```

## Yeni sınıf eklemek

Yeni sınıfın Word ders planını ve çalışma kâğıdı PDF'ini Claude'a gönderin.
Size `data/sinif-N.json`, güncellenmiş `data/siniflar.json` ve `dosyalar/N-sinif/`
klasörü hazırlanır. Bunları depoya yüklemeniz yeterlidir; HTML'e dokunmanız gerekmez.
