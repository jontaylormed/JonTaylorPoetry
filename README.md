# Jon Taylor · Animated Poetry

Animated poems written and performed by Jon Taylor. This is a static site for GitHub Pages, with no build step.

## Layout
- `index.html`: the page. It reads everything from `poems.js`.
- `poems.js`: all the content: the artist bio, the "Why poetry" statement (`statement`), the collections, and one entry per poem.
- `poems/<slug>/video.mp4` and `poster.jpg`: each poem's files.
- `assets/`: the stylesheet, script, and fonts (Cormorant Garamond and Inter, both SIL Open Font License).

## Design
A light "gallery wall": warm paper background, each poem framed like a print with a museum-style label underneath. Clicking a frame opens a larger player with the poem's notes. A link to `#<slug>` opens that poem directly; `#<collection-id>` scrolls to a collection. Each collection appears in the top bar automatically.

## Add a poem
1. Make a web copy of the video: 720x1280 H.264 with faststart, ideally under 40 MB (GitHub refuses files over 100 MB). Name it `video.mp4`.
2. Save a 720x1280 still as `poster.jpg`.
3. Put both in a new folder, `poems/<slug>/`. A slug is lowercase with hyphens, such as `poems/my-new-poem/`.
4. In `poems.js`, copy an existing entry in `"poems"` and change its fields. Leave `music` as `""` if there is no music.
5. Add the slug to a collection's `"poems"` list, or add a new collection with its own `id`, `title`, `note` and `poems`. A collection can also have a `description`: a list of paragraphs shown under its heading.

## Publish
A GitHub Actions workflow (`.github/workflows/static.yml`) deploys the site to GitHub Pages on every push to `main`.
