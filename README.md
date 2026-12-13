# Nabız Dans Akademi Yönetim Paneli

- Hazırlayan: Miraç Türkoğlu
- Ders: BPR215 İnternet Programcılığı I
- Kullanıcı: Stüdyo yöneticisi

## Salonlar ve dersler

- Ayna Salonu: Hip Hop, Salsa
- Ahşap Salon: Bale, Çağdaş Dans
- Teras Salonu: Zumba, Tango

Nabız Dans Akademi'nin yöneticisi bu panelde stüdyonun salon, üye ve eğitmen sayısını ve günün ders programını tek ekranda görür. İlerleyen aşamalarda üyelerin aidatları, eğitmen atamaları ve eğitmen ücretleri de aynı panelden takip edilecektir.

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
| `src/data/studioData.js` | Mock veri: stüdyo adı, salonlar, üyeler, eğitmenler, ders oturumları |
| `src/App.jsx` | Yalnızca parçaları birleştirir: `DashboardLayout` içinde `HomePage` |
| `src/layouts/DashboardLayout.jsx` | Ortak iskelet: `Sidebar`, `Toolbar`, `<main>{children}</main>`, `AppFooter` |
| `src/pages/HomePage.jsx` | Ana sayfanın içeriği: üç `StatCard` ve ders programı |
| `src/components/StatCard.jsx` | `label` ve `value` prop'larıyla tek özet kartı |
| `src/components/ScheduleTable.jsx` | `rows` prop'undaki oturumları `map` ile tablo satırına çevirir |
| `src/components/Toolbar.jsx` | Stüdyo adı ve panel başlığı |
| `src/components/Sidebar.jsx` | `#overview` ve `#program` bölümlerine giden menü |
| `src/components/AppFooter.jsx` | Alt bilgi |
| `src/App.css` | Bütün görünüm kuralları |

Veri akışı örneği: `studioData.js` üyeleri tutar → `HomePage` `members.length` ile sayıyı hesaplar → `StatCard` `value` olarak gösterir.

## Tasarım kararı (12. hafta)

Kullanıcı ders programına bakarken aynı salondaki dersleri ayırt etmekte zorlanıyordu; salon sütunu düz metindi. `ScheduleTable.jsx` dosyasında salon adını renkli bir etikete (`room-badge`) çevirdim ve `App.css` dosyasında her salona sabit bir renk verdim (Ayna: mercan, Ahşap: hardal, Teras: yeşil). Sonucu önce/sonra ekranlarını aynı pencere genişliğinde karşılaştırarak doğruladım: Ayna Salonu'ndaki iki ders (Hip Hop ve Salsa) artık aynı renkle tek bakışta ayırt ediliyor.

Ek olarak ders listesi boş olduğunda tablo yerine "Bugün için planlanmış ders yok." metni gösterilir.
