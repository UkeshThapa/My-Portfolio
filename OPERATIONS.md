# Running Ukesh’s portfolio locally

From the portfolio directory, use the installed Node and uv tools. The build was developed with Node 26.13.1, npm 11.20.0, uv 0.13.10 and uv-managed CPython 3.12.16. npm installs into `node_modules/`; uv creates `.venv/`. Both dependency locks are included. The local caches are ignored. Python commands run through uv and do not require shell activation.

```sh
npm ci
uv sync --locked
npm run dev -- --host 127.0.0.1 --port 4321
```

Open [the local preview](http://127.0.0.1:4321/). Stop it with Ctrl+C in its terminal. This command shows reviewed content. To inspect drafts and sample records, restart with `PORTFOLIO_PREVIEW=1 npm run dev -- --host 127.0.0.1 --port 4321`. That mode displays the preview strip. The abstract wave illustration is original artwork. Replace it with an approved portrait by setting `portrait` in `src/data/profile.yaml` to the site path of a file in `public/`.

## Build and verify

```sh
npm run check
npm test
uv run pytest
uv run python scripts/sync.py --fixtures tests/fixtures --output .tmp/sync
npm run build
npm run test:e2e
TEST_BASE=/ npm run test:e2e
npm run preview -- --host 127.0.0.1
```

The public build writes `dist/` and reads the reviewed snapshot. The local examples live in `tests/preview/`. To test populated *built* pages, the browser suite creates a disposable project inside `.tmp/`, builds it and serves it on loopback. Playwright uses installed Google Chrome on this Mac. Set `CHROME_PATH` to a compatible browser executable on another machine or install the Playwright Chromium build with `npx playwright install chromium`.

## Edit profile, publications and CV

- Edit the approved name, tagline, first-person introduction and verified contact links in `src/data/profile.yaml`. Use HTTPS for public profile links and a mailto link for an approved email address.
- Edit paper metadata in `src/data/publications.yaml`. Use a stable ID and preserve the publisher’s title and byline. Add corrections, a reviewed contribution, DOI, full-text URL or code URL here. The importer applies edits before producing the candidate. Keep the content keyed to its original ID even if its title or year changes.
- Feature a publication by placing its ID in the ordered `publication_ids` list in `src/data/highlights.yaml`. The first three eligible entries appear on the homepage. The publication archive groups visible papers by year independently.
- Add a grant to `src/data/grants.yaml` using the fields in the [content contracts](docs/AGENTS.md#guide-contracts). The site reads this YAML directly during development and static builds. Use `YYYY-MM` for month-only grant dates, `YYYY-MM-DD` for exact dates, or `null` for unknown dates. Set the award year separately from start and end dates. Quote all date strings and source identifiers. Use only publishable funding details. Set `paper_ids` and `project_slug` to known records. Add awards to `src/data/awards.yaml` using their recognition year, issuer, recipients, optional winning paper ID and `show_on_home`. Use an explicit draft flag on every record.
- Edit education, appointments, service and teaching in `src/data/cv.yaml`. Each entry has a title and optional organization, dates and description. Skills are strings. For a download, place the approved PDF at `public/Ukesh-Thapa-CV.pdf` and set `pdf_path: /Ukesh-Thapa-CV.pdf` and `pdf_updated` to its quoted revision date. The HTML CV is printable independently.

## Add a project, course or article

Copy the corresponding Markdown example from `tests/preview/` to `src/content/research/`, `src/content/teaching/` or `src/content/blog/`. Assign a unique permanent slug and start with `draft: true`. Keep private research and identifying data outside the site. Use a site-local path for a public asset or a reviewed HTTPS URL. For a project, link the evidence by paper and grant ID. For courses and articles:

1. Give each lesson a unique stable ID, title and language. Add its optional 11-character YouTube ID, transcript URL and labeled resources. The video requires a visitor click. Text-only lessons can use an article or other reading.
2. Set the lesson’s `article_slug` and the article’s `course_slug` to enable return navigation. Write explanations in standard Markdown with fenced code and LaTeX math. Verify the worked example with `uv run python`.
3. Set the article’s `published` field to a quoted YYYY-MM-DD date. Keep the original date on revision and set `updated`. Switch to `draft: false` after review. Future-dated articles wait for a build on or after their publication date in Kathmandu.

## Import, review and recover

Run the fixture command above for an offline rehearsal. Its data stays in `.tmp/sync/`. For real records, first verify the ORCID identity and approved public fields against the current CV. Set `PORTFOLIO_ORCID` in the local shell and use:

```sh
uv run python scripts/sync.py --live --snapshot src/data/generated --output .tmp/candidate
diff -u src/data/generated/publications.json .tmp/candidate/publications.json
diff -u src/data/generated/grants.json .tmp/candidate/grants.json
```

Inspect candidate records and the private `review.json`. Check the source for uncertain matches and approve disclosure before adding new funding. Store a versioned, sanitized copy of the current accepted snapshot before promotion. Copy only the reviewed `publications.json`, `grants.json` and `meta.json` together to `src/data/generated/`, rerun all checks and compare the public pages. Discard a failed candidate. If a promoted change is wrong, restore all three files from the same previous snapshot and rebuild. The importer never promotes its output.

## Hosting after authorization

Set `PORTFOLIO_SITE` to the approved HTTPS origin and `PORTFOLIO_BASE` to the repository path (for example `/portfolio`) in the build environment. See `.env.example` for variable names. The default base is the domain root. Only `dist/` is suitable for hosting.

Inactive workflow templates are in `ops/templates/`. Activation requires a separate decision about the hosting repository, source identity, durable snapshot history and release approvers. The refresh template stages a candidate on Sunday at 02:15 UTC or by manual dispatch. Retain accepted snapshots as versioned repository data. Configure protected release approval before enabling the Pages template. A candidate artifact is temporary and cannot substitute for accepted snapshot history. Nothing is scheduled by the local application.

## List a manuscript under review

Edit `src/data/under-review.yaml`. Replace the empty list with entries like the following and preserve the author order. Fields shown below are placeholders for editing.

```yaml
- id: your-manuscript-slug
  title: "Your manuscript’s exact title"
  authors:
    - "First author"
    - "Second author"
  draft: true
```

Set `draft: false` only when the submission status and displayed details can be shared publicly. You may add a reviewed HTTPS `preprint_url`. The entry appears at `/publications/#under-review` without affecting published-paper counts, citations, or publication years. When it is published, remove the manuscript entry and add its reviewed publication record.

You can copy `.env.example` to an ignored local `.env` for Astro settings. If you keep the importer’s ORCID setting there, pass the file with `uv run --env-file .env python scripts/sync.py --live --output .tmp/candidate`.
