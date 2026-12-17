## v2.1 compact AI cutout

See [verification/AI-CUTOUT.md](verification/AI-CUTOUT.md) for local Chromium inference, package integrity, exact fixture scores, and untested cases. The v2.0 notes below are historical.

# Verification status — v2.0
- 16/16 Node tests passed: original eight plus 49-category coverage, valid recommendations, all 12 themes retained, layout validation, rotated extreme aspect-ratio fit, prop compatibility, pair/charms layout defaults, invalid placement, and centered framing.
- JavaScript syntax checks passed, including standalone bundle.
- Chromium/Playwright standalone HTML browser smoke tests passed with synthetic fixtures: category selection, glove flat-lay default, transparent two-piece upload, 45-degree rotation, actual 864x1080 JPG download; manual additive polygon masking on opaque pair, transparent gap retained, PNG download, ZIP with 12 valid JPG entries and zero page errors.
- AI model live inference, real crochet product acceptance, physical mobile testing and live Netlify deployment remain unverified. The browser tests used synthetic images, not actual crochet textures.
- The GitHub push and repo creation remain uncompleted from v1; no existing repositories modified.
- Presets are original procedural artwork; exact photorealistic generative quality is not established.
