# Mimari notları

## Katmanlar

- `src/pages/*`: Her sekmenin ekranı ayrı dosyada (ana sayfa, işler, işçiler, yoklama).
- `src/components/*`: Sekmeler arasında paylaşılan formlar ve modal pencereler.
- `src/shared/domain`: Uygulamanın ortak iş modelleri ve kuralları; React veya veritabanına bağlı değildir.
- `src/shared/infrastructure`: Tarayıcı depolama ve ileride API istemcisi gibi dış dünya adaptörleri.
- `src/app`: Uygulama kabuğu, yönlendirme, sağlayıcılar ve başlangıç yapılandırması.

Ekranlar doğrudan `localStorage` veya HTTP çağırmamalı. Özellikler bir repository/service arayüzü tüketmeli; bugünkü yerel adaptör daha sonra API adaptörüyle değiştirilebilir. Backend sözleşmelerini `src/shared/domain` modellerine göre eşleştirin, API DTO'larını UI modellerinden ayrı tutun.

## Giriş altyapısı

Login henüz etkin değil. Eklendiğinde `AuthProvider` ve `AuthRepository` `src/features/auth` altında tanımlanmalı; route koruması `src/app` katmanında olmalı. Token saklama/yenileme yöntemi backend kararıyla belirlenmeli; parola veya token `localStorage`'a yazılmamalı. Çok kullanıcılı veriler API tarafında kullanıcı/işletme kimliğiyle ayrılmalı.

## Veri sınırları

Yoklama anahtarı iş + tarih + işçi; ödeme ayrı bir işlem kaydıdır. Bu ayrım farklı işlerdeki yoklamayı ve kısmi ödemeleri destekler. UI bileşenleri yalnızca bu modelleri görmeli; veritabanı tablo isimlerini bilmemeli.
