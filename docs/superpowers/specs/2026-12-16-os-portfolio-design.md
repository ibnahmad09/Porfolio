# Design — Port Portfolio OS Theme ke Laravel for Rust

Tanggal: 2026-12-16
Status: menunggu approval
Sumber: `../Portfolio_OS_Theme` (React 18 CRA + Redux + SCSS/UIKit)
Target: `my-portfolio` (Laravel for Rust + Inertia React 19 + TS + Tailwind v4)

## 1. Intent dan alasan

Memindahkan pengalaman "portfolio sebagai desktop Windows 10" ke stack Laravel for Rust yang sudah ada, supaya portfolio punya backend nyata (contact form, mail, 404) dan frontend yang konsisten dengan stack proyek, bukan CRA + Redux + SCSS yang sudah tidak dirawat.

## 2. Goals

- Tampilan dan interaksi khas Windows 10 tetap terasa: wallpaper, icon grid, window bisa digeser, minimize/maximize/close, taskbar, start menu, lock screen.
- Semua konten portfolio (about, experience, education, projects, skills, resume, contact) tersedia dan mudah diganti.
- Contact form benar-benar mengirim pesan lewat backend Rust (bukan EmailJS dari browser).
- Satu stack: React 19 + TypeScript + Tailwind v4, tanpa Redux/UIKit/Fluent UI.
- Halaman 404 tetap berupa "blue screen".

## 3. Non-goals

- Tema macOS (`/macOS`) tidak diporting.
- App dekoratif VSCode, JioSaavn, Word, Spreadsheet, dan Chrome (iframe Google sudah diblokir X-Frame-Options) tidak diporting.
- Firebase analytics, EmailJS, service worker/PWA, react-router, dan SSR-specific routing tidak diporting.
- Belum ada admin panel atau penyimpanan konten di database; konten berupa konstanta TypeScript.
- Belum ada shutdown screen (cukup Lock).

## 4. Anti-goals (dianggap gagal kalau terjadi)

- Tampil seperti landing page generik dengan wallpaper Windows ditempel.
- Interaksi desktop hanya dekorasi (window tidak bisa digeser/ditutup) padahal user memilih opsi B.
- Menambah dependency baru untuk hal yang bisa ditulis 20–40 baris (draggable, clock, context menu, ikon).
- Data user terduplikasi di dua tempat tanpa alasan.

## 5. Constraints

- Inertia v3: halaman di `resources/js/pages/`, komponen di `resources/js/components/`, route web lewat `HandleInertiaRequests`.
- Tailwind v4 tanpa `tailwind.config.js`; token di `resources/css/app.css` via `@theme`.
- State global harus hidup di satu halaman Inertia (desktop adalah satu page), jadi tidak perlu state library.
- Mail default driver `log` (tidak ada SMTP bawaan). Contact form memakai `mail::to(...).queue(...)`; produksi tinggal mengisi kredensial Resend/SES.
- SSR aktif (`serverHead`): render awal server dan client harus sama → fase awal selalu `locked`, jam diisi di `useEffect`.
- Aset gambar diimpor lewat Vite dari `resources/js/assets/`.

## 6. Pendekatan yang dipertimbangkan

- **A. Port penuh 1:1** (Windows + macOS + semua app). Paling setia, tapi membawa app mati dan tema kedua yang tidak dipakai.
- **B. Windows saja, interaksi penuh** — dipilih. Drag/resize-window/maximize/minimize, taskbar, start menu, lock screen, context menu tetap ada; tema macOS dan app dekoratif dibuang; contact lewat Rust; data jadi konstanta TS.
- **C. Tanpa simulasi OS** (satu halaman bergaya Windows). Paling murah, tapi menghilangkan alasan orang memakai tema ini.

## 7. UX yang dituju

```
Lock screen                         Desktop
┌──────────────────────────┐        ┌────────────────────────────────────────────┐
│   (wallpaper gelap/blur) │        │ (wallpaper)                                │
│          (avatar)        │        │  [About Me]  ┌───────────────────────────┐ │
│      Srinibas Biswal     │        │  [Contact]   │ About Me        ─  □  ✕  │ │
│      [ •••• ]  Sign In   │        │  [Settings]  │ ┌───────┬───────────────┐ │ │
│  f  in  @                │        │              │ │About  │ intro/desc    │ │ │
└──────────────────────────┘        │              │ │Exper. │               │ │ │
                                    │              │ │Educ.  │               │ │ │
                                    │              │ └───────┴───────────────┘ │ │
                                    │              └───────────────────────────┘ │
                                    ├────────────────────────────────────────────┤
                                    │ ⊞  🔍  │ [About Me] [Contact] │ 🔊 📶 14:32 ▤│
                                    └────────────────────────────────────────────┘
```

Alur: lock screen → isi PIN apa saja / Enter → desktop. Klik icon membuka window (fokus ke depan). Drag lewat title bar. Tombol `─ □ ✕` = minimize / maximize / close. Window minimized tetap ada di taskbar; klik taskbar me-restore. Double-click title bar = maximize. Klik kanan desktop = menu (Refresh, Contact me, GitHub). Start menu: daftar app + tombol power (Lock).

Mobile (< 768px): window terbuka dalam keadaan maximized, sidebar tab menjadi baris tab horizontal yang bisa di-scroll; drag dinonaktifkan saat maximized.

## 8. Frontend

### Struktur file

```
resources/js/
  pages/Desktop/Index.tsx        # page: lock/desktop, render window & taskbar
  pages/Desktop/useDesktop.ts    # useReducer: phase, windows, wallpaper, tray
  pages/Desktop/LockScreen.tsx
  pages/Desktop/Window.tsx       # chrome + drag + maximize/minimize/close
  pages/Desktop/Taskbar.tsx      # start button, app buttons, tray, clock
  pages/Desktop/StartMenu.tsx
  pages/Desktop/DesktopMenu.tsx  # context menu klik kanan
  pages/Error.tsx                # diubah jadi blue screen 404
  components/apps/AboutMe.tsx    # 7 tab: About, Experience, Education, Projects, Skills, Resume, Contact
  components/apps/ContactMe.tsx  # Inertia <Form> ke POST /contact
  components/apps/Settings.tsx   # pilih wallpaper + toggle wifi/mute
  components/Icon.tsx            # set ikon SVG inline (windows, search, wifi, volume, min/max/close, power, sosial)
  data/user.ts                   # konten portfolio (placeholder data demo)
  data/apps.ts                   # registry app: id, nama, icon, komponen, ukuran default
  data/wallpapers.ts
  types/os.ts                    # AppId, WindowState, OsState, Action
  assets/...                     # wallpaper 4x, icon app, avatar, logo windows, ikon sosial
```

### State

```ts
type AppId = 'aboutMe' | 'contact' | 'settings';

type WindowState = {
  open: boolean; minimized: boolean; maximized: boolean;
  z: number; x: number; y: number;
};

type OsState = {
  phase: 'locked' | 'desktop';
  windows: Record<AppId, WindowState>;
  wallpaper: number;
  tray: { wifi: boolean; mute: boolean };
};
```

Aksi: `unlock`, `lock`, `open`, `focus`, `minimize`, `toggleMaximize`, `close`, `move`, `setWallpaper`, `toggleWifi`, `toggleMute`. Satu `useReducer` di `useDesktop.ts`; tidak ada Context/provider tambahan — props diturunkan ke komponen.

### Gaya

- Tailwind utility untuk layout/warna; `resources/css/app.css` hanya menambah token (`--font-os`) dan kelas yang tidak rapi di utility: bayangan window, `backdrop-blur` taskbar, scrollbar tipis, animasi start menu.
- Palet: wallpaper foto asli, title bar putih transparan, aksen biru Windows `#0078d4`, taskbar hitam transparan.
- Font: stack sistem (Segoe UI → system-ui), tanpa font eksternal.

### Konten

`data/user.ts` meniru `user.config.js` dengan tipe eksplisit (`User`, `Experience`, `Position`, `Education`, `Project`, `SkillGroup`). Isi awal = data demo Srinibas sebagai placeholder; mengganti konten = edit satu file. Resume PDF disalin ke `assets/`.

## 9. Backend

### Route (`src/routes/web.rs`)

```rust
route.get("/", desktop::show);
route.post("/contact", contact::store).middleware(Throttle::per_minute(5));
route.fallback(async || laravel::abort(404));
```

`/contact` butuh CSRF (middleware `web` sudah menanganinya) dan throttle 5/menit per IP.

### Handler

- `src/http/handlers/desktop.rs` — `show() -> Page` merender `Desktop/Index`. Props hanya yang dibutuhkan server (mis. `contactTo` tidak perlu; kontak tetap di frontend). Tidak ada query DB.
- `src/http/handlers/contact.rs` — `store(Valid(form): Valid<ContactRequest>, contact: Section<Contact>) -> Result<Redirect>`:
  - validasi: `name` wajib 1–80, `email` wajib format email, `message` wajib 10–2000;
  - `mail::to(&contact.to).queue(ContactMessage::new(&form))?`;
  - `Redirect::back().with("status", "Pesan terkirim")` → dibaca dari `props.status` (pola yang sudah ada di `HandleInertiaRequests`).

### Mail

- `src/mail.rs` — `#[derive(Mailable)] #[mail(subject = "Pesan baru dari {name}")] pub struct ContactMessage { name, email, body }`, view `resources/views/mail/contact-message.html`.
- Penerima dari section `Contact` di `src/config/services.rs` (pola sama dengan `Sentry`, tanpa registrasi tambahan): `#[env("CONTACT_TO", default = "srinibasbiswal02@gmail.com")]`, dibaca di handler sebagai `Section<Contact>`. Tambahkan `CONTACT_TO=` ke `.env.example`.

### 404

`resources/js/pages/Error.tsx` diganti tampilan blue screen: latar `#0078d4`, `:(`, status + pesan, tombol "Back to desktop" ke `/`. `error_page()` di middleware sudah mengarah ke `Error`, jadi tidak perlu route tambahan.

## 10. Aset yang disalin

Dari `Portfolio_OS_Theme/src/assets/images/`: 4 wallpaper, `apps/aboutMe.png`, `apps/mail.png`, `baseImages/default_avatar.svg`, `baseImages/windows-logo.svg`, `baseImages/checked.svg`, `social/{github,linkedin,twitter}.svg`, `social/email.png`, dan `utils/data/Srinibas_Biswal_Resume.pdf`. Sisanya tidak dipakai.

## 11. Test dan verifikasi

Rust (`tests/`):

- `desktop.rs`: `GET /` → 200 dan merender komponen `Desktop/Index`.
- `contact.rs`: POST valid → redirect + `mail::fake` menerima satu `ContactMessage` dengan penerima benar; email/message tidak valid → redirect dengan error, tidak ada mail; melebihi throttle → 429.
- 404: `GET /tidak-ada` → 404 dengan komponen `Error`.

Frontend:

- `npm run types:check`, `npm run check`, `npm run build`.
- Cek manual: lock → desktop, buka/tutup/minimize/maximize, drag, ganti wallpaper, kirim contact (mail muncul di log), 404.

## 12. Keputusan yang saya ambil (bisa dikoreksi)

1. Lock screen tetap ada, PIN apa saja diterima (sama seperti aslinya); tidak ada shutdown.
2. Chrome/VSCode/JioSaavn/Word/Spreadsheet dibuang, bukan disamarkan.
3. Ikon memakai SVG inline sendiri; tidak menambah paket ikon.
4. Drag ditulis dengan pointer events (bukan `react-draggable`), maximize memakai state (bukan library resizable).
5. Konten di `data/user.ts`; backend tidak menyimpan konten.
6. Recipient contact form dari env `CONTACT_TO`, bukan dari data frontend.
7. Wallpaper tidak dipersist antar reload (sama seperti aslinya).
8. Mobile: window selalu maximized; drag hanya di layar lebar.

## 13. Yang diserahkan ke builder

- Ukuran default dan posisi awal tiap window, serta detail visual (radius, bayangan, blur) supaya terasa seperti Windows 10.
- Isi teks tiap tab About Me mengikuti data demo; tata letak kartu experience/education/project.
- Nama bucket/limit throttle dan pesan error yang ramah.
- Apakah `props.status` ditampilkan sebagai toast di Contact Me (disarankan: ya, satu baris hijau).
