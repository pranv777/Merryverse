# Merryverse
    npm install
    npm run dev
    npm test
    npm run build

Background: public/photos/scenery/fort-kochi-christmas-tree.jpg.

The homepage photo frame cycles through `fort-kochi-christmas-tree.jpg`,
`fort-kochi-christmas-tree-wide.avif`, and `fort-kochi-church-christmas.png`
from `public/photos/scenery/` every five seconds with a short fade and no visible controls.
Reduced-motion preferences pause the slideshow; hidden browser tabs pause the
timer. Photos retain their full proportions, and unloaded or unavailable images are skipped.

Pages: `/` is the festive homepage with postcard examples, and `/create` is the dedicated maker.
The existing tree image is reused unchanged. Homepage create buttons and example designs open the maker;
the maker's Back to home link returns home. Normal in-app links and browser Back/Forward preserve
the draft (including uploaded photo, text, colour choices and orientation) in memory for the current visit.
Refreshing or closing the tab starts a new draft; personal uploads are not persisted to storage.
Old `/#write` links redirect to `/create`, and both old and new shared-card hashes still open.
New share links use `/#c=...` so recipients open directly into the envelope view.

The build includes both `dist/index.html` and `dist/create/index.html`, so the maker can also be loaded
directly on static hosts supporting directory index pages. Serve at the domain root.

Christmas music: add an MP3, WAV, OGG or M4A to `public/audio/`. The first audio file alphabetically
becomes the looping background track, playing quietly only after the visitor clicks the music button.
The old synthesized waves have been removed. The button stays disabled until an audio file is added.
New audio files are discovered in dev; rebuild and redeploy to update a production site.

Drop JPG, JPEG, PNG, WebP, AVIF or GIF scenery images directly into `public/photos/scenery/`.
They appear automatically in the scenery picker with uniform square thumbnails; no code edits are needed.
All nine scenery photos live here with lowercase, descriptive filenames. Template artwork lives in
`public/art/`, and music belongs in `public/audio/`. Use descriptive filenames for readable gallery labels.
Subfolders within `scenery` are not scanned. Older shared-card photo paths are migrated when opened.
The dev server refreshes the page when images are added, changed or removed. Restart `npm run dev` once after updating the Vite configuration.
For a deployed site, run `npm run build` and redeploy after adding photos; the gallery is generated during the build.

Choose between ten designs: Heritage Christmas, Holly & ribbon, Star lanterns, Christmas keepsake,
Baubles & bows, Evergreen wreath, North Pole post, Coastal Christmas, Snowflake lace, and Wrapped with love.
The additional designs have their own decorations and photo treatments: a round wreath window,
vintage postage details, an illustrated coastal village, a cut-corner snowflake frame, and gift-wrap ribbons.
The design and scenery pickers scroll horizontally with touch gestures, visible scrollbars, arrow controls,
or Left/Right keys when the picker region is focused. Thumbnail photos remain square and evenly sized.
New cards default to landscape (4:3); the orientation switch also offers portrait (3:4).
Each design has a dedicated layout for each orientation: landscape places a square photo beside the
greeting, while portrait stacks the greeting, photo and message. Decorations are repositioned rather
than stretched; the portrait heritage frame retains its original photo window proportions.
Every template, including Heritage Christmas, starts with an empty photo window. Visitors can choose scenery,
choose scenery, or upload a personal photo. Six preset card colours and a custom colour picker work
independently of the design. Per-design colours are remembered while switching designs in the editor;
the selected card colour and orientation are included in share links and image exports.

Personal uploads stay in the browser and are included in image downloads
and file sharing where supported; share links support the gallery photos. Uploads are not stored on a server.
Photos are centre-cropped to fill the square without stretching.

After choosing a photo, use **Fit your photo** to zoom from 100% to 300% and adjust horizontal
or vertical position. Drag the photo directly in the live postcard preview with a mouse or touch,
or focus the photo and use arrow keys (Shift moves further). **Reset crop** restores the centered
100% cover fit. Zoom in to pan on axes that already fit the frame exactly at 100%.
The image stays clipped inside its frame, including circular and tilted designs.
Crop settings survive template/orientation changes and in-app navigation, are included in shared
scenery links, and apply to both scenery and personal-photo image exports. Choosing a new photo
resets the crop; clicking the already selected scenery photo keeps it.

The earlier `classic.jpg` card was separated into
`public/art/classic-frame.png` (a transparent frame with a blank greeting ribbon) and
`public/photos/scenery/fort-kochi-waterfront-christmas.png` (standalone scenery). These edited assets may differ in fine
details from the original flattened JPEG. The frame's background is transparent too, allowing
the card colour to show through. See `ASSET_EDITS.md` for the edit prompts.

Design 0 remains the heritage design for old share links. Links from before the orientation feature
continue to open in portrait. The separated scenery is a gallery choice and is never selected automatically.
An absent or explicitly empty photo string means a blank photo window, including in shared cards.
Add future designs at the end of `src/templates.ts`; photo, message and name boxes use percentages.
