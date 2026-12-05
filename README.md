# FOVIS project page

Project homepage for **FOVIS: FOveated VISion for Ultra-High-Resolution Remote Sensing Reasoning**.

Website: https://kiki-zyq.github.io/fovis-project-page/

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

The visualization contains one red-tennis-court counting example from XLRS-Bench-lite: the recorded FOVIS answer is **(A) 2**. The slider compares the complete scene with mean attention for `red`, `tennis`, and `courts` at decoder layer 16. The enlarged detail uses the same attention scale and corresponds to the outlined area. The result table covers XLRS-Bench, MME-RW-RS, and LRS-VQA. The mechanism labels use **Foveated Attention**, **Affinity-based scoring**, and **Intent-guided scoring**.

## Paper and publication

No paper PDF is included, including in the repository's initial history. The paper title is retained on the page; its link and resource controls are left empty for the official paper URL.

The public website is deployed from `dist/` through `.github/workflows/pages.yml`. Pushes to `main` publish the latest website automatically; the workflow can also be run manually from the Actions tab. A validation step rejects PDF files in the publishing directory. Only `dist/` is included in the website artifact.

## Assets

The included research illustrations and example images are supplied project material. Attention maps are recorded illustrations, not live model inference. Instrument Serif and DM Sans are bundled with their OFL license files.
