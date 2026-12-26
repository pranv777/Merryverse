# Classic card separation

Original source: `public/cards/classic.jpg` (not included in the current asset folder).

Method: built-in image editing tool, with the source JPEG as the edit target.
These are image-edited extractions, not lossless pixel crops or original design layers.

## Frame

Saved as `public/art/classic-frame.png`, with true alpha transparency (including the central window).

Prompt:

> Use case: background-extraction. Edit target: supplied Christmas greeting card. Extract its ornate reusable Christmas card FRAME on a truly transparent PNG, preserving the input portrait 3:4 composition and every remaining decoration's position. Remove the entire central scenery photograph to alpha transparency (the inner photo window is approximately x=9% to 91%, y=28% to 81%). Also remove the flat dark green and burgundy solid colour fields to transparency so that the card background can be coloured independently by a website. Keep the gold double-line outer border, gold filigree corners, snowflakes, Merry Christmas header, WARMEST HOLIDAY WISHES text, holly, pine needles, berries and fairy lights intact in their original positions and colours. Keep the cream footer ribbon but remove its existing sentence leaving a blank cream ribbon for an editable message. Do not add any new scenery, artwork, shadows, backgrounds or text. Large central window completely transparent. No checkerboard pixels, transparency must be alpha. Flat straight full card, not perspective, no mockup. Preserve the original details as closely as possible.

## Scenery

Saved as `public/photos/scenery/fort-kochi-waterfront-christmas.png`, automatically listed in the scenery gallery.

Prompt:

> Use case: precise-object-edit. Input is the original full Christmas card. Extract ONLY its existing central Fort Kochi scenery photograph, cropping out all card frame, typography, holly and ribbon. Output the same photographed scene as a standalone landscape image, roughly 7:6 aspect ratio: central wide rain tree, waterfront and fishing nets on the left, yellow heritage tiled-roof houses on the right, star lanterns, fairy lights, walkway and people, and the tiled kiosk in the foreground. Preserve the source photograph composition and scenery as closely as possible; this is extraction from the provided material, not a request to invent new scenery. The output must fill the entire canvas with the photograph, no card decoration, no border, no lettering, no watermark.
