# Alex Rivera — Portfolio (Semantic HTML5 / Accessible Skeleton)

A 4-page personal portfolio built with strict semantic HTML5, WCAG 2.2 AA
accessibility practices, and SEO-friendly meta tags. No build tools or
frameworks required — open it and it works.

## Files

```
portfolio/
├── index.html          Home page
├── about.html           Bio, experience timeline, skills
├── projects.html        Project case studies
├── contact.html         Accessible contact form
├── robots.txt           Crawler rules
├── sitemap.xml          Page list for search engines
├── css/
│   └── styles.css       All styling (design tokens at the top)
├── js/
│   └── main.js          Mobile nav toggle + form validation
└── assets/
    └── favicon.svg       Placeholder site icon
```

## Run it in VS Code

1. **Unzip / open the folder** — `File → Open Folder…` and select `portfolio`.
2. **Install the "Live Server" extension** (by Ritwick Dey) from the
   Extensions panel (`Ctrl+Shift+X` / `Cmd+Shift+X`), if you don't have it.
3. Right-click `index.html` in the file explorer → **"Open with Live Server"**.
   Your default browser opens the site at `http://127.0.0.1:5500` with
   auto-reload on save.
   - No extension? Just double-click `index.html` to open it directly in a
     browser — everything works without a server, except that browsers
     restrict some features (like relative `fetch()` calls) under the
     `file://` protocol.

## What to customize first

1. **Replace placeholder content.** Search each `.html` file for "Alex
   Rivera," project names, and the résumé link in `about.html` — swap in
   your own name, bio, employers, and projects.
2. **Update every `https://www.alexrivera.dev/...` URL** (canonical links,
   Open Graph tags, `sitemap.xml`, `robots.txt`) to your real domain once
   you have one.
3. **Add real images.** Drop photos/screenshots into `assets/` and
   reference them with descriptive `alt` text — the skeleton intentionally
   ships without images so you're not stuck removing placeholders.
4. **Wire up the contact form.** `js/main.js` validates the form and shows
   a success message, but nothing is actually sent yet. Point it at a
   backend or a form service:
   - **Formspree / Netlify Forms**: add `action="https://formspree.io/f/yourID"
     method="POST"` to the `<form>` in `contact.html` and remove/adjust the
     `event.preventDefault()` block in `main.js`.
   - **Your own API**: inside the `form.addEventListener("submit", ...)`
     handler in `main.js`, replace the success block with a `fetch()` call
     to your endpoint.
5. **Favicon & OG image.** Replace `assets/favicon.svg` with your own mark,
   and add a real `assets/og-cover.jpg` (1200×630px) for link previews.

## Accessibility features already built in

- Landmark structure: one `<header>`, one `<nav aria-label="Primary">` per
  page, one `<main>`, one `<footer>` — verified with a single `<h1>` per
  page and a logical heading order after it.
- **Skip link** (`Skip to main content`) as the first focusable element.
- **Visible focus outlines** on every interactive element
  (`:focus-visible`), not just default browser styling.
- Mobile nav **button** uses `aria-expanded` / `aria-controls` and is fully
  keyboard-operable — no click-only handlers.
- Contact form: every input has a real `<label>`, required fields use
  `aria-required`, invalid fields get `aria-invalid` plus an
  `aria-describedby`-linked error message with `role="alert"`, and a
  `role="status"` region announces submit results to screen readers.
- Decorative graphics (corner marks, grid background) are `aria-hidden`.
- Color palette checked for **AA contrast** in both the light and dark
  (ink) sections of the site.
- `prefers-reduced-motion` respected — smooth scrolling and transitions
  are disabled for users who request it.

## Validate it yourself

- **Lighthouse**: Chrome DevTools → Lighthouse tab → run "Accessibility"
  and "SEO" audits on each page.
- **axe DevTools** browser extension for a second accessibility pass.
- **Keyboard test**: unplug your mouse and tab through every page —
  every link, button, and form field should be reachable in a sensible
  order with a visible focus ring.
- **W3C HTML validator**: https://validator.w3.org/ (paste each file or
  the live URL once deployed) to confirm the markup is strictly valid.

## Deploying

Any static host works as-is: GitHub Pages, Netlify, Vercel, or Cloudflare
Pages. Push the `portfolio` folder to a repo and point the host at it —
there's no build step.
