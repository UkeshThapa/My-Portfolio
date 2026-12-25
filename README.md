# Ukesh Thapa’s portfolio

An academic portfolio built with Astro, TypeScript and Tailwind CSS. It includes research, publications, teaching, a blog and a printable CV.

## Run locally

Use Node 26.13.1 (pinned in `.node-version`) and npm. To get this version and start the site:

```sh
git clone --branch portfolio-refresh https://github.com/UkeshThapa/My-Portfolio.git
cd My-Portfolio
npm ci
npm run dev
```

Open the local URL printed by Astro, usually http://localhost:4321. The site builds from checked-in data without credentials.

## Where to make changes

| To update | Edit |
| --- | --- |
| Profile, highlights, funding, awards or CV | `src/data/*.yaml` |
| Publications | `src/data/publications.yaml` and the reviewed snapshot in `src/data/generated/`. See [import steps](OPERATIONS.md#import-review-and-recover). |
| Teaching descriptions, semester details and material links | `src/data/teaching.ts` |
| Projects or posts | Markdown in the research or blog directory under `src/content/` |
| Pages and styling | `src/pages/`, `src/components/`, `src/layouts/` and `src/styles/` |
| Downloadable CV and images | `public/` |

## Check and build

```sh
npm run check
npm test
npm run build
npm run preview
```

The static site is written to `dist/`. For Python data tools and fixture tests, install uv and run `uv sync --locked` followed by `uv run pytest`.

## Repository guide

- [Older portfolio](older-version/) contains the HTML, CSS, JavaScript, images and CV from commit `5a9f3f7`. Run `python3 -m http.server 8000 --directory older-version` and open http://localhost:8000 to view it.
- [Operations guide](OPERATIONS.md) covers editing, local sample content, browser tests and hosting settings.
- [Contributor instructions](docs/AGENTS.md) collects the project briefs and agent instructions in one file.
