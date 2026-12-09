# Tapsy NFC business card

Front and back design for Tapsy's own NFC card.

| File | What it is |
|---|---|
| `tapsy-business-card.html` | Editable source. Open it in a browser to see both sides with the trim line (red) and safe zone (blue). |
| `exports/tapsy-card-front-print.png`, `exports/tapsy-card-back-print.png` | **Send these to the printer.** 91.6 × 60 mm (CR80 card + 3 mm bleed), 2164 × 1418 px = 600 dpi. |
| `exports/tapsy-card-front.png`, `exports/tapsy-card-back.png` | Trimmed with rounded corners, for posting or showing customers. |
| `exports/tapsy-card-preview.png` | Front and back side by side (mockup). |
| `assets/qr-instagram-h.svg` | QR to instagram.com/tapsy_dev_jl, high error correction so the logo in the middle doesn't break scanning. |

Printer notes:
- Card size 85.6 × 54 mm (standard CR80 / ATM-card size), corner radius about 3 mm.
- Artwork includes 3 mm bleed on every side; the printer trims to the red line.
- The "Tap here" spot is top-right on the front: ask the printer to place the NFC chip/inlay there.
- Program the chip with `https://www.instagram.com/tapsy_dev_jl` (or your website once it's live).
- Test-scan the QR on a printed proof before a big run.

To edit: change the text in `tapsy-business-card.html`, then re-export the PNGs (or screenshot each side at 2× in Chrome DevTools: right-click the `<section>` → "Capture node screenshot", after adding `class="export"` to `<body>` to hide the guides).
