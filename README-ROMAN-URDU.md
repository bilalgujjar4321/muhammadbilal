# Bilal Performance Marketing Portfolio — A to Z Guide (Roman Urdu)

## 0. Sab se pehle: kya ready hai?
Is folder mein multi-page responsive portfolio website ka code hai:
- Home
- About
- Projects
- Contact
- Privacy notice
- Custom 404 page
- SEO titles/descriptions, canonical URLs, Open Graph metadata
- Person/AboutPage structured data
- robots.txt aur sitemap.xml
- Mobile navigation, responsive layout aur contact email draft form

**Important:** Portfolio mein practice projects ko practice hi label kiya gaya hai. Fake ROAS, revenue, ad spend ya client results add nahi kiye.

## 1. Zaroori software/accounts
1. VS Code: https://code.visualstudio.com/
2. GitHub account: https://github.com/
3. Cloudflare account: https://dash.cloudflare.com/sign-up
4. Chrome browser

## 2. ZIP extract karo
1. ZIP file download karo.
2. Windows mein ZIP par right-click karo.
3. `Extract All` select karo.
4. Extracted `bilal-performance-marketing-portfolio` folder ko Documents ya Desktop mein rakho.

## 3. VS Code mein open karo
1. VS Code install/open karo.
2. `File` > `Open Folder` select karo.
3. Extracted `bilal-performance-marketing-portfolio` folder choose karo.
4. Left side Explorer mein files nazar aayengi.
5. `index.html` open karo.

Website local dekhne ke liye VS Code extension `Live Server` install kar sakte ho:
- Extensions icon click karo.
- Search: Live Server
- Install
- `index.html` par right-click > `Open with Live Server`

Agar Live Server nahi lagana chahte to index.html ko Chrome mein double-click karke bhi dekh sakte ho.

## 4. Publish se pehle apni details update karo
### A. Email aur LinkedIn
`assets/js/main.js` open karo. Top par:
- `PORTFOLIO_EMAIL` mein apna actual professional email likho.
- `LINKEDIN_URL` mein apna exact LinkedIn profile URL likho.

Example:
`const PORTFOLIO_EMAIL = "bilal.example@gmail.com";`
`const LINKEDIN_URL = "https://www.linkedin.com/in/your-profile/";`

### B. Apna content verify karo
`about.html`, `projects.html`, `index.html` mein:
- Job title aur experience dates verify karo.
- Skills sirf woh rakho jo explain/demonstrate kar sakte ho.
- Practice projects ko real client projects ke taur par present mat karna.
- Agar real screenshots/results hon to permission aur proof ke saath add karo.
- Resume PDF add karna ho to `assets` folder mein rakh kar link add kar sakte ho.

### C. Website ka project name
Cloudflare Pages project create karte waqt suggested name:
`bilal-performance-marketing`

Agar name available ho to URL hoga:
`https://bilal-performance-marketing.pages.dev`

Agar Cloudflare koi aur URL de, to neeche wale Step 7 mein diye gaye URL update karna zaroori hai.

## 5. GitHub repository banao
1. https://github.com/ open karke login karo.
2. Top-right `+` > `New repository`.
3. Repository name: `performance-marketing-portfolio`
4. Public choose kar sakte ho.
5. `Add a README file` tick kar sakte ho.
6. `Create repository`.
7. Repository page par `Add file` > `Upload files`.
8. Is extracted folder ke **andar ki tamam files/folders** drag-drop karo. Folder ke andar `index.html` root level par hona chahiye.
9. `Commit changes` click karo.

Expected structure:
- index.html
- about.html
- projects.html
- contact.html
- privacy.html
- 404.html
- robots.txt
- sitemap.xml
- assets/

**Common mistake:** Aisa nested structure na ban jaye:
`repository/bilal-performance-marketing-portfolio/index.html`
Cloudflare ke root output setting ke liye `index.html` repository ke root mein hona chahiye.

## 6. Cloudflare Pages par live karo
1. https://dash.cloudflare.com/ login karo.
2. Left menu mein `Workers & Pages` open karo.
3. `Create application` / `Create` click karo.
4. `Pages` choose karo.
5. `Connect to Git` / `Import an existing Git repository` choose karo.
6. GitHub authorize karo.
7. `performance-marketing-portfolio` repository select karo.
8. Project name: `bilal-performance-marketing` (ya jo available ho).
9. Production branch: `main`.
10. Framework preset: `None` / `No framework`.
11. Build command blank chhoro.
12. Build output directory: `.` (dot).
13. Root directory blank/default rakho.
14. `Save and Deploy` click karo.

Deployment finish hone par Cloudflare ek `*.pages.dev` link dega. Link open karo aur har page test karo.

## 7. Apna actual Pages URL SEO files mein set karo
Agar actual URL `https://bilal-performance-marketing.pages.dev` se different hai, to poore project mein old example URL replace karo:
- `index.html`
- `about.html`
- `projects.html`
- `contact.html`
- `privacy.html`
- `robots.txt`
- `sitemap.xml`

Replace canonical URL, og:url, og:image, JSON-LD URL aur sitemap links. `assets/images/social-preview.svg` file ko OG image URL ke roop mein hi rehne do, bas domain change ho.

VS Code mein `Ctrl + Shift + H` se Find and Replace in Files khol kar old domain replace kar sakte ho.

## 8. Baad mein changes kaise live honge?
- VS Code mein file edit karo.
- GitHub repository mein updated file upload/commit karo (ya Git use karke push karo).
- Cloudflare Pages automatic deployment karega.
- Deployment complete hone ke baad live website refresh karo.

Page add karna: naya HTML page banao, navigation/footer links add karo, sitemap mein URL add karo.
Page delete karna: file remove karo, navigation/footer links remove karo, sitemap se URL remove karo. Agar purana URL Google mein indexed hai aur replacement page hai to redirect rule set karo.
URL rename karna: old URL ke liye 301 redirect plan karo; broken links na chhoro.

## 9. Google par website submit karo
1. Google Search Console: https://search.google.com/search-console/
2. `URL prefix` choose karo.
3. Apna complete `https://...pages.dev` URL enter karo.
4. HTML file verification ya supported verification method follow karo. Cloudflare Pages par Google ka HTML verification file repository root mein upload karna convenient ho sakta hai.
5. Verification complete karo.
6. Search Console > Sitemaps mein `sitemap.xml` submit karo.
7. URL Inspection mein homepage URL test karo, phir request indexing kar sakte ho.

Indexing ya ranking instant/guaranteed nahi hoti.

## 10. Speed aur quality test
- PageSpeed Insights: https://pagespeed.web.dev/
- Mobile par homepage, About, Projects, Contact check karo.
- Har link aur contact form test karo.
- Images ko compressed WebP/AVIF mein rakho.
- Large videos/background animations avoid karo.
- Lighthouse / Core Web Vitals ko time ke saath monitor karo.

## 11. Contact form ki limitation
Is starter website ka contact form visitor ke email app mein draft kholta hai (`mailto`). Ye form apne aap message database mein save nahi karta aur na hi server se email send karta hai. Agar actual website form submissions chahiye hon to baad mein form service ya backend integrate karna hoga.

## 12. Launch checklist
- [ ] Email replaced
- [ ] LinkedIn URL replaced
- [ ] All experience and skills fact-checked
- [ ] Actual Cloudflare domain set in canonical URLs and sitemap
- [ ] GitHub root has index.html
- [ ] Cloudflare deployment successful
- [ ] All pages work on mobile
- [ ] Contact link works
- [ ] Search Console verified
- [ ] Sitemap submitted
- [ ] PageSpeed test completed

## Important security note
Public GitHub repository mein passwords, API keys, private client data ya personal documents upload mat karo.
