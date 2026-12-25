# FARKHANMAUL.ID — ROADMAP & TRACKING
> **Scope:** Single-Page Personal CV · **Target:** Q4 2026 / 2027

## A. P0 — Finalization & Security
- [x] Verifikasi DNSSEC berstatus **Active** *(terverifikasi `active` di Cloudflare & `c.dns.id` / `1.1.1.1`)*
- [x] Submit `sitemap-index.xml` di Google Search Console & Bing Webmaster Tools
- [x] Dokumentasikan prosedur deployment & rollback (`DEPLOYMENT.md`)
- [x] GitHub Actions CI + Lighthouse CI + Post-Deploy Live Audit hijau
- [ ] Request indexing homepage di Google Search Console *(URL Inspection)*
- [ ] Aktifkan MFA (Passkey/TOTP) Cloudflare, GitHub, dan Gmail pemulihan
- [ ] Pastikan auto-renew domain & metode pembayaran Rumahweb aktif
- [ ] Aktifkan SSL expiration alert & monitor `www` di UptimeRobot
- [ ] Hubungkan auto-deploy GitHub → Cloudflare Pages *(opsional: GitHub Secrets atau Cloudflare Pages Git integration)*
- [ ] Finalisasi & upload CV PDF asli lalu ganti popup tombol `Download CV (PDF)` ke link file

## B. P1 — Portfolio Quality
- [x] Buat OG Image `1200 × 630` monokrom (`public/og-image.png`, 25 KB)
- [x] Buat Apple Touch Icon `180 × 180` (`public/apple-touch-icon.png`, 930 B) + `favicon.svg` + `favicon.ico`
- [x] Validasi structured data JSON-LD (`Person`, `ProfilePage`, `WebSite`, `sameAs`)
- [x] Audit seluruh external links *(seluruh link aktif di halaman utama 100% HTTPS & valid)*
- [x] Tambahkan Download vCard (`public/farkhanmaul.vcf`)
- [x] Prosedur backup repository terdokumentasi di `DEPLOYMENT.md`
- [ ] Audit tampilan mobile/tablet/desktop & kompatibilitas Chrome, Firefox, Safari, Edge
- [ ] Uji aksesibilitas keyboard & screen reader secara manual
- [ ] *(On-Demand jika scope berkembang)* Halaman Projects / Certifications / 2–3 Project Case Studies

## C. P2 — Professional Identity
- [x] Finalisasi professional summary & pengalaman (MMI, BNI, EMTEK/ACA, UAD, Bangkit)
- [x] Buat QR Code monokrom menuju `https://farkhanmaul.id` (`public/qr.svg`)
- [ ] Optimalkan deskripsi pengalaman berbasis metrik pencapaian
- [ ] Sinkronisasi teks profil LinkedIn, GitHub README, dan website
- [ ] Siapkan email profesional `@farkhanmaul.id` + SPF/DKIM/DMARC *(opsional)*

## D. P3 — Monitoring & Maintenance
- [x] Cloudflare Web Analytics aktif & terverifikasi lolos CSP
- [x] UptimeRobot monitor aktif (`805162252`)
- [x] Dependabot Updates + Security Updates + `npm audit` aktif
- [ ] Pantau berkala: Google Search Console, Core Web Vitals field data, Bing Webmaster, broken links, dan update CV

## E. P4 — Future Expansion (2027 — Ditunda Dulu)
- [ ] Kembangkan `uratnadi.id` & pindahkan GymLog ke Cloudflare Pages (HTTPS instan)
- [ ] Dokumentasi technical projects / technical blog / evaluasi subdomain `projects.farkhanmaul.id`
