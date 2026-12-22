# Od Talmberského potoka – coded website

Hand-written copy of the original Webnode site (www.od-talmberskeho-potoka.cz), rebuilt to look as close to the original as possible, plus the new **Štěňata** page.
Plain HTML + CSS + one small JavaScript file. No build step, no frameworks, nothing to install or update.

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
| `js/site.js` | Mobile menu, full-screen photo viewer, gallery columns, contact form sending |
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
  Then copy one `<a href=…><img …></a>` line in the gallery, change the file names, and the `width`/`height` (the script output and `webpinfo img/fotogalerie/57-m.webp` show the size).
  In "row" galleries (`gal-radky`) also update `style="--w:…;--h:…"` to the thumbnail's width and height.
- **Colours / sizes:** the variables at the top of `css/site.css`.

## Contact form

The form on `kontakt/` sends straight into the Google Form **"Dotaz – Od Talmberského potoka"** (owner: the kennel Gmail), so every message lands in that form's responses / e-mail notifications.
Fields used: `entry.4353509` (Jméno a příjmení), `entry.1357708617` (E-mail), `entry.1137383928` (Zpráva). The form's two extra optional questions (Telefon, Mám zájem o) are simply not sent.
**The Google Form must be published / accepting responses**, otherwise messages are silently dropped. After any change to the Google Form's questions, re-check the entry IDs.

## Publishing (GitHub Pages)

Push to `main` → GitHub Pages serves the folder as-is (Settings → Pages → Deploy from branch `main`, folder `/`).
All links are relative, so the site works both at `https://<user>.github.io/<repo>/` and later on the own domain (add a `CNAME` file with `www.od-talmberskeho-potoka.cz` and set DNS at the registrar).

## Differences from the original (on purpose)

- Added page **Štěňata** (in the menu between O nás and Fotogalerie).
- Text fixes: 1999 → 1989 (Tým), Denny → Danny, Etreriérově → Exteriérově, lecky → leckdy, ".." → "...", and "tak" added in FAQ item 7.
- Contact links in the top strip, e-mail and phone numbers are clickable.
- Own drawings instead of Webnode's library graphics: paw logo, top-strip pattern, contact icons (same style, not copied).
- Left out Webnode-only parts: cookie bar (the site uses no cookies), "Vytvořeno službou Webnode" footer, the hidden white SEO text on the home page.
- The original galleries were drawn by Webnode's scripts; they are rebuilt from the saved gallery data (same photos, same order, same layout types: square grid / columns / rows) – exact Webnode spacing could not be verified because the old site is offline.
