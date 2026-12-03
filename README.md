# PRUDENT-Nav project page

A static academic project page for **PRUDENT-Nav: A Deliberative Harness for Reliable Lifelong Embodied Navigation**.

The title, abstract, method overview (Figure 3), and main comparisons (Tables 1–2) follow `paper_1946.pdf`. The original manuscript and research code are intentionally not distributed in this website repository. The title block includes disabled arXiv and GitHub Code buttons; their destination URLs are intentionally unset until release. Demos appear before the abstract and method overview.

## Preview locally

Run `python -m http.server 8000` in this directory, then open `http://localhost:8000/`. The deployed GitHub Pages site supports video seeking; a basic Python preview server may not support HTTP range requests.

## Content and assets

- `index.html`: publication content, comparison tables, and accessible video selector.
- `styles.css`: responsive academic layout, with no CSS framework or build step.
- `site.js`: demo selection, figure enlargement, and section navigation.
- `paper-content.json`: source-aligned title, abstract, and numerical results.
- `assets/images/`: the method diagram and actual video-frame posters.
- `assets/videos/`: four H.264 navigation recordings, re-encoded without changing the recorded sequence.
- `assets/fonts/`: self-hosted Inter font and its SIL Open Font License.

All assets are served locally. No analytics, third-party embeds, cookies, API keys, or backend are required.

## Deployment

GitHub Pages publishes the root of the `main` branch. `.nojekyll` keeps the site buildless. All local asset paths are relative, so the site works under a repository subpath.

## Design and attribution

The layout is an original, buildless implementation inspired by academic project-page conventions, including [3D-Mem](https://umass-embodied-agi.github.io/3D-Mem/), [ConceptGraphs](https://concept-graphs.github.io/), [NoMaD](https://general-navigation-models.github.io/nomad/), and [Nerfies](https://nerfies.github.io/). No reference-site source code, research figures, or videos were copied.

The research artwork and demonstration videos belong to the PRUDENT-Nav project. Inter is distributed under the SIL Open Font License included alongside the font.
