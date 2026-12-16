# OS Portfolio Conversion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Port the Windows 10 desktop portfolio (lock screen, draggable windows, taskbar, start menu, About Me/Contact/Settings apps) from `../Portfolio_OS_Theme` into `my-portfolio` on Laravel for Rust + Inertia React 19 + TypeScript + Tailwind v4, with a real contact endpoint.

**Architecture:** One Inertia page `Desktop/Index` holds all OS state in a single `useReducer` (`useDesktop`); apps are plain components registered in `data/apps.ts`. Backend is two routes: `GET /` renders the page, `POST /contact` validates input, queues a `ContactMessage` mailable, and redirects back with flash `status`. Missing routes render `Error` as a blue screen.

**Tech Stack:** Laravel for Rust 0.3, Inertia v3, React 19, TypeScript, Tailwind v4, Vite Plus.

**Spec:** `docs/superpowers/specs/2026-12-16-os-portfolio-design.md`

## Global Constraints

- No new npm or Cargo dependencies; drag/clock/icons/context menu are hand-written.
- Tailwind v4 only, tokens via `@theme` in `resources/css/app.css`; no `tailwind.config.js`.
- UI copy in English (matches portfolio content); design doc's `"Pesan terkirim"` becomes `"Message sent"`.
- SSR is on: first client render must equal server render. Initial phase is always `locked`; clock values are set in `useEffect`.
- User content lives only in `resources/js/data/user.ts`; contact recipient only in Rust config section `Contact` (env `CONTACT_TO`).
- Follow framework docs at `/Users/assistmac2026/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/laravel-rust-0.3.0/docs` before using an API.

## Review Focus

1. Contact form submitted while rate limit is hit → Inertia renders `Error` (blue screen) with 429; verify it stays recoverable via "Back to desktop".
2. Window dragged partly off-screen or viewport resized to mobile → title bar must stay reachable; mobile windows render maximized with drag disabled.
3. Form submitted with empty/whitespace-only `message` of ≥10 spaces → passes `min_length(10)`; not treated as spam-worthy, documented behavior.
4. Clock/taskbar renders identical HTML on server and client (no hydration mismatch); time updates after mount.
5. Rapid double-click on desktop icon or taskbar → idempotent open/focus, no duplicate windows.

---

### Task 1: Desktop page route

**Files:**
- Create: `tests/desktop.rs`
- Create: `src/http/handlers/desktop.rs`
- Modify: `src/http/handlers/mod.rs`, `src/routes/web.rs`
- Create: `resources/js/pages/Desktop/Index.tsx` (placeholder shell, replaced in Task 5)

**Interfaces:**
- Produces: `desktop::show() -> Page` rendering Inertia component `"Desktop/Index"` with no props.
- Produces: `Desktop/Index.tsx` default export `function Index()` taking no props.

- [ ] **Step 1: Write failing test** in `tests/desktop.rs`:

```rust
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_desktop_page_renders(app: Application) {
    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Desktop/Index");
}
```

- [ ] **Step 2: Run test** `cargo test desktop` → fails (404).

- [ ] **Step 3:** Add `pub async fn show() -> Page { inertia::render("Desktop/Index", ()) }` in `src/http/handlers/desktop.rs`, `pub mod desktop;` in `handlers/mod.rs`, `route.get("/", desktop::show);` in `web.rs`; create `resources/js/pages/Desktop/Index.tsx` exporting a minimal `Index()`.

- [ ] **Step 4: Run test** `cargo test desktop` → passes.

- [ ] **Step 5: Commit** `git add -A tests/desktop.rs src/http/handlers src/routes/web.rs resources/js/pages/Desktop && git commit -m "feat: serve desktop page at root"`.

### Task 2: Contact endpoint, validation, mail

**Files:**
- Create: `tests/contact.rs`
- Create: `src/http/handlers/contact.rs`
- Create: `src/mail.rs`, `resources/views/mail/contact-message.html`
- Modify: `src/lib.rs`, `src/config/services.rs`, `src/http/handlers/mod.rs`, `src/routes/web.rs`, `.env.example`

**Interfaces:**
- `ContactRequest { name, email, message }` with `#[validate(anyone)]`; rules `required, max_length(80)` / `required, email, max_length(255)` / `required, min_length(10), max_length(2000)`.
- `ContactMessage { name, email, message }` derives `Mailable`, subject `"New message from {name}"`, view `mail/contact-message.html`.
- `contact::store(Valid(form): Valid<ContactRequest>, contact: Section<Contact>) -> laravel::Result<Redirect>`, sends `mail::to(&contact.to).queue(ContactMessage { ... }).await?`, returns `Ok(Redirect::back().with("status", "Message sent"))`.
- `#[derive(Section)] pub struct Contact { #[env("CONTACT_TO", default = "srinibasbiswal02@gmail.com")] pub to: String }` in `src/config/services.rs`.

- [ ] **Step 1: Write failing tests** in `tests/contact.rs`:

```rust
use laravel::mail;
use laravel::testing::prelude::*;

use my_portfolio::mail::ContactMessage;

#[laravel::test]
async fn a_valid_message_is_queued_to_the_configured_address(app: Application) {
    let mail = mail::fake();
    app.post("/contact")
        .form([
            ("name", "Ana"),
            ("email", "ana@example.com"),
            ("message", "Halo, saya tertarik bekerja sama."),
        ])
        .await
        .assert_redirect()
        .assert_session_has("status", "Message sent");
    mail.assert_queued_where::<ContactMessage>(|queued| {
        queued.has_to("srinibasbiswal02@gmail.com") && queued.mailable().email == "ana@example.com"
    });
}

#[laravel::test]
async fn invalid_input_is_rejected_without_sending_mail(app: Application) {
    let mail = mail::fake();
    app.post("/contact")
        .form([("name", "Ana"), ("email", "not-an-email"), ("message", "short")])
        .await
        .assert_redirect()
        .assert_invalid(&["email", "message"]);
    mail.assert_nothing_sent();
}

#[laravel::test]
async fn contact_is_throttled_per_client(app: Application) {
    let mail = mail::fake();
    let fields = [("name", "Ana"), ("email", "ana@example.com"), ("message", "Sepuluh karakter lebih.")];
    for _ in 0..5 {
        app.post("/contact").with_ip([203, 0, 113, 9]).form(fields).await.assert_redirect();
    }
    app.post("/contact").with_ip([203, 0, 113, 9]).form(fields).await.assert_status(429);
}
```

(Test crate package name: check `Cargo.toml` `[lib] name`; use that instead of `my_portfolio`.)

- [ ] **Step 2: Run** `cargo test contact` → fails to compile (missing type).

- [ ] **Step 3:** Implement `src/config/services.rs` `Contact` section, `src/mail.rs` (`pub mod mail;` in `lib.rs`), template `resources/views/mail/contact-message.html` rendering name/email/message, `src/http/handlers/contact.rs`, route `route.post("/contact", contact::store).middleware(Throttle::per_minute(5));`. Add `CONTACT_TO=` to `.env.example`. Verify `assert_session_has` helper exists in testing docs; otherwise assert via shared prop `status`.

- [ ] **Step 4: Run** `cargo test contact` → passes.

- [ ] **Step 5: Commit** `git add -A tests/contact.rs src/mail.rs src/config/services.rs src/http/handlers src/routes/web.rs resources/views/mail .env.example src/lib.rs && git commit -m "feat: contact form endpoint with mail and throttling"`.

### Task 3: Blue screen 404

**Files:**
- Create: `tests/error.rs`
- Modify: `resources/js/pages/Error.tsx`, `src/routes/web.rs` fallback stays `abort(404)`.

**Interfaces:**
- `Error({ error: { status: number; message: string } })` renders the blue screen with a link to `/`.

- [ ] **Step 1: Write failing test** `tests/error.rs`: `app.get("/does-not-exist").await.assert_not_found().assert_inertia().component("Error");` (drop `.assert_inertia()` if 404 Inertia responses aren't pages; check failure output).

- [ ] **Step 2: Run** `cargo test error` → fails.

- [ ] **Step 3:** Rewrite `Error.tsx`: full-screen `#0078d4` background, `:(`, `error.status` + `error.message`, Inertia `<Link href="/">Back to desktop</Link>`.

- [ ] **Step 4: Run** `cargo test error` + `npm run types:check` → pass.

- [ ] **Step 5: Commit**.

### Task 4: Types, data, icons, assets

**Files:**
- Create: `resources/js/types/os.ts`, `resources/js/data/user.ts`, `resources/js/data/wallpapers.ts`, `resources/js/data/apps.ts`, `resources/js/components/Icon.tsx`
- Copy assets from `../Portfolio_OS_Theme/src/assets/images` and `utils/data/Srinibas_Biswal_Resume.pdf` into `resources/js/assets/`: wallpapers (default, 1-3), apps/aboutMe.png, apps/mail.png, baseImages/default_avatar.svg, baseImages/checked.svg, social/{github,linkedin,twitter}.svg, social/email.png, resume PDF.

**Interfaces:**
- `types/os.ts`: `AppId = 'aboutMe' | 'contact' | 'settings'`; `WindowState { open, minimized, maximized, z, x, y }`; `TrayState { wifi, mute }`; `OsState { phase: 'locked' | 'desktop'; windows: Record<AppId, WindowState>; wallpaper: number; tray: TrayState }`; `OsAction` union: `unlock`, `lock`, `open {appId}`, `focus {appId}`, `minimize {appId}`, `toggleMaximize {appId}`, `close {appId}`, `move {appId, x, y}`, `setWallpaper {index}`, `toggleWifi`, `toggleMute`.
- `data/user.ts`: `export const user: User` with `firstName, lastName, email, linkedIn, gitHub, twitter, userImage, resume, aboutMe {intro, description, outro}, experiences, education, projects, skills` — content copied from theme's `user.config.js` (fix typo `"hhttps://"` → `"https://"`).
- `data/wallpapers.ts`: `export const wallpapers: { id: string; src: string }[]` (4 entries).
- `data/apps.ts`: `export const apps: AppDefinition[]` where `AppDefinition { id: AppId; name: string; icon: string; width: number; height: number; component: ComponentType }`; order: About Me, Contact Me, Settings. (Imports app components, so created together with Task 6; for this task create with placeholder components or move registry to Task 6 — keep registry creation in Task 6.)
- `Icon.tsx`: `export function Icon({ name, className }: { name: IconName; className?: string })` with names `windows, search, wifi, wifiOff, volume, mute, minimize, maximize, restore, close, power, refresh, github, linkedin, twitter, mail, chevronRight, back, forward, check`.

- [ ] **Step 1:** Copy assets and write the three data/type files plus `Icon.tsx`.
- [ ] **Step 2:** Run `npm run types:check` → passes.
- [ ] **Step 3: Commit**.

### Task 5: Desktop shell

**Files:**
- Create: `resources/js/pages/Desktop/useDesktop.ts`, `LockScreen.tsx`, `Window.tsx`, `Taskbar.tsx`, `StartMenu.tsx`, `DesktopMenu.tsx`
- Modify: `resources/js/pages/Desktop/Index.tsx`, `resources/css/app.css`

**Interfaces:**
- `useDesktop(): [OsState, Dispatch<OsAction>]` — initial: phase `locked`, all windows closed at `x: 40 + n*24, y: 40 + n*24`, size not stored (from `AppDefinition`), `wallpaper: 0`, `tray: { wifi: true, mute: false }`. `open` sets open, minimized false, maximized false, highest z+1; `focus`/`open` on open window bumps z; `close` resets flags; `lock` sets phase `locked` and closes all non-minimized state unchanged (keep simple: phase only).
- `LockScreen({ onUnlock }: { onUnlock: () => void })`: wallpaper background, avatar, full name, password input any value, Sign In button + Enter submits, social links.
- `Window({ app, state, focused, onFocus, onMove, onMinimize, onToggleMaximize, onClose })`: absolute positioned, width/height from `app`, title bar drag via pointer events (clamped so title bar stays inside viewport), double-click title bar toggles maximize, maximized fills desktop above taskbar, `md:` breakpoint: always maximized below `md`, drag disabled when maximized.
- `Taskbar({ windows, apps, tray, now, onStart, onAppClick, onToggleWifi, onToggleMute, onLock })`: start button, open app buttons (minimized dimmed), tray icons, clock `HH:MM` (suppress hydration risk: `now` from `Index` state set in `useEffect`).
- `StartMenu({ open, apps, onOpenApp, onLock, onClose })`, `DesktopMenu({ x, y, onClose })` with Refresh (`window.location.reload()`), Contact me (open contact), GitHub (link to `https://github.com/<user.gitHub>`).
- `Index.tsx`: uses `useDesktop`, renders lock/desktop, icon grid (double-click or single click opens app; original single click via appIcon — pick double-click on desktop, single click in start menu/taskbar), windows sorted by z, taskbar, start menu, context menu.

- [ ] **Step 1:** Implement state hook and layout components; add custom CSS (`os-window` shadow, taskbar blur, thin scrollbar, start menu animation) to `app.css` under `@layer components`/plain classes.
- [ ] **Step 2:** Run `npm run types:check` → passes.
- [ ] **Step 3:** Run `npm run build` → passes; run app and manually check lock → desktop, drag, minimize/maximize/close, start menu, context menu, mobile viewport.
- [ ] **Step 4: Commit**.

### Task 6: Apps

**Files:**
- Create: `resources/js/components/apps/AboutMe.tsx`, `ContactMe.tsx`, `Settings.tsx`
- Create: `resources/js/data/apps.ts` (registry importing the three)
- Modify: `resources/js/pages/Desktop/Index.tsx` (wire real apps)

**Interfaces:**
- `AboutMe()`: internal `activeTab` state with 7 tabs (`About Me, Experience, Education, Projects, Skills, Resume, Contact Me`); horizontal scrollable tab bar on mobile, left sidebar on desktop; Contact Me tab renders `<ContactMe />`.
- `ContactMe({ embedded }: { embedded?: boolean })`: Inertia `<Form action="/contact" method="post">` fields `name, email, message` with validation errors from `usePage().props.errors`, `processing` disables submit, reads `usePage().props.status` to show sent banner; reset form on success (`resetOnSuccess`).
- `Settings()`: wallpaper picker (4 thumbnails, calls `onSelectWallpaper`), wifi/mute toggles — props passed by Index via registry: components receive `{ os }` handle? Keep simple: `AppProps { state: OsState; dispatch: Dispatch<OsAction> }` passed to every app component; registry type `ComponentType<AppProps>`.

- [ ] **Step 1:** Implement apps and registry; add `AppProps` to `types/os.ts`.
- [ ] **Step 2:** `npm run types:check` → passes.
- [ ] **Step 3:** `npm run build` → passes. Manual: switch tabs, contact submit (check `storage/logs` for logged mail), validation errors, wallpaper change.
- [ ] **Step 4: Commit**.

### Task 7: Full verification and polish

- [ ] Run `cargo test`, `cargo clippy --all-targets`, `cargo fmt --check`, `npm run types:check`, `npm run check`, `npm run build`.
- [ ] Run app (`npm run dev` or `cargo run` + `vp dev`), verify all flows desktop + mobile, fix visual/interaction issues found.
- [ ] Commit fixes.
