# FOVIS project page

Private draft of the project homepage for **FOVIS: FOveated VISion for Ultra-High-Resolution Remote Sensing Reasoning**.

## Local preview

From the repository root:

```sh
python -m http.server 4174 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4174/.

## Files

- `dist/index.html`: page structure and copy.
- `dist/styles.css`: typography and responsive layout.
- `dist/app.js`: attention comparison, benchmark chart, and architecture dialog.
- `dist/assets/`: the images and locally hosted fonts used by the page.

The visualization currently contains one baseball-field example. The result table covers XLRS-Bench, MME-RW-RS, and LRS-VQA. The mechanism labels use **Foveated Attention**, **Affinity-based scoring**, and **Intent-guided scoring**.

## Paper and publication

No paper PDF is included, including in the repository's initial history. The paper title is retained on the page; its link and resource controls are left empty for the official paper URL.

This repository is a private draft. GitHub Pages and automatic deployment are not configured. Publication will be set up only after a later explicit request.

## Assets

The included research illustrations and example images are supplied project material. Attention maps are recorded illustrations, not live model inference. Instrument Serif and DM Sans are bundled with their OFL license files.
