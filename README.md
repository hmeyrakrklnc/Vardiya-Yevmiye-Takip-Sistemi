# Vardiya&Yevmiye İşçi Takip Sistemi

Mobil öncelikli, React + TypeScript ile hazırlanmış iş, işçi, yoklama ve ödeme takip arayüzü.

Bu uygulamayı, günlük yevmiye usulü çalışan ekiplerin ve saha koordinasyonunun gerçek işleyişini gözlemlenerek ortaya çıkardım. Sahada işlerin çoğu zaman kağıt, defter veya dağınık mesajlaşmalar üzerinden yürütüldüğü; gün sonunda kimin geldiğinin, kaç gün çalışıldığının, işçi başına net hak edişin ve işveren–işçi yevmiye farkının manuel hesaplanırken hata payı doğurduğunu gördüm.

Bu gözlemler doğrultusunda sistem; ekibin hızlı yoklamasını alabilen, iş bazlı işveren/işçi yevmiye farkını netleştiren ve bekleyen ödemeleri tek ekranda görünür kılan pratik bir iş takip paneli olarak tasarlandı.

## Öne Çıkan Özellikler

- **Günün Özeti (`Ana sayfa`):** Aktif iş sayısı, günlük çalışan/yoklama durumu, tahmini brüt kazanç, işverenden alınacak tutar, işçi yevmiyeleri ve bekleyen ödemelerin anlık özeti.
- **İş Yönetimi (`İşler`):** Aktif, planlanan ve tamamlanan işlerin listelenmesi; iş bazında lokasyon, tarih bilgisi, **işveren yevmiyesi** ve **işçi yevmiyesi** tanımları.
- **Günlük Yoklama (`Yoklama`):** Tarih seçimi, ekip/iş seçimi, hızlı arama ve işçi bazlı katılım işaretleme ile tamamlanma oranı takibi.
- **İşçi Hak Ediş ve Ödeme Takibi (`İşçiler`):** Toplam çalışma günü, toplam hak ediş, ödenen tutar, kalan bakiye ve ödeme durumlarının tek ekrandan izlenmesi.


### 1. Günün Özeti
Günlük operasyon durumunu, aktif işleri ve finansal özeti tek bakışta sunar.

<img width="1000" height="500" alt="Ekran görüntüsü 2026-12-19 142821" src="https://github.com/user-attachments/assets/177096a6-fa97-4be4-b0b3-da9911c094a9" />


### 2. İş Yönetimi
İşleri durumlarına göre filtreleme ve işveren ile işçi yevmiye tutarlarını karşılaştırmalı görüntüleme ekranı.

<img width="1000" height="500" alt="Ekran görüntüsü 2026-12-19 142843" src="https://github.com/user-attachments/assets/439a4119-500a-4ad1-b7be-3cba675b7e91" />


### 3. Günlük Yoklama
Seçilen tarih ve işe göre ekip yoklamasını alma ve ilerleme durumunu takip etme ekranı.

<img width="1896" height="907" alt="Ekran görüntüsü 2026-12-19 142907" src="https://github.com/user-attachments/assets/64da73a0-1360-4429-a709-ec9cc6147a7b" />


### 4. İşçiler, Hak Ediş ve Ödemeler
Çalışılan gün sayısına göre hak edişleri, yapılan ödemeleri ve kalan borç/alacak bakiyelerini gösterir.

<img width="1896" height="907" alt="Ekran görüntüsü 2026-12-19 142855" src="https://github.com/user-attachments/assets/e3a8d273-028c-42ec-a97c-331e409ec7d6" />
