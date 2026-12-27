# Development guide

Setup and maintenance details for Merryverse. For the product overview, see [README.md](README.md).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Run the test suite |
| `npm run build` | Type-check and build into `dist/` |

**Built with:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, and html-to-image.

## Add photos or music

```text
public/
├── photos/scenery/    # Scenery picker and homepage photos
├── art/              # Template artwork
└── audio/            # Background music
```

### Scenery photos

1. Add images directly to `public/photos/scenery/`.
2. Use descriptive filenames, such as `fort-kochi-star-lanterns.jpg`.
3. The gallery discovers them automatically and displays uniform square thumbnails.

**Formats:** JPG, JPEG, PNG, WebP, AVIF, and GIF. Subfolders inside `scenery/` are not scanned.

The dev server refreshes when images change. For the deployed site, rebuild and redeploy after adding assets.

### Background music

- Add an **MP3, WAV, OGG, or M4A** to `public/audio/`.
- The first file alphabetically becomes the looping background track.
- Music starts only after the visitor clicks the music button.
- The button stays disabled when no audio file is available.
- New files are discovered in development; rebuild and redeploy for production.

## Pages and deployment

| Route | Page |
| --- | --- |
| `/` | Homepage, photo slideshow, and postcard examples |
| `/create` | Postcard maker |
| `/#c=…` | Shared card envelope |

```bash
npm run build
```

Deploy the **`dist/`** directory at the domain root. The build includes both `index.html` and `create/index.html` for static hosts that support directory index pages.

<details>
<summary><strong>Homepage slideshow</strong></summary>

The homepage rotates these scenery files every five seconds with a short fade:

- `fort-kochi-christmas-tree.jpg`
- `fort-kochi-christmas-tree-wide.avif`
- `fort-kochi-church-christmas.png`

Photos retain their full proportions. Unavailable images are skipped. Reduced-motion preferences pause the slideshow, and hidden tabs pause its timer.

</details>

<details>
<summary><strong>Contributor notes and compatibility</strong></summary>

- Add designs at the end of [`src/templates.ts`](src/templates.ts); keep existing indices stable for shared cards.
- Photo, heading, message, and name boxes use percentage-based coordinates.
- Older cards without an occasion retain Christmas greetings; cards from before the orientation feature open in portrait.
- Old photo paths are migrated when shared cards open. `/#write` redirects to `/create`.
- An absent or empty photo value leaves the photo window blank.
- The portrait heritage artwork contains a Christmas greeting, so New Year and combined cards use an editable vector heading.
- The earlier `classic.jpg` was separated into `public/art/classic-frame.png` and `public/photos/scenery/fort-kochi-waterfront-christmas.png`. See [asset edit notes](ASSET_EDITS.md).

</details>

