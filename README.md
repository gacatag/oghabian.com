# Ali Oghabian — Nordic Academic

A lightweight responsive personal website. No Node.js, npm, backend, or build step is needed. It can be opened locally or hosted as a static site.

## Make your own changes

- **content.js** — Edit the biography, URLs, affiliations, research interests and software listings. All content is commented. Add a personal quote with `quote: "Your quote here"` or leave the empty string to hide it. Set `email` to a professional email if you want to display a contact link.
- **styles.css** — Change the colors, font, spacing and visual settings in the `:root` section. The remaining CSS handles the responsive layout.
- **assets/portrait.jpg** — Replace with a new portrait, keeping the filename, or edit the portrait URL in content.js.
- **index.html** — Home page.
- **tools.html** — Scientific software listings.
- **side-projects.html** — Personal projects. Edit the entries in `content.js` under `sideProjects`.
- **prayer_time_alignment/index.html** — Embeds the live Shiny app from Posit Connect Cloud. If its deployment address changes, update the iframe's `src` here. The public path stays the same.
- **research.html** — Research interests and affiliations.
- **cv.html** — Temporary CV landing page until you add the updated CV.
- **app.js** — Shared navigation, page sections, links and rendering.

## Add or update your CV

Save a public-facing CV as `cv.pdf` in the same folder as index.html.
Change the following field in content.js:

```js
cv: "cv.pdf"
```

All CV buttons and menu links will then open the PDF directly in a new tab. External links (including the blog, publications, lab and social media websites) open in new tabs; internal pages stay in the current tab. Thereafter, simply replace cv.pdf whenever you update the document. Review the CV for private information before publishing it.

## Preview

Double-click index.html to open it in your browser. Alternatively, in the folder, run:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Hosting

For GitHub Pages, copy the contents of this folder into your chosen repository (not the surrounding ZIP), configure Pages to publish from the appropriate branch/root, and follow GitHub Pages' custom domain settings to connect oghabian.com. For ordinary static web hosting, upload these files to the web root. No build command is needed. The website uses relative internal paths so it also works under a GitHub Pages project subdirectory.

The Bluesky handle is assumed to be gacatag.bsky.social. Please check that it is your correct profile. No contact email or updated CV PDF has been assumed or included.
