# Yevmiye — İşçi Takip

Mobil öncelikli, React + TypeScript ile hazırlanmış iş, işçi, yoklama ve ödeme takip arayüzü.

## Başlatma

Node.js kurulu olduktan sonra proje klasöründe:

```sh
npm install
npm run dev
```

Arayüz şu an demo kayıtlarını tarayıcının `localStorage` alanında saklar. Sunucuya veya veritabanına bağlantısı yoktur. İşçi ve iş kayıtları, yoklamalar ve ödemeler aynı tarayıcıda saklanır.

Üst dizindeki `manifest.webmanifest` ve `icon.svg`, site HTTPS üzerinden yayınlandığında telefonun ana ekranına kısayol ekleme akışına hazırdır. Gerçek kullanıcı verileriyle kullanılmadan önce arka uç ve kimlik doğrulama eklenmelidir.
