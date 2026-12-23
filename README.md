# Od Talmberského potoka – website

The kennel's website at https://www.od-talmberskeho-potoka.cz – a modern, homely design built from the texts and photos of the original Webnode site, plus the **Štěňata** page.
Plain HTML + CSS + one small JavaScript file. No build step, no frameworks, nothing to install or update.

The earlier version that copied the original Webnode look one-to-one is kept in git under the tag `puvodni-vzhled`
(`git checkout puvodni-vzhled` to look at it, or revert to it if ever needed).

The Google Sites version is kept separately and unchanged (frozen) – this project does not touch it.

## Structure

| Path | What it is |
|---|---|
| `index.html` | Úvod (home) |
| `o-nas/index.html` | O nás |
| `stenata/index.html` | Štěňata (new page, not on the original site) |
| `fotogalerie/index.html` | Fotogalerie |
| `tym/index.html` | Tým |
| `kontakt/index.html` | Kontakt (map + form) |
| `css/site.css` | All styling. Colours and sizes at the top (`:root`). |
| `js/site.js` | Mobile menu, full-screen photo viewer, contact form sending, gentle fade-in on scroll |
| `img/` | Photos as WebP: `NN-m.webp` = thumbnail (max 800 px), `NN.webp` = full size (max 1600 px) |
| `fonts/` | PT Serif + Open Sans, self-hosted (SIL Open Font License) – no requests to Google Fonts |
| `tools/foto.sh` | Prepares a new photo in both sizes |

The header, menu and footer are repeated in each page. When changing the menu or contact details, change it in **all six** `index.html` files (search & replace).

## Preview on this Mac

```sh
cd web
python3 -m http.server 8000
# open http://localhost:8000
```

## Common edits

- **Text:** open the page's `index.html`, find the sentence, change it, save.
- **Add a photo to a gallery:**
  ```sh
  tools/foto.sh ~/Downloads/new-photo.jpg img/fotogalerie/57   # needs: brew install webp
  ```
  Then copy one `<a href=…><img …></a>` line in the gallery (`<div class="gal">`), change the file names, and the `width`/`height` (the script output and `webpinfo img/fotogalerie/57-m.webp` show the size). Also update the "N fotek" count above that gallery.
- **Colours / sizes:** the variables at the top of `css/site.css`.

## Contact form

The form on `kontakt/` sends straight into the Google Form **"Dotaz – Od Talmberského potoka"** (owner: the kennel Gmail), so every message lands in that form's responses / e-mail notifications.
Fields used: `entry.4353509` (Jméno a příjmení), `entry.1357708617` (E-mail), `entry.1137383928` (Zpráva). The form's two extra optional questions (Telefon, Mám zájem o) are simply not sent.
**The Google Form must be published / accepting responses**, otherwise messages are silently dropped. After any change to the Google Form's questions, re-check the entry IDs.

## Publishing (GitHub Pages)

Push to `main` → GitHub Pages serves the folder as-is (Settings → Pages → Deploy from branch `main`, folder `/`).
All links are relative, so the site works both at `https://<user>.github.io/<repo>/` and later on the own domain (add a `CNAME` file with `www.od-talmberskeho-potoka.cz` and set DNS at the registrar).

## Differences from the original Webnode site

- New modern layout, same brown colour, fonts, texts and photos. Header shows the name with "chovná stanice labradorů od \*1989".
- Added page **Štěňata** (current status, litters, what a puppy leaves with).
- Contact e-mail is the kennel Gmail (od.talmberskeho.potoka@gmail.com).
- Text fixes: 1999 → 1989, Denny → Danny, typos; "psi" → "psy" where grammatically needed; no "mezi lidmi" (owner's wish).
