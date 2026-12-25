# Engineering Roadmap — farkhanmaul.id

## P0 — Fondasi Teknis & Indexing
- [x] Astro 7.5 static output (0 KB client JS) di Cloudflare Pages
- [x] Custom `404.html` mengembalikan HTTP `404` asli + `noindex`
- [x] Metadata dasar + Canonical URL (`https://farkhanmaul.id/`) + bebas `noindex` di halaman utama
- [x] `robots.txt` dan `sitemap-index.xml` aktif
- [x] Redirect `http://` → `https://` (`301`) dan `https://www.farkhanmaul.id` → `https://farkhanmaul.id` (`301`)
- [x] Google Search Console Domain Property + DNS TXT verification + submit sitemap
- [x] Bing Webmaster Tools verification + submit sitemap

## P1 — Performance Engineering
- [x] Performance budget check otomatis (`scripts/check-budget.mjs`: HTML ≤ 30 KB, CSS ≤ 50 KB, JS = 0 KB, total ≤ 500 KB)
- [x] Automated Lighthouse CI (`lighthouserc.json` di GitHub Actions: Performance ≥ 95, Accessibility ≥ 95, SEO 100, Best Practices 100)
- [x] Security headers (`HSTS`, `CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) & cache immutable `/_astro/*`

## P3 — SEO & Search Visibility
- [x] Canonical consistency otomatis (`scripts/check-site.mjs`)
- [x] Automated broken internal link checker (`scripts/check-site.mjs`)
- [x] Image `alt`-text audit otomatis (`scripts/check-site.mjs`)
- [x] 301 redirect mapping (`http → https`, `www → non-www`)
- [ ] Google Rich Results Test & Schema.org validation *(setelah konten + JSON-LD ada)*
- [ ] Open Graph image & Twitter/X Card validation *(setelah identitas visual ada)*
- [ ] Custom favicon (SVG + ICO) & Web manifest *(setelah identitas visual ada)*
- [ ] Internal link audit, orphan page detection, duplicate content detection, search engine indexing monitoring *(setelah banyak halaman)*

## P4 — Advanced Performance
- [x] Brotli compression terverifikasi (`content-encoding: br`)
- [x] HTTP/3 (QUIC) & TLS 1.3 terverifikasi (`alt-svc: h3=":443"`)
- [x] Cloudflare Early Hints aktif
- [x] DNS lookup (~18 ms), TLS (~65 ms), TTFB (~147 ms) teraudit
- [x] Third-party request audit otomatis (`0` third-party requests)
- [x] Performance regression testing di setiap push (budget + Lighthouse CI)
- [ ] Real User Monitoring (RUM), Core Web Vitals field data, WebPageTest multi-lokasi, simulasi 3G/Slow 4G & low-end device, LCP/font/resource prioritization & Cache HIT/MISS aset *(setelah konten & aset ada)*

## P5 — Advanced Security
- [x] `public/.well-known/security.txt` (RFC 9116)
- [x] Dependabot mingguan (`.github/dependabot.yml` untuk `npm` & `github-actions`)
- [x] Dependency vulnerability audit di CI (`npm audit`)
- [x] GitHub Secret Scanning & Push Protection
- [x] GitHub Branch Protection pada `main` (require status check `build-and-audit`)
- [x] Cloudflare DNSSEC diaktifkan *(perlu tempel DS record di Rumahweb Clientzone untuk menyelesaikan rantai DNSSEC)*
- [x] HSTS 1 tahun (`max-age=31536000; includeSubDomains`) *(tunda `preload` sampai semua subdomain final)*
- [ ] CSP Evaluator & SecurityHeaders.com audit akhir *(setelah konten/aset final)*
- [ ] Subresource Integrity (SRI) *(hanya jika memakai resource eksternal)*
- [ ] Privacy Policy *(jika nanti memasang analytics/form)*
- [ ] Manual akun: Domain auto-renewal di Rumahweb, MFA Cloudflare, MFA GitHub, backup repo berkala

## P6 — Accessibility & Compatibility
- [x] Color contrast WCAG 2.2 AAA (`#111` & `#555` di atas `#fff`)
- [x] Responsive typography (`clamp(...)`), touch target padding, `focus-visible`
- [x] `prefers-reduced-motion: reduce` support
- [x] Print stylesheet (`@media print`)
- [ ] WCAG 2.2 AA full audit, keyboard-only navigation, screen reader testing, browser/mobile viewport testing, dark/light mode contrast *(setelah layout konten dibuat)*

## P7 — Analytics & Monitoring
- [x] Cloudflare Web Analytics *(aktif & CSP sudah mengizinkan `static.cloudflareinsights.com`)*
- [ ] Google Search Console & Bing performance tracking
- [ ] Uptime, broken page, DNS availability, SSL expiration monitoring (mis. UptimeRobot / BetterStack gratis)
- [ ] GitHub Actions & deployment failure notifications *(aktifkan di Settings notifikasi GitHub)*
- [ ] 404 traffic, contact conversion & WhatsApp click tracking *(setelah konten/kontak ada)*

## P8 — Build & Developer Experience
- [x] Astro type checking (`npm run check` / `astro check`)
- [x] Automated HTML, SEO metadata, alt-text & internal link validation (`scripts/check-site.mjs`)
- [x] Dependency update automation (Dependabot)
- [x] Production deployment khusus dari `main` + Preview deployment untuk Pull Request
- [x] Build reproducibility (`.nvmrc` + `engines.node`) & Lockfile consistency (`npm ci`)
- [x] Automated Lighthouse CI di setiap push *(perluas daftar URL di `lighthouserc.json` seiring halaman bertambah)*
- [ ] ESLint, Prettier, Markdown linting, automated axe-core accessibility testing *(tambahkan saat kode/blog berkembang)*

## P9 — Personal Branding & Content (Menunggu CV & Preferensi)
- [ ] Halaman `/about/`, `/experience/`, `/projects/`, `/skills/`, `/education/`, `/certifications/`, `/contact/`
- [ ] Downloadable CV PDF
- [x] JSON-LD `Person` (dengan `sameAs` GitHub, LinkedIn, X, Google Dev), `ProfilePage`, `WebSite`
- [ ] JSON-LD `BreadcrumbList`, `Article` *(saat multi-halaman & blog aktif)*
- [ ] Professional OG image
- [ ] Blog / Knowledge Base (`/blog/technology/`, `/blog/engineering/`, `/blog/career/`), RSS Feed, Last updated metadata

## P10 — Advanced / Optional (Evaluasi Setelah Konten Matang)
- [ ] View Transitions (native Astro)
- [ ] Automated image compression & WebP/AVIF conversion (`astro:assets`)
- [ ] Automated social preview generation
- [ ] AI crawler access policy (`robots.txt`) & `llms.txt` (opsional)
- [ ] RSS autodiscovery (saat blog aktif)
- [ ] PWA / Service Worker / Web App Manifest *(hanya jika benar-benar butuh offline)*

## Prinsip Anti-Overengineering
Hindari tanpa alasan kuat: React, Redux, Database, SSR, Docker, Kubernetes, VPS hosting untuk situs statis, AMP, plugin SEO berlebihan, atau animasi kompleks tanpa nilai.
