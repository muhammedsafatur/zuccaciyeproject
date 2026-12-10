# Züccaciye ürün kataloğu

Next.js App Router ve Material UI ile hazırlanmış Türkçe katalog prototipi. Ürün listesi, kategori/marka/renk ve stok filtreleri, fiyat aralığı, arama, sıralama ve sayfalama var. Örnek ürünler yerel dosyadan geliyor; gerçek envanter, ödeme, sepet veya yönetici paneli yok.

## Yerelde çalıştır

Node.js 24 ve npm ile:

```sh
npm ci
npm run dev
# http://localhost:3000
```

`/products` ürün kataloğudur; `/about` ve `/contact` metin sayfalarıdır. Örnek marka ve uzak ürün görsellerini gerçek ürün verileriyle değiştirmeden yayınlama. Örnek görsel adresleri yerel katalog simgesine düşer.

## Doğrulama

```sh
npm test
npm run lint
npm run build
```

Arama Türkçe büyük/küçük harf kurallarını kullanır. Filtre seçenekleri katalogdaki mevcut tür, marka ve renklerden çıkar. Bakım dalı Next.js 15’in yamalı sürümüne geçer; bir mağaza dağıtımı değildir.

Bakım doğrulaması: üç katalog testi, ESLint, production derlemesi ve dört sayfa için yerel HTTP isteği geçti. 390 px Chromium’da marka seçimi, Türkçe arama ve sonuç yok ekranı denendi. Üretim bağımlılıkları taramasında hâlâ 7 uyarı var; bu dal güvenlik incelemesinin veya yayına alma kararının yerine geçmez.
