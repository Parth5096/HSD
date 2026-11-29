# Content dashboard + free hosting — setup guide

Your site now reads its **projects** and **homepage carousel images** from a free
CMS (Sanity), managed from a dashboard. Until you connect it, the site keeps
working from the hardcoded data in `src/data/` — so nothing is broken while you
set this up.

Everything below is on **free tiers**: Netlify (site hosting) + Sanity (content,
dashboard, image CDN).

```
Visitor ─▶ Website on Netlify ─▶ reads content ─▶ Sanity (free)
                                                     ▲
                                  You edit here ─────┘
                                  Dashboard: your-project.sanity.studio
```

---

## Part 1 — Create the free Sanity project (one time, ~5 min)

Only you can do this (it needs your login).

1. Go to <https://www.sanity.io> and sign up (free — use Google/GitHub).
2. Go to <https://www.sanity.io/manage> → **Create new project**.
   - Name it e.g. `studio-hsd`.
   - Dataset: **production** (public — required so the website can read it).
3. Open the project → copy the **Project ID** (looks like `a1b2c3d4`).

---

## Part 2 — Connect the website

1. In the repo root, copy `.env.example` to `.env` and paste your id:
   ```
   VITE_SANITY_PROJECT_ID=your_project_id
   VITE_SANITY_DATASET=production
   ```
2. Restart the dev server (`npm run dev`). The site now pulls from Sanity.
   (It'll show the fallback content until Part 4 adds real content.)

---

## Part 3 — Run the dashboard (Sanity Studio)

The dashboard lives in the `studio/` folder.

1. Install it (one time):
   ```
   cd studio
   npm install
   ```
2. Copy `studio/.env.example` to `studio/.env` and paste the **same** id:
   ```
   SANITY_STUDIO_PROJECT_ID=your_project_id
   SANITY_STUDIO_DATASET=production
   ```
3. Run it locally:
   ```
   npm run dev
   ```
   Opens at <http://localhost:3333> — log in and you'll see **Projects** and
   **Homepage Carousel**.

### Put the dashboard online for free

So you can edit from anywhere (not just your laptop):
```
cd studio
npm run deploy
```
Pick a hostname → your dashboard is live at `your-name.sanity.studio`. Free.

---

## Part 4 — (Optional) Import your current content

So the dashboard starts with the 6 projects and 5 carousel images already on the
site instead of empty:

1. Get a write token: <https://www.sanity.io/manage> → your project → **API** →
   **Tokens** → **Add API token** → permission **Editor**. Copy it.
2. From the repo root:
   ```
   SANITY_PROJECT_ID=your_project_id SANITY_WRITE_TOKEN=your_token node scripts/seed-sanity.mjs
   ```
3. Refresh the dashboard — everything's there. Now edit/replace freely.

(The token is only used on your machine for this import. Don't commit it.)

---

## Part 5 — Deploy the website to Netlify (free)

1. Push this repo to GitHub.
2. <https://app.netlify.com> → **Add new site** → **Import from GitHub** → pick the repo.
   Build settings are auto-detected from `netlify.toml` (build `npm run build`,
   publish `dist`).
3. Before/after first deploy: **Site settings → Environment variables**, add:
   ```
   VITE_SANITY_PROJECT_ID = your_project_id
   VITE_SANITY_DATASET    = production
   ```
   Then **Deploys → Trigger deploy** so the build picks them up.

### Allow the browser to read Sanity (CORS)

<https://www.sanity.io/manage> → your project → **API → CORS origins → Add origin**:
add `http://localhost:5173` (local dev) and your Netlify URL
(e.g. `https://your-site.netlify.app`). Leave "Allow credentials" **off**
(reads are public).

---

## How editing works day to day

- **Add/edit a project:** dashboard → Projects → New (or open one). Set title,
  category, upload one image, click **Edit hotspot** to pick the focal point,
  Generate the slug, Publish. The site crops that one image into both the square
  grid thumb and the tall slider thumb automatically.
- **Category tabs** build themselves from the categories you type. Reuse the same
  wording (e.g. "Interior Design") to group projects under one tab.
- **Carousel:** dashboard → Homepage Carousel → add/remove slides, set **Order**.
- **Project/artwork gallery:** dashboard → the project → Gallery → add images with
  a caption each. The detail page shows every image (the main one first) in an
  even grid, two per row. Each tile is cropped to one shape so the grid stays
  tidy, using that image's **Edit hotspot** to decide what stays in frame.
  Projects use wide tiles (3:2), or tall ones (3:4) when *every* image in the
  project is vertical; artworks are always tall. Clicking a tile opens the full
  uncropped image.
- **Contact details & social links:** dashboard → Site Settings → create **one**
  document with phone, emails, WhatsApp number and the Instagram/LinkedIn URLs.
  It feeds the contact page, the contacts section, the menu's email/phone line,
  the footer icons and the floating WhatsApp button. Any field you leave empty
  keeps the site's built-in value, so a half-filled document is safe.
- **Homepage "Selected Projects":** dashboard → Site Settings → **Selected
  Projects** → add the projects you want in the slider and drag them into the
  order they should appear. Leave the list empty to show every project.
- Changes appear on the live site within a few seconds of **Publish** (no rebuild
  needed — content is fetched at runtime).

---

## Free-tier limits (plenty for a portfolio)

| Service | Free allowance |
|---|---|
| Netlify | 100 GB bandwidth/mo, 300 build min/mo |
| Sanity | Generous content API + image CDN; ~3 dashboard users |

## Want more things editable later?

The same pattern extends to About counters, Services, page headings and footer
copy (still in `src/data/site.js`). Say the word and I'll add those as dashboard
sections too.
