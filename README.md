# Tını Müzik Stüdyosu Yönetim Paneli

- Hazırlayan: Miraç Türkoğlu
- Ders: BPR215 İnternet Programcılığı I
- Kullanıcı: Stüdyo yöneticisi

## Salonlar ve dersler

- Piyano Odası: Piyano, Şan
- Davul Odası: Davul, Elektro Gitar
- Prova Salonu: Klasik Gitar, Bağlama, Grup Provası

Tını Müzik Stüdyosu'nun yöneticisi bu panelde stüdyonun oda, üye ve eğitmen sayısını, günün ders programını ve her odada bugün kaç ders olduğunu tek ekranda görür. İlerleyen aşamalarda üyelerin aidatları, eğitmen atamaları ve eğitmen ücretleri de aynı panelden takip edilecektir.

## Teknik bilgiler

- Node.js: 24.22.3 LTS | npm: 11.9.0
- react: 19.2.9 | react-dom: 19.2.9
- vite: 8.3.6 | @vitejs/plugin-react: 6.3.0
- Dil ve stil: JavaScript, JSX, CSS
- Branch'ler: main, developer

## Yerelde çalıştırma

1. Repo klasöründe `npm ci` çalıştırın.
2. `npm run dev` yazın.
3. Terminaldeki Local adresini açın.

## Dosya yapısı (12. hafta)

| Dosya | Görevi |
|---|---|
| `src/data/studioData.js` | Mock veri: stüdyo adı, odalar, üyeler, eğitmenler, dersler |
| `src/App.jsx` | Yalnızca parçaları birleştirir: `DashboardLayout` içinde `HomePage` |
| `src/layouts/DashboardLayout.jsx` | Ortak iskelet: `Sidebar`, `Toolbar`, `<main>{children}</main>`, `AppFooter` |
| `src/pages/HomePage.jsx` | Ana sayfanın içeriği: üç `StatCard`, ders programı ve oda kullanımı |
| `src/components/StatCard.jsx` | `label`, `value` ve `icon` prop'larıyla tek özet kartı |
| `src/components/ScheduleTable.jsx` | `rows` prop'undaki dersleri `map` ile tablo satırına çevirir |
| `src/components/RoomUsage.jsx` | Her oda için bugünkü ders sayısını `filter` ile sayar, çubukla gösterir |
| `src/utils/roomClass.js` | Odaya göre renk class'ı (`room-1/2/3`) veren ortak fonksiyon |
| `src/components/Toolbar.jsx` | Stüdyo adı, panel başlığı ve bugünün tarihi |
| `src/components/Sidebar.jsx` | `#overview`, `#program` ve `#rooms` bölümlerine giden menü |
| `src/components/AppFooter.jsx` | Alt bilgi |
| `src/App.css` | Bütün görünüm kuralları |
| `ekran-goruntuleri/` | Tasarım kararının önce/sonra ekranları |

Veri akışı örneği: `studioData.js` üyeleri tutar → `HomePage` `members.length` ile sayıyı hesaplar → `StatCard` `value` olarak gösterir.

## Tasarım kararı (12. hafta)

Kullanıcı ders programına bakarken aynı odadaki dersleri ayırt etmekte zorlanıyordu; oda sütunu düz metindi. `ScheduleTable.jsx` dosyasında oda adını renkli bir etikete (`room-badge`) çevirdim (class'ı `src/utils/roomClass.js` verir) ve `App.css` dosyasında her odaya sabit bir renk verdim (Piyano: mor, Davul: hardal, Prova: turkuaz). Sonucu önce/sonra ekranlarını aynı pencere genişliğinde (1280 px) karşılaştırarak doğruladım: Prova Salonu'ndaki üç ders (Klasik Gitar, Bağlama ve Grup Provası) artık aynı renkle tek bakışta ayırt ediliyor.

| Önce | Sonra |
|---|---|
| ![Oda sütunu düz metin](ekran-goruntuleri/oda-renkleri-once.jpg) | ![Oda sütunu renkli etiket](ekran-goruntuleri/oda-renkleri-sonra.jpg) |

Aynı renkler "Oda Kullanımı" bölümündeki çubuklarda da kullanılır; böylece tablodaki etiket ile çubuk birbirine bağlanır.

Ek olarak ders listesi boş olduğunda tablo yerine "Bugün için planlanmış ders yok." metni gösterilir.
