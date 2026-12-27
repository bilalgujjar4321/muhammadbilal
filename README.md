# Muhammad Bilal — Performance Marketing Portfolio (Production Static Build)

This project is a **clean-URL, multi-page static website** built specifically for **Cloudflare Pages** deployment via GitHub and VS Code.

## Key Improvements Implemented
- **No hash-based URLs:** Every page has its own real folder and `index.html` (`/about/`, `/case-studies/`, `/blog/`, `/contact/`).
- **Zero Tailwind CDN:** Powered by a single lightweight, production-ready stylesheet (`/assets/css/styles.css`).
- **Real Root SEO Files:** Actual `/sitemap.xml`, `/robots.txt`, and Cloudflare `/_headers` files included.
- **Reusable Templates:** Duplicate files in `/_templates/` to add new blog posts or case studies in minutes.
- **Accessible & Fast:** Respects `prefers-reduced-motion`, includes semantic HTML5, proper heading hierarchy, JSON-LD structured data, and a custom `/404.html`.

## How to Manage Content in VS Code

### 1. Replace Your Profile Picture
Save your photo as:
```
assets/images/profile.jpg
```
If the image is missing, the site cleanly shows an `MB` monogram inside the orbital frame.

### 2. Add a New Blog Article
1. Duplicate `_templates/blog-post-template.html`.
2. Create a new folder such as `blog/my-new-article/index.html`.
3. Update `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<h1>`, and article content.
4. Add a link to the new article in `blog/index.html` and add its URL to `sitemap.xml`.

### 3. Add a New Case Study
1. Duplicate `_templates/case-study-template.html`.
2. Create `case-studies/my-new-case-study/index.html`.
3. Link it from `case-studies/index.html` and add its URL to `sitemap.xml`.

### 4. Deploy to Cloudflare Pages
1. Push this folder to your GitHub repository.
2. In Cloudflare Pages, connect the repository:
   - **Framework preset:** None
   - **Build command:** (leave blank)
   - **Build output directory:** `/`
3. Deploy — clean URLs, direct page refreshes, `sitemap.xml`, `robots.txt`, and `404.html` all work automatically.
