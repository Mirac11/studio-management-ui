# Tını Müzik Stüdyosu Yönetim Paneli

- Hazırlayan: Miraç Türkoğlu
- Dersler: BPR215 İnternet Programcılığı I · Yazılım Mimarisi (ortak final projesi)
- Kullanıcı: Stüdyo yöneticisi

## Salonlar ve dersler

- Piyano Odası: Piyano, Şan
- Davul Odası: Davul, Elektro Gitar
- Prova Salonu: Klasik Gitar, Bağlama, Grup Provası

Tını Müzik Stüdyosu'nun yöneticisi bu panelde üyeleri, salonları, eğitmenleri, ders türlerini, haftalık ders programını, üyelerin oturum kayıtlarını, aidatları ve tahsilat raporlarını yönetir. Bütün veri kendi çalıştırdığımız **Studio Management API** üzerinden gelir; API veriyi Supabase PostgreSQL'de saklar. React, Supabase'e doğrudan bağlanmaz.

- UI reposu: `studio-management-ui` (bu repo)
- API reposu: `studio-management-api` (C# .NET 10, Controller → Service → Repository)

## Teknik bilgiler

- Node.js: 24 LTS veya üstü | npm 11
- react / react-dom 19.2.9, react-router-dom 7, vite 8.3.6
- Dil ve stil: JavaScript, JSX, CSS (kütüphanesiz)
- Branch'ler: `main` (teslim), `developer` (geliştirme)

## Çalıştırma

Önce API, sonra arayüz:

1. **API:** `studio-management-api` klasöründe `dotnet run --launch-profile http` → `http://localhost:5050` (Swagger: `/swagger`). Supabase bağlantısı API README'sinde anlatılıyor.
2. **UI:** bu klasörde
   ```sh
   npm ci
   cp .env.example .env   # isteğe bağlı; varsayılan API adresi http://localhost:5050
   npm run dev
   ```
3. Terminaldeki `http://localhost:5173` adresini açın. API, CORS'ta yalnızca bu adrese izin verir.

`.env` içindeki `VITE_API_URL` API adresini değiştirir. API kapalıysa sayfalar "API'ye ulaşılamadı…" hatası ve **Tekrar dene** düğmesi gösterir.

## Sayfalar ve API uç noktaları

| Sayfa (adres) | Dosya | Kullandığı API |
|---|---|---|
| Genel Bakış `/` | `pages/HomePage.jsx` | `GET /api/dashboard/getDashboardSummary`, `GET /api/sessions/getTodaySessions`, `GET /api/rooms/getRooms` |
| Üyeler `/uyeler` | `pages/MembersPage.jsx` | `GET getMembers`, `POST createMember`, `DELETE deleteMember/{id}` |
| Üye detayı `/uyeler/:memberId` | `pages/MemberDetailPage.jsx` | `GET getMemberById`, `PUT updateMember`, `PUT updateMemberMonthlyFee`, `GET/PUT getMemberLessons/updateMemberLessons`, `GET /api/bookings/getMemberBookings/{id}`, `DELETE deleteBooking`, `GET /api/dues/getDues` |
| Ders Programı `/program` | `pages/SessionsPage.jsx` | `GET getSessions?date=&roomId=`, `GET getWeekSessions?date=`, `POST createSession`, `PUT updateSession/{id}`, `DELETE deleteSession/{id}` |
| Oturum detayı `/program/:sessionId` | `pages/SessionDetailPage.jsx` | `GET getSessionById`, `GET /api/bookings/getSessionBookings/{id}`, `POST createBooking`, `DELETE deleteBooking/{id}` |
| Salonlar `/salonlar` | `pages/RoomsPage.jsx` | `GET/POST/PUT/DELETE /api/rooms/...` |
| Eğitmenler `/egitmenler` | `pages/TrainersPage.jsx` | `GET/POST/PUT/DELETE /api/trainers/...` (ad + saatlik ücret) |
| Ders Türleri `/ders-turleri` | `pages/LessonTypesPage.jsx` | `GET/POST/PUT/DELETE /api/lesson-types/...` |
| Aidatlar `/aidatlar` | `pages/DuesPage.jsx` | `GET getDues?period=&status=`, `POST createDue`, `PUT updateDueStatus/{memberId}/{period}`, `DELETE deleteDue/{memberId}/{period}` |
| Raporlar `/raporlar` | `pages/ReportsPage.jsx` | `GET /api/reports/getCollectionReport?date=` (+ CSV için `getDues?status=pending`) |

Sayfalar `fetch` yazmaz: her alanın çağrıları `src/services/` altındaki kendi dosyasındadır, hepsi `apiClient.js` içindeki `request` fonksiyonundan geçer.

## Hazır gelen / değiştirilen / eklenen

### Hazır gelen (başlangıç)

- `main` dalındaki Vite + React başlangıç projesi ("Create React starter").
- Derste (Faz 1 ve 12. hafta) hazırlanan statik panel: `DashboardLayout`, `Sidebar`, `Toolbar`, `AppFooter`, `StatCard`, `ScheduleTable`, `RoomUsage` ve mock veriyle çalışan `HomePage`.

### Değiştirilen

- `main.jsx`: uygulama `BrowserRouter` içine alındı.
- `App.jsx`: tek sayfa yerine `Routes`; bütün sayfalar `DashboardLayout` içinde açılır.
- `DashboardLayout.jsx`: `children` yerine `<Outlet />`.
- `Sidebar.jsx`: `#bölüm` bağlantıları yerine `NavLink` ile 8 sayfa; açık sayfa vurgulanır, mobilde yatay kayan menü.
- `HomePage.jsx`: kart sayıları ve bugünün dersleri mock diziden değil API'den gelir.
- `ScheduleTable.jsx`, `RoomUsage.jsx`, `roomClass.js`: salon kimliğiyle çalışır, ders adı oturum detayına bağlantıdır.
- `studioData.js`: mock diziler kaldırıldı; yalnızca stüdyo adı/iletişimi yerelde kaldı (API'de bunun için uç nokta yok).
- `App.css`: tablolar, formlar, düğmeler, uyarılar, durum etiketleri ve mobil kurallarla genişletildi.

### Eklenen

- **Servis katmanı** `src/services/`: `apiClient.js` (adres, JSON, hata mesajı) + alan başına bir dosya.
- **Ortak parçalar:** `useApiData` hook'u (yükleniyor / hata / veri + `reload`), `StatusMessage` (yükleniyor, boş, hata + Tekrar dene), `Alert` (işlem sonucu), `FormField` (alan altı hata), `PageHeader`, `CatalogCrud` (Salonlar, Eğitmenler, Ders Türleri aynı bileşeni kullanır), `SessionForm`, `WeekCalendar`.
- **Sayfalar:** Üyeler, Üye detayı, Ders Programı, Oturum detayı, Salonlar, Eğitmenler, Ders Türleri, Aidatlar, Raporlar, Bulunamadı.
- **Form doğrulama (arayüz):** `utils/validation.js` boş/kısa ad, geçersiz tutar, `SS.dd` saat biçimini istek göndermeden yakalar; API'nin 400/409 nedenleri de aynı yerde gösterilir.
- **Ek özellikler:** haftalık ders takvimi (Pazartesi–Pazar, önceki/sonraki hafta), raporu CSV olarak indirme (`utils/csv.js`), üye arama, aidat listesinde görünen toplamlar.

## Dosya yapısı

| Klasör / dosya | Görevi |
|---|---|
| `src/App.jsx` | Adres → sayfa eşlemesi (`Routes`) |
| `src/layouts/DashboardLayout.jsx` | Ortak iskelet: `Sidebar`, `Toolbar`, `<Outlet />`, `AppFooter` |
| `src/pages/` | Her ekran bir dosya; adres parametresi `useParams` ile okunur |
| `src/components/` | Tekrar kullanılan parçalar (kart, tablo, form alanı, durum mesajı, takvim…) |
| `src/services/` | API çağrıları; sayfalar yalnızca bu fonksiyonları çağırır |
| `src/hooks/useApiData.js` | Bir sayfanın veri yükleme durumunu yönetir |
| `src/utils/` | Biçimlendirme (para, tarih), doğrulama, silme onayı, CSV, salon rengi |
| `src/data/studioData.js` | Stüdyo adı ve iletişim (yerel) |
| `src/App.css` | Bütün görünüm kuralları |
| `ekran-goruntuleri/` | Tasarım kararının önce/sonra ekranları |

Veri akışı örneği (üye silme): `MembersPage` satırındaki **Sil** → `confirmDelete` onayı → `memberService.deleteMember(member.id)` → `DELETE /api/members/deleteMember/{id}` → 204 ise `reload()` listeyi API'den yeniden okur; 409 ise API'nin nedeni kırmızı uyarıda görünür.

## Tasarım kararı (12. hafta)

Kullanıcı ders programına bakarken aynı odadaki dersleri ayırt etmekte zorlanıyordu; oda sütunu düz metindi. `ScheduleTable.jsx` dosyasında oda adını renkli bir etikete (`room-badge`) çevirdim (class'ı `src/utils/roomClass.js` verir; final sürümde renk salonun API'deki kimliğinden gelir, yeni salonlar üç rengi sırayla kullanır) ve `App.css` dosyasında her odaya sabit bir renk verdim (Piyano: mor, Davul: hardal, Prova: turkuaz). Sonucu önce/sonra ekranlarını aynı pencere genişliğinde (1280 px) karşılaştırarak doğruladım: Prova Salonu'ndaki üç ders (Klasik Gitar, Bağlama ve Grup Provası) artık aynı renkle tek bakışta ayırt ediliyor.

| Önce | Sonra |
|---|---|
| ![Oda sütunu düz metin](ekran-goruntuleri/oda-renkleri-once.jpg) | ![Oda sütunu renkli etiket](ekran-goruntuleri/oda-renkleri-sonra.jpg) |

Aynı renkler "Oda Kullanımı" bölümündeki çubuklarda da kullanılır; böylece tablodaki etiket ile çubuk birbirine bağlanır.

Ek olarak ders listesi boş olduğunda tablo yerine "Bugün için planlanmış ders yok." metni gösterilir.
