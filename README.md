# Aadarsh Gurram – Portfolio (React + Vite)

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
```

## Files you must add (put inside `/public`)

| File | Used for |
| --- | --- |
| `professional_pic_1.jpeg` | Profile photo in the hero. Falls back to `profile.jpg` if missing. |
| `Gurram_Aadarsh.pdf` | The "Resume" button in the hero |

To use a different file name, change `photo` in `src/data/portfolio.js`.

## Edit the content (one file)

Everything is in **`src/data/portfolio.js`**: your intro, about text, skills, experience, projects and certifications.

- `projects`: add an object and the card appears. Clicking it opens `liveUrl`, then `githubUrl`, then your GitHub profile.
- `certifications`: add an object (see the Certificates section below). Clicking a card opens a popup with **View Certificate**.
- The About numbers (projects, internships, certifications) are counted from these lists automatically.

## Certificates

Your PDFs live in `C:\certificates`. `npm run dev` and `npm run build` first run `scripts/sync-certificates.mjs`, which **copies** them into `public/certificates` with clean names (originals are never touched). You can also run it by hand: `npm run sync-certs`.

To add a certificate:
1. Put the PDF in `C:\certificates`.
2. Add a line for it in the `FILES` list in `scripts/sync-certificates.mjs`.
3. Add an entry in `certifications` in `src/data/portfolio.js` with `file: "the-clean-name.pdf"` (optionally `verifyUrl`).

Commit `public/certificates` to git so the deployed site has the PDFs. The blur on the card previews is `--cert-blur` in `src/styles/sections.css`.

## Change the look

- Colours: the two blocks at the top of `src/styles/global.css` (light and dark). Change `--accent` to recolour the whole site.
- Fonts: the Google Fonts link in `index.html` and `--font-head` / `--font-body` in `global.css`.
- Section layouts: `src/styles/sections.css`.

## Contact form → Gmail / WhatsApp

- **WhatsApp:** works as is. It opens a pre-filled chat with the number in `personal.whatsapp`.
- **Email:**
  1. Create a free access key at https://web3forms.com using your Gmail.
  2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY=your-key`.
  3. Restart `npm run dev`.

  Without a key, the button opens a pre-filled Gmail compose window instead.
  On Vercel, add the same variable under Environment Variables and redeploy.

## Deploy

Vercel: import the repo, framework preset **Vite** (build `npm run build`, output `dist`).

## Folder map

```
public/            photo, resume, certificate images
src/data/          portfolio.js  <- edit content here
src/components/    Hero, About, Skills, Projects, Certifications, Contact, Footer ...
src/styles/        global.css (colours, layout), sections.css (per section)
legacy/            old index.html and the first React version's unused files
```
