# FARKHANMAUL.ID — REMAINING TODO
> **Target:** 2027 · **Scope:** Single-Page Personal CV

## 1. Content & Personal Branding
- [x] Finalisasi struktur konten CV: Profile, Experience, Projects, Skills, Education, Contact
- [x] Optimalkan copywriting, positioning, dan hierarki informasi
- [x] Tambahkan tautan GitHub, LinkedIn, dan kontak profesional
- [x] Pastikan seluruh klaim pengalaman dan kompetensi terverifikasi *(sesuai CV asli: MMI, BNI, EMTEK/ACA, UAD, Bangkit)*
- [ ] Sediakan CV PDF yang konsisten dengan versi website *(tombol Download CV PDF + zero-JS popup aktif, tinggal ganti ke link Google Drive saat file siap)*
- [x] Optimalkan konten untuk pencarian nama pribadi (Personal Entity SEO + JSON-LD `worksFor`, `alumniOf`, `knowsAbout`, `sameAs`)

## 2. Visual & Accessibility
- [ ] Finalisasi design system: typography, spacing, colors, layout
- [ ] Pastikan responsive dan konsisten pada mobile hingga desktop
- [x] Penuhi WCAG 2.2 AA *(kontras AAA, semantic HTML, focus state, reduced-motion, print stylesheet sudah terpasang; verifikasi ulang setelah desain final)*
- [ ] Pastikan navigasi keyboard, focus state, dan screen reader *(uji ulang setelah desain final)*
- [ ] Optimalkan foto profil dan seluruh aset visual *(jika menggunakan foto/favicon/OG image)*

## 3. Performance & Delivery
- [x] Validasi LCP, INP, CLS pada halaman aktual *(Lighthouse CI otomatis di setiap push; uji ulang setelah konten & aset final)*
- [ ] Uji performa mobile pada jaringan dan perangkat terbatas *(setelah konten & aset final)*
- [ ] Optimalkan critical rendering path dan LCP resource *(setelah konten & aset final)*
- [x] Validasi caching, Brotli, dan transfer size di production *(Brotli aktif, 2.64 KB live, TTFB ~137 ms, budget check otomatis)*
- [x] Pertahankan zero-JS architecture selama belum membutuhkan interaksi kompleks *(0 KB first-party JS di `dist/`)*

## 4. SEO & Structured Data
- [x] Finalisasi metadata, canonical, dan Open Graph *(dasar sudah aktif; tambahkan OG image bila diperlukan)*
- [x] Implementasikan JSON-LD `Person`, `ProfilePage`, dan `WebSite`
- [x] Validasi konsistensi structured data dengan konten aktual *(JSON-LD 100% sinkron dengan CV)*
- [x] Optimalkan internal/external profile links (`sameAs` + link profil resmi)
- [ ] Audit indexing dan search appearance melalui Search Console *(pantau setelah submit `sitemap-index.xml` & konten final)*

## 5. Future Expansion (On-Demand)
- [ ] Buat halaman detail proyek jika portofolio berkembang
- [ ] Buat halaman sertifikasi jika jumlahnya relevan
- [ ] Pertimbangkan subdomain khusus proyek (`projects.farkhanmaul.id`)
- [ ] Tentukan strategi URL, canonical, dan sitemap lintas subdomain
- [ ] Gunakan shared visual identity dan navigasi antar-subdomain
- [ ] Pertahankan homepage sebagai personal CV, bukan portal kompleks

## 6. Final Quality Gate
- [ ] Validasi seluruh konten, tautan, metadata, dan aset *(setelah konten final)*
- [x] Jalankan automated CI/CD dan production smoke test (`npm run verify` + Lighthouse CI + `audit:live` hijau)
- [ ] Lakukan cross-browser dan accessibility audit *(setelah desain final)*
- [ ] Verifikasi Core Web Vitals setelah tersedia data lapangan *(Google Search Console + Cloudflare Web Analytics)*
