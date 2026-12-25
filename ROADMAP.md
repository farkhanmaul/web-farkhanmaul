# Roadmap — farkhanmaul.id

## P0 — Fondasi Teknis (Selesai di MVP)
- [x] Astro 7.5 static output (0 KB client JS) di Cloudflare Pages
- [x] Custom `404.html` mengembalikan HTTP `404` + `noindex`
- [x] Canonical URL + meta description di homepage
- [x] `robots.txt` dan `sitemap-index.xml` aktif
- [x] Security headers (`HSTS`, `CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) & cache immutable untuk `/_astro/*`
- [x] Performance budget check (`scripts/check-budget.mjs`) + Automated Lighthouse CI (`lighthouserc.json` di GitHub Actions)

## P0 — Search Console & Indexing (Manual / Butuh Akun Google & Bing)
- [ ] **Google Search Console** (`https://search.google.com/search-console`):
  - [ ] Daftarkan `farkhanmaul.id` sebagai **Domain Property**
  - [ ] Verifikasi kepemilikan via **DNS TXT** *(kirim nilai `google-site-verification=...` ke VPS untuk dipasang di Cloudflare DNS)*
  - [ ] Submit `https://farkhanmaul.id/sitemap-index.xml`
  - [ ] URL Inspection + Request Indexing homepage *(setelah konten profil siap)*
  - [ ] Pantau Page Indexing & Core Web Vitals
- [ ] **Bing Webmaster Tools** (`https://www.bing.com/webmasters`):
  - [ ] Import dari Google Search Console atau verifikasi DNS
  - [ ] Aktifkan IndexNow setelah konten/blog mulai rutin dipublikasi

## P1 — Performance Budget (Target Internal)
- HTML compressed ≤ 30 KB
- CSS compressed ≤ 50 KB
- JavaScript compressed = 0 KB jika memungkinkan
- Homepage total transfer ≤ 500 KB
- Hero image ≤ 150 KB, Font ≤ 100 KB total, HTTP requests ≤ 25
- LCP ≤ 2.5s · INP ≤ 200ms · CLS ≤ 0.1
- Lighthouse target: Performance ≥ 95 · Accessibility ≥ 95 · SEO = 100 · Best Practices = 100
- *(Perluas daftar URL di `lighthouserc.json` tiap kali halaman baru ditambahkan)*

## P2 — Konten, SEO & Personal Branding (Setelah CV & Preferensi Siap)
- [ ] Struktur halaman bertahap:
  - `/`
  - `/about/`
  - `/experience/`
  - `/projects/`
  - `/skills/`
  - `/certifications/`
  - `/education/`
  - `/contact/`
  - `/blog/` (`/technology/`, `/engineering/`, `/career/`)
- [ ] Structured Data JSON-LD (sesuai konten yang tampil di halaman):
  - `Person` (dengan `sameAs` ke GitHub, LinkedIn, website resmi)
  - `ProfilePage`
  - `WebSite`
  - `BreadcrumbList`
  - `Article` (khusus blog)
- [ ] Entity SEO konsisten (nama profesional, foto profil, jabatan, pendidikan, pengalaman kerja, GitHub, LinkedIn, website)
- [ ] Favicon & OG image (setelah identitas visual dipilih)
- [ ] Uji responsive design di viewport mobile/tablet/desktop setelah layout konten dibuat

## Prinsip Anti-Overengineering
Tidak perlu ditambahkan: React (jika tanpa interaktivitas), Redux, Database, SSR, Docker, Kubernetes, hosting VPS, Service Worker, AMP, plugin SEO berlebihan, atau animasi kompleks tanpa nilai.
