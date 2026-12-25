# Portfolio contributor guide

Use the root README for current setup. These collected project instructions include historical first-build and agent setup notes.

- [AGENTS.md](#guide-agents)
- [BUILD.md](#guide-build)
- [CONTRACTS.md](#guide-contracts)
- [QUALITY.md](#guide-quality)
- [INTRODUCTIONS.md](#guide-introductions)
- [START-HERE.md](#guide-start-here)
- [briefs/01-home.md](#guide-briefs-01-home)
- [briefs/02-publications.md](#guide-briefs-02-publications)
- [briefs/03-paper.md](#guide-briefs-03-paper)
- [briefs/04-research.md](#guide-briefs-04-research)
- [briefs/05-project.md](#guide-briefs-05-project)
- [briefs/06-grants.md](#guide-briefs-06-grants)
- [briefs/07-teaching.md](#guide-briefs-07-teaching)
- [briefs/08-blog.md](#guide-briefs-08-blog)
- [briefs/09-article.md](#guide-briefs-09-article)
- [briefs/10-cv.md](#guide-briefs-10-cv)
- [briefs/11-course.md](#guide-briefs-11-course)
- [briefs/AWARDS.md](#guide-briefs-awards)
- [briefs/DESIGN.md](#guide-briefs-design)
- [briefs/README.md](#guide-briefs-readme)
- [briefs/TECHNOLOGY.md](#guide-briefs-technology)
- [briefs/THEME.md](#guide-briefs-theme)
- [briefs/UPDATES.md](#guide-briefs-updates)
- [roles/01-ui.md](#guide-roles-01-ui)
- [roles/02-publications.md](#guide-roles-02-publications)
- [roles/03-research.md](#guide-roles-03-research)
- [roles/04-learning.md](#guide-roles-04-learning)
- [roles/05-sync.md](#guide-roles-05-sync)
- [roles/06-qa.md](#guide-roles-06-qa)

<a id="guide-agents"></a>

# Repository instructions for Ukesh Thapa’s portfolio

You are working in the portfolio repository. Ukesh is an AI researcher and educator in Kathmandu. The site should help a prospective PhD supervisor understand his research, a collaborator evaluate the evidence and a student find a course.

For the full build, read [BUILD.md](#guide-build), [CONTRACTS.md](#guide-contracts), [QUALITY.md](#guide-quality) and [the page index](#guide-briefs-readme). Implement the website, execute tests, repair failures and provide a local preview. For a later targeted edit, load only the relevant brief and its shared dependencies.

## Operating rules

- The lead owns integration. On a full build, delegate independent work in parallel as defined in BUILD.md. Specialists read their assigned role file, stay in their paths and return changes to the lead. Only the lead assigns further work.
- Preserve existing files and unrelated edits. Before choosing a scaffold, inspect the directory, existing Git changes, installed tools and lockfiles. This directory already contains valuable documents. Never delete them or initialize a generator over them using a destructive flag.
- Use Astro static output, strict TypeScript, Tailwind CSS, standard Markdown, Python with uv, and verified structured data. Use npm for a fresh project. Follow an existing package manager if the repository already has one and map commands in the report.
- Use **Research · Publications · Teaching · Blog · CV** with the name as the home link. Follow [the monochrome design](#guide-briefs-design). Keep the switch visible on mobile. Every route must support direct navigation.
- Keep one record per paper, grant or award. The selected list is curated. The archive groups by year automatically. Reuse the data in the homepage and CV. Follow [the content rules](#guide-contracts).
- Never invent a professional fact, date, publication, award, coauthor, result, portrait, grant amount, affiliation, endorsement or link. Use supplied sample content in a clearly labeled local preview. Exclude drafts, confidential data and synthetic records from public output. Preserve the exact title and byline of verified publications.
- Keep all work local until Ukesh explicitly requests deployment. Do not push, publish, send messages, enable a schedule, access signed-in accounts, modify remote settings or install global tooling. Prepare deployment files locally. No secrets in code, reports, logs or browser bundles.
- Use normal links and progressive enhancement. Make content accessible without JavaScript. Prefer click-to-load video and downloadable or textual alternatives. Test both themes, headings, keyboard interactions, mobile overflow and print layout.
- Do not treat these planning documents as website content. Never copy this directory wholesale into public output. Keep code, tests and data separate from the briefs.
- If a shared interface needs changing, report the mismatch to the lead. The lead revises the shared contract and notifies affected roles. Do not make parallel conflicting changes.

## Completion

Give exact commands and outcomes. Distinguish real results, tests using fixtures and checks blocked by missing credentials or tooling. A report alone is insufficient for a full build. Leave a working tree that can be built locally and list any remaining user-supplied materials. No automatic release.

<a id="guide-build"></a>

# Lead agent · Implementation plan

[Quick start](#guide-start-here) · [Project instructions](#guide-agents) · [Contracts](#guide-contracts) · [Verification](#guide-quality)

You are the lead engineer and final reviewer. Own the working application from the first directory inspection through the local preview. Give the specialists stable interfaces and independent paths. The intended outcome is a visitor who can read a research question, open the evidence and find a course without getting lost.

## Stage 1 · Establish the shared foundation

1. Inspect the tree and any Git status. Check local Node, npm, Python and uv. Choose compatible supported versions and record them in the maintenance guide. When necessary, scaffold in a temporary sibling directory and copy only missing files after reviewing conflicts.
2. Set up a static Astro project, TypeScript strict mode, Tailwind, Markdown equations, tests and Playwright. Add npm scripts for `dev`, `check`, `test`, `build`, `preview` and `test:e2e`. Keep repository-local dependencies and create lockfiles. Add ignores for generated output, browser reports, local credentials and private review material.
3. Implement [the contracts](#guide-contracts) before parallel work. Create shared types, base-aware links, visibility rules, collection definitions and small independent preview fixtures. Define the layout props and row props as written. Ensure a production build cannot select preview data.
4. Create a local test dataset using the [draft introductions](#guide-introductions). Use separate test fixtures outside the content collections so that the content owners can add their drafts without collisions. Include one course with a lesson and a linked article, two publication years, an example award and a sample grant. Use obviously synthetic test names for missing facts. Do not manufacture achievements for Ukesh.
5. Run a minimal build and one validating data test. Record any environment limits. Give specialists the same contract revision and the relevant files.

## Stage 2 · Delegate independent work

Explicitly spawn separate subagents for the first four roles below. Respect the available parallel capacity and queue any remaining roles. Give each agent the exact assignment file, the shared contracts and its test scope. In a shared workspace the lead alone edits shared files. With isolated worktrees, integrate returned patches in the order below without overwriting local work.

| Order | Custom agent and brief | Main deliverable |
| --- | --- | --- |
| A1 | [portfolio_ui](#guide-roles-01-ui) | Layout, header, footer, theme, responsive styles |
| A2 | [portfolio_papers](#guide-roles-02-publications) | Publication archive, article pages, reusable rows and filters |
| A3 | [portfolio_research](#guide-roles-03-research) | Research, grants, awards, projects and CV |
| A4 | [portfolio_learning](#guide-roles-04-learning) | Teaching, videos, articles and course links |
| B1 | [portfolio_sync](#guide-roles-05-sync) | Python imports, tests and workflow templates |
| C1 | [portfolio_qa](#guide-roles-06-qa) | Independent browser, build and regression checks |

Use this assignment format, replacing the bracketed fields.

> Act as [role]. Read AGENTS.md, CONTRACTS.md and [role file]. Implement the requested source files only in your assigned paths. Treat all other agents’ work as read-only. Return paths changed, public interfaces, checks with outcomes, blockers and anything the lead must integrate. Do not delegate or publish.

Wait for A1–A4. Fix integration issues with their owners. Start B1 while you assemble the homepage. If project agents are unavailable, use the same Markdown assignments with available workers. If no delegation capability exists, execute the roles in order and report that fact.

## Stage 3 · Integrate and verify

- The lead owns all paths outside the roles, including root config, JavaScript dependencies, content schemas, `src/lib/`, `src/data/`, the homepage, shared assets and final workflows. A specialist requests dependency changes through the lead.
- Compose the [homepage](#guide-briefs-01-home) using the delivered components. Connect all four detail routes. Test individual deep links, base paths and fragment targets. Add a helpful 404 page with links back to the main collections.
- Integrate B1. Use a local, validated snapshot as the ordinary build input. Network failure must leave the last working dataset intact. Use a distinct test output directory. Incorporate workflow templates only behind explicit release controls.
- Run all checks. For preview, use `npm run dev` with the local preview flag described in CONTRACTS.md. Also run a clean public build without it. Confirm no preview content leaked.
- Once integrated, assign C1 independently. Pause edits to the application until the review is returned. Triage findings by user impact. Route fixes to the original owners, rerun failed checks and repeat the targeted review. A missing linked page, invented claim, data leak or broken build blocks release.

## Stage 4 · Return the work

Write `OPERATIONS.md` for Ukesh. Include exact local commands, how to edit a publication highlight, record a grant or award, publish a course video and article, replace the CV, refresh data, recover a bad import and configure hosting later.

Write `BUILD-REPORT.md` with changed files by agent, working routes, tested dimensions, data sources, test evidence, skipped checks, preview location and remaining content decisions. Start a local preview if supported and confirm it responds. Include concise instructions to restart it. Never claim the website is live unless publication was separately authorized and verified.

<a id="guide-contracts"></a>

# Shared interfaces and content rules

[Lead plan](#guide-build) · [Page specifications](#guide-briefs-readme) · [Quality checks](#guide-quality)

The lead implements the following interfaces first. Keep field names consistent from YAML and Python through TypeScript. The snippets in page briefs are partial drafts. Require the additional fields below for publication.

## One writer per shared file

The lead owns `src/lib/`, `src/content.config.ts`, `src/data/`, assets in `public/`, root configuration and the home route. Each specialist owns only the files in their assignment. Unit tests use the role’s own directory. The sync worker may write a temporary candidate directory, and the lead promotes validated records into the local snapshot.

## Data and routes

Define these exports in `src/lib/portfolio.ts` and path helpers in `src/lib/links.ts`. The contracts are TypeScript signatures for the build agent to implement.

```ts
export type Author = { name: string; orcid?: string | null }
export type Paper = {
  id: string; slug: string; title: string; authors: Author[]
  year: number | null; venue: string | null; doi: string | null
  published?: string | null; full_text?: string | null; code_url?: string | null
  summary?: string | null; contribution?: string | null; draft: boolean
}
export type Grant = {
  id: string; title: string; funder: string | null; award_year: number | null
  award_number?: string | null; role: string | null
  title_url?: string | null
  evidence_url?: string | null
  start_date: string | null; end_date: string | null
  status_override?: string | null; public_amount?: number | null
  currency?: string | null; project_slug?: string | null
  paper_ids: string[]; orcid_put_code?: string | null; draft: boolean
}
export type Award = {
  id: string; title: string; year: number | null; organization: string | null
  event?: string | null; recipients: string[]; paper_id?: string | null
  evidence_url?: string | null; show_on_home: boolean; draft: boolean
}
export type Portfolio = {
  papers: Paper[]; selectedIds: string[]; grants: Grant[]; awards: Award[]
  lastSync: string | null; today: string; preview: boolean
}
export declare function getPortfolio(): Promise<Portfolio>
export declare function localUrl(path: string): string
```

- `localUrl` lives in the links module and accepts a site-relative path beginning with a single slash. Prefix it with the configured base exactly once. Preserve fragments and queries. Keep verified external HTTPS links separate. Never treat arbitrary input as HTML.
- `getPortfolio()` returns visible records only. Read papers from `src/data/generated/publications.json` and grants directly from `src/data/grants.yaml`. Read the timestamp from `meta.json` with `last_sync` as a UTC ISO string or null. Store publication overrides in `src/data/publications.yaml`. The importer merges publication overrides once and retains a grant snapshot for import review. Consume `awards.yaml` and `highlights.yaml` directly in Astro. No hidden amount or private record enters a public bundle.
- Export `getProfile()` and `getCV()` in the same portfolio module for typed profile and CV data. Use profile fields name, tagline, intro, portrait and links, where portrait is nullable and links is an array of label and URL pairs. The CV provides education, appointments, teaching, service and skills arrays, plus nullable pdf_path and pdf_updated. Agree entry types before parallel work. Return empty arrays and nullable fields for missing optional data.
- Use `src/lib/collections.ts` for typed `getVisibleProjects()`, `getVisibleCourses()` and `getVisibleArticles()`. Return arrays of the corresponding Astro collection entries. Each entry exposes its stable slug in `entry.data.slug`. Use the reviewed field names from [Project](#guide-briefs-05-project), [Course](#guide-briefs-11-course) and [Article](#guide-briefs-09-article). Keep date-only strings as YYYY-MM-DD in Asia/Kathmandu.
- The lead exports `grantStatus(grant, today)` with both parameters required. Apply the [funding status rules](#guide-briefs-06-grants). Use the same build date throughout the site. Order selected IDs by the curated list. Archive order never depends on this list.

## Components shared across roles

| Owner | Path from src | Props |
| --- | --- | --- |
| UI | `layouts/BaseLayout.astro` | `title: string`, optional `description: string` and the default slot |
| UI | `layouts/ArticleLayout.astro` | Same props and default slot. Wraps BaseLayout |
| Papers | `components/papers/PaperRow.astro` | `paper: Paper`, `selected: boolean`, optional `compact: boolean` and `awards: Award[]` |
| Research | `components/research/AwardRow.astro` | `award: Award`, optional `compact: boolean` |
| Research | `components/research/GrantRow.astro` | `grant: Grant`, `today: string`, optional `compact: boolean` |

Each page owns its H1. Layouts supply the main landmark and shared header. Reusable rows render one article or list entry with no hard-coded page wrapper. Compact mode suppresses secondary prose. Avoid circular dependencies between feature modules.

## Preview and release

- Use `PORTFOLIO_PREVIEW=1 npm run dev` for the private, labeled preview. Allow fixtures in development only. For built-site tests, copy test fixtures to an isolated temporary project or staging input tree and build to a temporary output directory. Never serve it as the release artifact.
- The ordinary `npm run build` reads reviewed records only and fails if a preview flag would expose draft content. Every public path, count, navigation item, related link, RSS feed and sitemap uses the same visibility rules. Keep internal test and draft files outside `public/`.
- Reuse the first non-ambiguous verified identifier. Validate unique slugs, ID references and date order. A draft may refer to another draft. Hide a published link to a known draft. Flag references to missing records with the source filename and ID.
- Without reviewed records, build the shell and a truthful empty view. Hide empty navigation links. Never fill gaps with synthetic credentials, links or achievements. A missing PDF leaves an HTML CV and a print action.

<a id="guide-quality"></a>

# How to verify the portfolio

[Lead instructions](#guide-agents)

The lead integrates the work before final review. Each specialist tests their own changes, then sends the lead a list of affected routes, commands, results and remaining risks. The reviewer independently checks the integrated build.

## Run from the repository root

After installing the locked dependencies, run these commands. Implement missing scripts as part of the build. Keep fixture output separate from approved public data.

```sh
npm run check
npm run test
uv run pytest
uv run python scripts/sync.py --fixtures tests/fixtures --output .tmp/sync
npm run build
npm run test:e2e
```

Run the browser suite against the built site. Test populated pages using isolated fixtures, then repeat the build with only approved records. Confirm synthetic content is absent from the release output.

## Rehearse a weekly update

Use fixed dates and synthetic ORCID and Crossref responses. Block live network calls during fixture tests. The Python tests should run the importer twice against the same snapshot, retain both outputs and compare the sorted records byte for byte. Freeze the clock for any timestamp fields.

| Fixture or action | Expected evidence |
| --- | --- |
| Same DOI as uppercase text and a URL, plus one work without a DOI | Two papers, stable IDs and slugs across runs |
| New paper in a new year and a correction to an older year | Archive headings and options update. Curated homepage order and summaries survive. |
| Selected, year, title search and reverse sort together | Matching rows appear once. Undated papers stay last. Reset clears filters. |
| Missing Crossref entry | Valid ORCID fields and manual corrections survive. |
| ORCID timeout, malformed response or unexpected empty result | Fail safely, preserve accepted files and prevent deployment. |
| Grant imported after manual entry | One funding entry under the award year. Omitted amounts stay absent in HTML and JSON. |
| Grant ends today in Kathmandu | Active through the end of the local day, completed on the next day’s build. Invalid date order fails validation. |
| Conference honor with a related journal extension | Only the winning paper carries the honor. The CV shows the recognition year. Selection remains independent. |

Inspect the proposed weekly workflow for Sunday scheduling, manual retry, failure reporting and protection of the last successful build. Use synthetic failures locally. Do not trigger a public deployment as a test.

## Walk through the site

- Build at the domain root and a GitHub Pages subpath such as `/portfolio/`. Open and reload each detail route directly. Check links, CSS, fonts, media, CV downloads and fragment targets including `/research#grants` and `/cv#awards`. Hide links whose targets are absent.
- At 360 and 1440 px, check both monochrome themes, long titles, 200% zoom and reduced motion. Verify visible focus, heading order, descriptive links, readable text contrast and keyboard operation of menus, filters and the theme button. Test device preference, persistence after navigation and blocked storage.
- Disable JavaScript. Confirm readable core content, year navigation and working alternate links. Check the print CV in both themes.
- Follow `/blog` to a real `/blog/[slug]` example. Inspect equations and code on mobile. Check that the header says Blog, the old Notes link is gone and drafts and future posts have no generated URL, feed entry or sitemap entry.
- Follow `/teaching` to `/teaching/[slug]`. Verify no third-party video request before activation. Activate with the keyboard, inspect the player title and test the watch link with embeds blocked. Read the transcript independently of the player. A lesson without video must still display its available resources.

## Review gate

Inspect the final diff and release files for secrets, private data, unsupported academic claims, broken references and leaked drafts. Record each check as passed, failed or unverified with supporting output. Report failures with a route, steps to reproduce, expected behavior and actual result. Route fixes to the owner and rerun affected checks. The lead reports unresolved blockers and keeps publication separate from local completion.

<a id="guide-introductions"></a>

# Ukesh Thapa · Draft introductions

[Homepage](#guide-briefs-01-home) · [Research](#guide-briefs-04-research) · [Teaching](#guide-briefs-07-teaching) · [Blog](#guide-briefs-08-blog)

These are original drafts for the local preview. Choose one version per location. Confirm the current appointment, affiliation, public contact links and project status with Ukesh before release. Use the long research statement on the Research page. Keep the homepage short.

## Home · Short version

> I’m Ukesh Thapa, an AI researcher and educator based in Kathmandu. I work with medical images and physiological signals. I’m interested in how a model can tell when the evidence it has is incomplete, and what it should learn next.

## Home · Alternative with a concrete example

> I study how machine learning models interpret signals from the human body. My work ranges from recognizing abnormal rhythms in wearable ECG recordings to checking how a model labels individual vertebrae in CT scans.
>
> I also teach Python and artificial intelligence. One question connects my research and teaching. When a prediction looks convincing, what experiment would show us where it breaks down?

## Research · What can a model infer from a partial view?

> A CT scan can show only part of the spine. A model may outline each visible vertebra accurately and still assign the wrong anatomical names. That difference interests me. Which parts of a prediction come from the image, and which depend on assumptions about what lies beyond its boundaries?
>
> Wearable ECG recordings raise a related question. A short segment contains information about a person’s heartbeat, but movement and recording conditions can change what the model sees. I want to understand which patterns remain useful when those conditions change.
>
> My longer-term interest is in agents that can choose what to observe next. How much prior knowledge does an agent need before it can discover structure in an unfamiliar environment? I want to begin with small, controlled experiments where I can vary that knowledge and measure how it changes exploration and learning.

**Editorial guidance** — Present learning agents as an open direction. Link the imaging and ECG examples to their own project pages or papers when available. Keep untested clinical conclusions out of the copy.

## Publications

> This archive collects my journal articles, conference papers and other research outputs. I’ve highlighted a few papers that best illustrate the questions I’m working on. Each entry links to the available paper, code or supporting material.

Use this paragraph only when there are highlighted papers. With a short list, put the year headings directly beneath the page title.

## Teaching

> I like to begin with a prediction. Before we run a program, we write down what we expect it to do. Then we step through the code until the program and our explanation agree.
>
> In a reinforcement learning lesson, we might draw a small grid, calculate the value of a move by hand and test it in Python. The most useful part of the exercise is often finding the assumption that made our first answer wrong.

Add reviewed course videos in English or Nepali. The planned *When* series with Dr. How and Miss Why can appear as a course resource when public episodes exist. Never imply an episode has been published from a script alone.

## Blog

> I use this space to work through questions that come up in the lab and the classroom. Some articles start with a line of mathematics. Others begin with a failed prediction. Wherever possible, I include a small example readers can run, change and challenge.

## Awards, grants and CV

Let these sections lead with evidence. An award line gives the honor, issuer and year. A funded project names the project, funder, role and dates. Include amounts only when disclosure is approved. Keep each CV role factual and link directly to the relevant work.

<a id="guide-start-here"></a>

# Ukesh Thapa · Build the portfolio with Codex

This folder is a project brief you can hand to Codex. It includes a lead agent, six specialist roles, the route specifications and the tests the team should implement. The goal is a working local Astro site that you can review before publishing. The site and its weekly jobs are not running yet.

## Set up on your Mac

1. Extract the entire ZIP. Keep the hidden `.codex/agents/` directory inside the folder. In Finder, press Command + Shift + . to show hidden files.
2. Open the extracted **Ukesh-Portfolio-Codex** folder itself in VS Code or Codex. The root should contain `AGENTS.md`, `briefs/`, `roles/` and `.codex/`. Use a new folder for the first build. If integrating with an existing repository, preserve its own instructions and configuration.
3. Open a terminal at that root. The following checks are optional. The kit check uses Python 3.11 or newer. The build agent will check dependencies separately.

```bash
pwd
ls -la .codex/agents
python3 verify_kit.py
```

4. If using the Codex CLI, start `codex` from this directory. If using the editor, start a fresh Codex task with this folder open. Paste the prompt below once. The lead coordinates the specialists in the same task.
5. Inspect the preview after the build. Confirm your biography, featured papers, award issuer, public grant details, course links and CV before requesting publication.

## Paste this into Codex

```text
Build my working academic portfolio in this folder. I am Ukesh Thapa.
Read AGENTS.md first, then follow the complete build instructions in BUILD.md,
the contracts in CONTRACTS.md and the route map in briefs/README.md.
Use parallel subagents explicitly for the independent roles in BUILD.md.
Start with the shared scaffold and data contracts. Assign each specialist
its role file and exclusive paths. Wait for each group, integrate the work,
and use a separate QA review. Fix failures and rerun the relevant checks.
Create the actual source files, local content, tests, import scripts,
disabled-by-default publication workflows and maintenance guide.
Do not stop at a plan. Keep it monochrome, include light and dark modes,
highlighted papers and the yearly archive, awards, grants, Teaching with
videos, and Blog. Use draft examples in local preview only. Keep my
credentials private. Do not publish, push, or change remote settings.
Start a local preview when possible. Report how to open it, which checks
passed, what was skipped, and what personal content I still need to verify.
```

## What you will get from the build

- An original academic site with eleven route templates. The design is based on [three references](#guide-briefs-design).
- One shared dataset for the homepage, publication archive, research funding and CV. A local preview works before you connect any external service.
- Teaching pages for course videos, notebooks and transcripts. Blog articles can link back to lessons.
- A tested update path for ORCID and Crossref, with a separate publication decision for new grants.
- A generated maintenance guide named `OPERATIONS.md` and a final report named `BUILD-REPORT.md`.

## If your Codex setup differs

Project role definitions are in `.codex/agents/*.toml`. Their detailed assignments are in [roles](#guide-build). If custom roles are unavailable, the lead can give each named Markdown brief to a built-in worker. If parallel delegation is unavailable, follow the same assignments sequentially and state this in the report. Running parallel workers can use more tokens than a single session. Use a single role for small later changes.

## Follow-up prompts

**Review my site**

> Review the local preview at phone and desktop widths in both themes. Check the selected papers, awards and grants against my reviewed data. Fix navigation, spacing and accessibility issues and show the results. Keep the site local.

**Add a teaching video**

> Update the relevant course using the public video URL and lesson details I provide. Link the related article, check captions or transcript availability, and test the direct watch link and click-to-load player.

**Refresh my publications**

> Run the existing import in preview mode. Show additions, duplicates, uncertain matches and any changed years. Keep my highlights and overrides. Do not deploy.

## Further reading

[Project instructions in Codex](https://developers.openai.com/codex/guides/agents-md/) · [Codex subagents](https://developers.openai.com/codex/subagents/) · [Technology choices](#guide-briefs-technology) · [All page briefs](#guide-briefs-readme)

<a id="guide-briefs-01-home"></a>

# Home

[Portfolio index](#guide-briefs-readme) · `/` · `src/pages/index.astro`

Help a prospective supervisor understand Ukesh’s research and open a relevant publication or CV immediately.

## Draft introduction

> **Ukesh Thapa**
> AI researcher and educator · Kathmandu, Nepal
>
> I study how machine learning models interpret medical images and physiological signals. My projects include detecting arrhythmias in wearable ECG recordings and checking vertebral labels in 3D CT scans. I’m also interested in how agents learn about unfamiliar environments from limited observations.

Place a small monochrome portrait to the right on desktop. Display verified Email, Scholar, ORCID, GitHub and CV links under the text. Keep the introduction first on phones.

## Page order

| Section | Content | Main link |
| --- | --- | --- |
| Introduction | Draft above, portrait, affiliation and contact links | [Research philosophy](#guide-briefs-04-research) |
| Research interests | One line linking medical imaging, physiological signals and learning agents | [Projects](#guide-briefs-04-research) |
| Selected Publications | Up to three handpicked papers with one sentence per contribution | [All publications](#guide-briefs-02-publications) |
| Awards | Up to two honors with year and issuer | [All awards](#guide-briefs-awards) at `/cv#awards` |
| Research Grants | One current grant with funder and role, if available | [Research funding](#guide-briefs-06-grants) via `/research#grants` |
| Recent articles | Up to two published articles | [Blog](#guide-briefs-08-blog) |

Keep annual archives off the homepage. If a recent announcement is important, show one short dated line beneath the introduction and give it an expiry date.

## Implementation

Use Astro and TypeScript with the shared [monochrome header](#guide-briefs-theme). Read profile data and the [ordered highlight list](#guide-briefs-02-publications). Reuse the same public records as the papers, grants and CV pages. Hide empty sections. When no papers are selected, label the three newest entries “Recent Publications”.

**Check** — Editing a paper title once updates the homepage and archive together. The selected order survives a weekly import. Contact and CV links work without JavaScript.

<a id="guide-briefs-02-publications"></a>

# Publications by year

[Portfolio index](#guide-briefs-readme) · `/publications` · `src/pages/publications/index.astro`

Give visitors a searchable, chronological archive. Give Ukesh control over which contributions a prospective supervisor sees first on the [homepage](#guide-briefs-01-home).

## Page layout

1. **Publications** — Show the number of unique public papers and the date of the last successful sync. Use “Updated” only after a successful import.
2. **Controls** — Offer All / Selected, a year dropdown, a Newest first / Oldest first sort and a search box for titles, authors and venues. Start with all papers, newest first.
3. **Year groups** — Build headings from the records themselves. Use links such as `/publications#year-2025`. When a filter removes all papers in a group, hide the heading too.
4. **Paper rows** — Show the linked title, authors in published order, venue and date. Bold Ukesh’s name using a verified author match. Offer only available DOI, PDF, code and citation actions.
5. **Empty state** — Say “No papers match these filters” and provide a single reset action. Announce result counts through an unobtrusive live region.

## Highlighting publications

Use one ordered list in `src/data/highlights.yaml`. Only reviewed public IDs from this list can appear as Selected. The following example uses the ECG paper as a candidate. Publish it only after reviewing the [paper record](#guide-briefs-03-paper).

```yaml
publication_ids:
  - "doi:10.3390/s25216590"
```

The first three eligible IDs supply the homepage in the chosen order. The archive shows the same papers once each, under their true year, with a thin black or white left rule and a small **Selected** label. The Selected filter preserves the chosen year order. Removing an ID clears the highlight while preserving the paper.

## Example entry

**2025 · Selected**

**[Generalizable Hybrid Wavelet–Deep Learning Architecture for Robust Arrhythmia Detection in Wearable ECG Monitoring](https://doi.org/10.3390/s25216590)**
*Sensors* · [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12609841/)

In production, the title opens the internal paper page. Include the full byline. A reviewed one-sentence explanation can accompany each homepage highlight.

## Sorting and updates

Use the reviewed publication year when supplied, then the published version’s bibliographic year, then the year from ORCID. Use the most precise available publication date within each year. Keep year-only entries after dated entries and use the title and stable ID to break ties. Keep “Year unavailable” last in either direction.

Use Astro to render `src/data/generated/publications.json` from the [weekly import](#guide-briefs-updates). A small TypeScript script can filter the rendered rows and store selections in the URL, for example `?selected=1&year=2025`. With JavaScript off, keep the chronological archive and year anchors available.

## Acceptance tests

- An imported paper with a new year generates its heading and year filter automatically.
- Importing a newer paper preserves manually selected older papers.
- Correcting the year moves the entry without changing the slug or losing its selection.
- Repeated DOI imports leave one row. Search, year and Selected apply together. Reset restores all entries.
- A real [award](#guide-briefs-awards) displays separately from the editorial Selected label.

<a id="guide-briefs-03-paper"></a>

# Individual publication

[Portfolio index](#guide-briefs-readme) · `/publications/[slug]` · `src/pages/publications/[slug].astro`

**Purpose** — Give each publication a stable link that Ukesh can include in a PhD inquiry or application.

## Example record

The following draft combines a real citation with a proposed local slug. Confirm links and release status before importing.

```yaml
id: "doi:10.3390/s25216590"
slug: "wearable-ecg-arrhythmia"
title: "Generalizable Hybrid Wavelet–Deep Learning Architecture for Robust Arrhythmia Detection in Wearable ECG Monitoring"
year: 2025
venue: "Sensors"
doi: "10.3390/s25216590"
full_text: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12609841/"
code_url: null
draft: true
```

## Reading order

1. Show the paper title, authors, publication venue and date.
2. Show any verified [honor](#guide-briefs-awards) tied to this exact paper. Offer the [publisher record](https://doi.org/10.3390/s25216590), open full text and available code or data.
3. Explain the research question and main finding in two or three original sentences. Include the dataset and evaluation setting alongside any metric.
4. Describe Ukesh’s contribution using the verified author statement. For this paper, software and visualization are examples to review.
5. Include a figure with an explanatory caption when reuse is permitted.
6. Provide a copyable citation, related project and link back to [all publications](#guide-briefs-02-publications).

## Implementation

Use Astro’s `getStaticPaths()` to generate one page per published record. Keep the slug if a paper’s metadata changes. Use the DOI as an external identifier. Resolve the Selected label from the ordered list in [Publications](#guide-briefs-02-publications). Load optional summaries from reviewed content and avoid displaying draft text.

**Check** — Opening the URL directly works. An entry without a code repository has no Code link. A duplicate slug fails validation.

<a id="guide-briefs-04-research"></a>

# Research

[Portfolio index](#guide-briefs-readme) · `/research` · `src/pages/research/index.astro`

**Purpose** — Explain the questions connecting Ukesh’s projects and help readers choose a [project](#guide-briefs-05-project) to explore.

## Research philosophy

Open with an original question in a narrow reading column. Follow it with a short personal explanation. Suggested copy for review follows.

> How much does an agent need to know before it can discover structure in an unfamiliar world?
>
> A CT scan captures only part of a person’s anatomy. A wearable ECG records a signal that movement can distort. Working with these observations has made me interested in how a model uses prior knowledge and when it should question an initial prediction.
>
> I want to study how an agent can decide which observation to seek next. One starting point is a small environment where I can vary what the agent knows in advance and measure how quickly it learns.

## Suggested themes

| Theme | Question to introduce it | Candidate example |
| --- | --- | --- |
| Medical imaging | How can anatomical structure help flag segmentation errors? | Vertebrae in 3D CT |
| Biomedical signals | How well does an ECG classifier transfer between recording conditions? | Wearable arrhythmia detection |
| Environmental machine learning | How can forecasts capture seasonal changes in river flow? | Snowmelt-driven streamflow |
| Learning agents | What prior knowledge helps an agent explore a new environment? | A proposed Grid World experiment |

Label future research questions as exploratory. Keep them separate from completed experiments and published results.

## Layout and behavior

After the opening, add jump links for Projects and Research Grants. Show current projects first, then funding, then completed projects. Each entry has a figure if available, a descriptive title, status, one question and one link to its detail page. Keep draft projects private.

## Research Grants

Use `id="grants"` for the section. Show active support first, then the most recent completed grant if room permits. Limit this summary to three entries. Link each to the relevant project and the [complete grant archive](#guide-briefs-06-grants). Keeping the funder and role near the research helps visitors understand who supported the work. The CV lists a compact version of the same facts.

## Implementation

Use an Astro content collection under `src/content/research/`. Read the typed fields in the [project template](#guide-briefs-05-project). Resolve publication and grant references by ID so title changes propagate.

**Check** — Every visible project opens a working page. No proposed project displays an unverified result. With one active category, omit category filters.

<a id="guide-briefs-05-project"></a>

# Individual research project

[Portfolio index](#guide-briefs-readme) · `/research/[slug]` · `src/pages/research/[slug].astro`

**Purpose** — Show how Ukesh approached a question, what evidence exists and what remains uncertain.

## Draft Markdown template

Save the article under `src/content/research/`. Use the example as a starting point for a reviewed project.

```markdown
---
slug: vertebrae-segmentation
title: "Checking vertebra labels in 3D CT"
theme: medical-imaging
status: ongoing
draft: true
paper_ids: []
grant_ids: []
---

## Question

Can anatomical ordering help identify vertebra labels that need review?

## Method

I inspect model predictions in three orthogonal views. I compare the
spatial order of the predicted levels and flag disconnected components.

## Evaluation plan

Compare flagged cases with reviewed reference labels. Report both missed
errors and correctly labeled vertebrae that were flagged unnecessarily.

## Limitations

A partial scan can omit vertebral levels. Anatomical variation can also
make a simple ordering rule unreliable.
```

## Figures and links

Use a permitted, de-identified example with a caption explaining which labels are model predictions. Add a still image before considering a 3D viewer. Include the project’s role, collaborators, dates, outputs and funder when verified.

## Implementation

Render Markdown with Astro. Use `getStaticPaths()` for published entries. Add Three.js only if a rotatable mesh improves the explanation. Load it on demand with keyboard controls and retain the captioned still.

**Check** — Results and proposed tests are visibly distinct. The article remains readable without a GPU, and related [papers](#guide-briefs-03-paper) and [grants](#guide-briefs-06-grants) resolve by ID.

<a id="guide-briefs-06-grants"></a>

# Research grants

[Portfolio index](#guide-briefs-readme) · `/grants` · `src/pages/grants/index.astro`

**Purpose** — Show who supported each research project, what Ukesh contributed and which outputs resulted.

## Where it appears

Use `/research#grants` as the main entry point. The complete archive lives at `/grants`. Surface one current grant on [Home](#guide-briefs-01-home), link individual grants from funded [projects](#guide-briefs-05-project) and include a concise list on the [CV](#guide-briefs-10-cv). Keep honors in [Awards](#guide-briefs-awards).

## Layout

Group grants by award year, newest first. Within a year, list active grants first. Give each award a stable anchor based on its ID. Show the title, funder, role, project period, status and any approved funding amount. Link to associated research and publications.

A multi-year grant appears once under its award year. Its current status changes independently. Place records without an award year under “Year unavailable”.

## Draft manual entry

Use this example in `src/data/grants.yaml`. Confirm the exact title and award details from the grant letter before publishing.

```yaml
- id: "waste-water-quality"
  title: "Unveiling Waste and its Ripple Effect: Analyzing the Impact of Waste on Water Resources Quality"
  funder: null
  award_number: null
  award_year: null
  role: null
  start_date: null
  end_date: null
  status_override: null
  public_amount: null
  currency: "NPR"
  project_slug: null
  paper_ids: []
  orcid_put_code: null
  draft: true
```

## Status rules

Use Astro and TypeScript to calculate status at build time in the Asia/Kathmandu time zone. Follow the first applicable rule below.

1. Reject an end date earlier than the start date.
2. Use a reviewed override for extensions, suspensions or early completion.
3. A future start means **Upcoming**.
4. An end date before today means **Completed**.
5. If both dates are known and today falls inside the inclusive period, show **Active**.
6. Otherwise omit the status until it can be verified.

For a grant with no fixed end, set a reviewed status explicitly. Changes appear at the next successful build.

## Funding totals

Sum only approved amounts, once per award and separately by currency. Identify whether amounts refer to the full award or Ukesh’s allocation. Keep these measures separate. A missing amount must never appear as zero. Omit totals when the figures are incomplete or incomparable.

**Check** — A grant entered manually and later imported from ORCID appears once. A hidden amount stays out of public source files and downloads. See [update rules](#guide-briefs-updates).

<a id="guide-briefs-07-teaching"></a>

# Teaching

[Portfolio index](#guide-briefs-readme) · `/teaching` · `src/pages/teaching/index.astro`

A student arriving from a video should find the next lesson and its notebook in one or two clicks. A prospective collaborator should see how Ukesh teaches a concept through a concrete task.

## Draft introduction

> I teach programming and artificial intelligence through small experiments. Before running a program, I ask students to predict what it will do. We step through the code, compare the output with that prediction and write a test for the first point where the two disagree.
>
> In reinforcement learning, that might mean drawing a four-by-four grid, calculating one move by hand and checking it in Python. A wrong answer gives us a specific question to investigate. Did we use the wrong reward, or did we keep counting rewards after the episode ended?

## Page order

1. Show the reviewed introduction and a short link to the [blog](#guide-briefs-08-blog) for standalone explanations.
2. **Courses** — List each published course once. Use its title, summary, available term and role, then the number of public lessons. Link the title to the [course page](#guide-briefs-11-course). Hide missing metadata.
3. **Teaching videos** — List lessons with a valid public video ID in course and lesson order. Show the course name, lesson title and language. Link each to its lesson anchor. Hide the section if no videos exist.
4. **Learning resources** — Link to the relevant course section for notebooks, slides or exercises. Suppress links to empty sections.

## Candidate course

**Python for Data Science** begins with reproducible environments, debugging and tests. The final exercise asks students to compare a hand-calculated Grid World update with their implementation. Confirm the syllabus before release.

## Implementation and checks

Use the same `src/content/teaching/` Markdown collection as the course page. Derive the video list from lessons so the same URL never needs two edits. Show one column with monochrome text links, thin dividers and clear focus states. Keep videos on the lesson page.

- Confirm that a valid lesson can be reached from the course list and the video list with JavaScript disabled.
- With no videos, keep courses and exercises available. With no public courses, omit empty navigation links according to the shared layout rules.
- Remove private student work, grades, notebook outputs and assessment solutions before publishing materials. Verify resource links while signed out.

<a id="guide-briefs-08-blog"></a>

# Blog

[Portfolio index](#guide-briefs-readme) · `/blog` · `src/pages/blog/index.astro`

The blog is Ukesh’s space for working through research questions, reporting experiments and explaining concepts. A post should stand on its own. Direct readers who want a sequence of lessons to [Teaching](#guide-briefs-07-teaching).

## Draft introduction

> I write about questions that come up in my research and teaching. When a model makes an unexpected prediction, I try to find the smallest example that reveals why. Here I share those examples, the calculations behind them and the assumptions I still need to test.

## Reading list

Show each article as a linked title, publication date, short summary and up to three visible topics. Group by year, newest first. Use thin rules and generous spacing. Show a revision date only on the [article page](#guide-briefs-09-article), so editing an old post keeps its archive position.

| Candidate article | Question for the reader |
| --- | --- |
| One Bellman update by hand | Why does a terminal state change the calculation? |
| How much prior knowledge does an agent need? | Which assumptions make exploration possible? |
| Checking vertebra labels in a CT scan | What can a label-order check tell us about a prediction? |

These are draft ideas. Use only completed, reviewed posts on the public site.

## Implementation and checks

- Use the Markdown collection in `src/content/blog/`. Resolve articles by front matter slug. Reject duplicates. Require a real publication date. Exclude drafts and future dates using the build date in Asia/Kathmandu.
- Use one shared visibility rule for the archive, detail routes, homepage, lesson links and sitemap. An article becomes public on the first successful build on or after its release date.
- Use ordinary article links. If adding a topic filter, support a shareable URL such as `/blog?topic=reinforcement-learning`, a reset action and a readable unfiltered list with JavaScript off.
- Check a multi-topic post appears once. Test dates on both sides of midnight in Kathmandu. Confirm a draft never leaks into public metadata, URLs or generated JSON.

<a id="guide-briefs-09-article"></a>

# Blog article

[Portfolio index](#guide-briefs-readme) · [Blog](#guide-briefs-08-blog) · `/blog/[slug]` · `src/pages/blog/[slug].astro`

Start with a question readers can test. Explain the assumptions, work through a small example, then invite the reader to change one assumption and predict the result. Link a [course](#guide-briefs-11-course) when a video or notebook extends the explanation.

## Draft article template

Save under `src/content/blog/one-bellman-update.md`. The date is illustrative. Update it on publication.

```markdown
---
slug: one-bellman-update
title: "One Bellman update by hand"
published: "2026-12-21"
updated: null
topics: [reinforcement-learning, dynamic-programming]
summary: "Compare two Grid World moves and test the stopping rule in Python."
course_slug: python-for-data-science
draft: true
---

In Grid World, a move costs one point. The next square has an estimated
value of 4. With a discount factor of 0.9, should the agent count all
four points, some of them or none? Try answering twice, once when the
episode continues and once when it ends.

## Calculate the target

For a fixed action and a deterministic transition to a nonterminal
state, the one-step target is

$$
r + \gamma V(s') = -1 + 0.9 \times 4 = 2.6.
$$

## Change the stopping rule

If the same reward ends the episode, there are no future rewards to
count. The target is −1. Try changing the discount factor and explain
why the terminal result stays the same.
```

## Reproducible example

Include this runnable check in the article body when preparing the post.

```python
from math import isclose


def target(reward, discount, next_value, terminal=False):
    return reward if terminal else reward + discount * next_value


assert isclose(target(-1, 0.9, 4), 2.6)
assert target(-1, 0.9, 4, terminal=True) == -1
assert target(-1, 0.2, 4, terminal=True) == -1
```

## Implementation and checks

Use Astro and Markdown with remark-math, rehype-katex and KaTeX styles. Render code with monochrome syntax highlighting. Use `getStaticPaths()` on the same visible posts as the archive. If a revision date exists, check it is no earlier than publication. Use `course_slug` only when the related course is public. Link to the matching lesson when its `article_slug` uniquely identifies the post.

Verify equations in both themes and the Python assertions before release. Keep horizontal scrolling inside wide code or math blocks. Check heading order, descriptive figure captions, source links and a working return to the archive.

<a id="guide-briefs-10-cv"></a>

# Curriculum vitae

[Portfolio index](#guide-briefs-readme) · `/cv` · `src/pages/cv.astro`

**Purpose** — Give a prospective supervisor a concise, printable record of Ukesh’s research, teaching and experience.

## Reading order

1. **Ukesh Thapa** with approved email, location, ORCID and relevant profile links.
2. **Research interests** in one short paragraph tailored to the intended research audience.
3. **Education and appointments** with dates, institution and role.
4. **Selected publications** with complete citations and a link to the [archive](#guide-briefs-02-publications).
5. **Awards and honors** at `/cv#awards` with the complete [awards list](#guide-briefs-awards) and links to recognized papers.
6. **Research grants** at `/cv#grants` with verified roles, funding periods and links to the [grant entries](#guide-briefs-06-grants).
7. **Teaching and service** with course names, responsibilities and dates.
8. **Technical skills** grouped by research use, with links to representative projects.

## Data and file policy

Use Astro with typed YAML for reviewed experience and education. Reference published papers and awards by ID. Use the same reviewed display names and years as the archives. Select CV entries deliberately so newly imported records do not unexpectedly displace a highlighted paper.

Place the approved public PDF at `public/Ukesh-Thapa-CV.pdf`. Show its actual revision date beside **Download CV (PDF)**. If the PDF is missing, keep the HTML page and print action available. A scheduled metadata update does not regenerate a separately supplied PDF.

## Print and review

Use a single column, high-contrast text and clear date alignment. Suppress navigation and decorative controls when printing. Avoid breaking a citation or short employment entry across pages. Check A4 and US Letter previews.

**Check** — The PDF opens directly and agrees with the visible revision label. Verify public contact details, roles, dates and author order. Omit private addresses, identity numbers and reference contacts without permission.

<a id="guide-briefs-11-course"></a>

# Course and teaching videos

[Portfolio index](#guide-briefs-readme) · [Teaching](#guide-briefs-07-teaching) · `/teaching/[slug]` · `src/pages/teaching/[slug].astro`

Give students one stable URL for a course and a shareable anchor for every lesson. A student should be able to study the worked example even when a video is unavailable.

## Draft course template

Save under `src/content/teaching/python-for-data-science.md`. Keep the sample as a draft. Add only reviewed, public materials.

```markdown
---
slug: python-for-data-science
title: Python for Data Science
summary: "Learn to debug numerical Python programs and test a Grid World update."
term: null
institution: null
role: null
topics: [Python, Testing, Dynamic programming]
draft: true
lessons:
  - id: bellman-update
    title: "What changes when a step ends the episode?"
    language: English
    youtube_id: null
    transcript: null
    article_slug: one-bellman-update
    resources: []
---

A program can produce a plausible value while using the wrong stopping
rule. In this lesson you will trace one move, test two possible endings
and explain the difference in a sentence.

Before you begin, review Python functions, conditionals and assertions.
```

## Page behavior

- Generate one static path per published course with `getStaticPaths()`. Render the title, summary, prerequisites and Markdown body. Keep lessons in author order. Use unique, stable IDs such as `/teaching/python-for-data-science#bellman-update`.
- Show each lesson’s title and spoken language. Use separate lesson IDs for Nepali and English versions. A lesson can have a video, reading, transcript or resources in any combination.
- Store a YouTube video ID as a string or null. Validate a supplied ID against `^[A-Za-z0-9_-]{11}$` before inserting it into a URL. Keep the content area free of third-party requests until the visitor selects **Load video**. Then create a responsive 16:9 iframe pointing to `https://www.youtube-nocookie.com/embed/{id}` with a descriptive title, fullscreen support and no autoplay. Move focus to the player.
- Include a normal **Watch on YouTube** link using `https://www.youtube.com/watch?v={id}` even if JavaScript is unavailable. With no ID, omit both player and link. Do not display a fictional video, playlist or subscriber count.
- Treat `transcript` as an optional public URL. Each resource has `label`, `type` and `url`. Accept reviewed HTTPS or site-local paths, resolve the deployment base and reject unsafe schemes. Identify file types in link text. Link a published [article](#guide-briefs-09-article) by its optional `article_slug`.
- Hide links to drafts. Flag missing reference targets during validation. When the only associated content is private, omit that lesson from the public view and its counts.

## Acceptance checks

Test a text-only lesson, a video lesson, blocked embeds, invalid IDs and duplicate lesson anchors. Verify a keyboard visitor can reach the external link. In a network trace, no YouTube request should occur before interaction. Check the player fits at 360 px.

<a id="guide-briefs-awards"></a>

# Awards and honors

[Portfolio index](#guide-briefs-readme) · [Home](#guide-briefs-01-home) · [CV](#guide-briefs-10-cv) · [Research grants](#guide-briefs-06-grants)

**Placement** — Give honors a short section immediately below Selected Publications on the homepage. Link to the complete list at `/cv#awards`. A paper-specific distinction also belongs beside the paper it recognizes. Keep the main navigation focused on research, publications, Teaching, Blog and CV.

## Display

- **Home** — Show up to two verified, prominently selected honors. Each line contains the year, exact name and issuing organization. Link “All awards” to the CV section.
- **CV** — List every public award by year, newest first. Add the recipient or team, exact event and evidence link when available.
- **Paper** — Display the award title beside the venue only when the award record explicitly names that work. An award for a conference paper stays with that paper even if a journal extension exists.
- **Research** — Display support for a project in [Research Grants](#guide-briefs-06-grants). A grant is a funding record. An honor is recognition. Link related records without counting the same amount twice.

## Example for review

Use `src/data/awards.yaml`. This draft leaves the year, issuing body and associated paper unconfirmed.

```yaml
- id: "ecg-conference-award"
  title: "Best Paper Award"
  year: null
  organization: null
  event: null
  recipients: []
  paper_id: null
  evidence_url: null
  show_on_home: true
  draft: true
```

## Implementation

Use a typed YAML collection and one Astro award row component for the CV and home. Require a unique ID, title, year and organization before release. Resolve any paper reference against the reviewed publication IDs. Sort eligible homepage entries by year, then title. Hide an empty section and its jump link.

**Check** — Updating the issuer changes all relevant pages. A paper can be selected without having won an award. A paper can receive an award without being selected. Newly imported grants never create honors automatically.

<a id="guide-briefs-design"></a>

# Monochrome design and references

[Portfolio index](#guide-briefs-readme) · [Home](#guide-briefs-01-home) · [Theme switch](#guide-briefs-theme)

Use black, white and neutral grays throughout. Let the reader spot a selected paper by its weight, left rule and label. The same hierarchy should survive a black-and-white printout.

## What to borrow from the references

| Reference | Pattern worth keeping | Adaptation for Ukesh |
| --- | --- | --- |
| [Mridul Sharma · Research](https://mridul3301.github.io/research) | A research philosophy in a narrow reading column, a compact header and a theme control | Open Research with one question and two short paragraphs. Follow with projects and their funding. |
| [Lancelot Da Costa](https://www.lancelotdacosta.com/) | A personal introduction, portrait, research direction, direct contact and CV links | Put a first-person introduction beside a small monochrome portrait. Keep contact links together. |
| [Lavsen Dahal · Work](https://lavsendahal.github.io/#work) | Research interests followed by selected papers and a link to the complete publication archive | Show up to three handpicked papers. Each has one sentence on the contribution and short resource links. |

Use original writing, photographs and research figures. The references inform the reading order and navigation.

## Page composition

- **Header** — Use Ukesh Thapa as the home link. Follow it with Research, Publications, Teaching, Blog, CV and a light/dark control. Underline the active page. The theme control stays visible when the navigation collapses.
- **Home** — Use a 960 px maximum width. Set the portrait to about 148 px wide on desktop. Let the introduction occupy the remaining space. Place Selected Publications, Awards and a compact Research Grants summary below.
- **Long-form pages** — Use a single column around 68 characters wide. Set generous margins above headings and 1.6 line height in prose.
- **Archives** — Give each year a 96 px left column. Align the papers to its right. On a narrow screen, move the year heading above its group. Use fine gray rules and wrap long titles.
- **Footer** — Include email, ORCID, CV and direct links to Awards and Research Grants when records exist.

## Typography and spacing

| Use | Font stack | Size |
| --- | --- | --- |
| Name and page heading | Newsreader, Georgia, serif | 36–48 px |
| Section heading | Newsreader, Georgia, serif | 25–30 px |
| Paper title | Inter, system-ui, sans-serif, semibold | 18–20 px |
| Navigation and article text | Inter, system-ui, sans-serif | 16–18 px |
| Years and metadata | ui-monospace, monospace | 14 px |

Allow 20 px side padding on phones and 32 px on larger screens. Keep 20–28 px between paper entries and 48–64 px between major sections. Use whitespace instead of panels, shadows or rounded cards.

## Monochrome in practice

| Element | Light | Dark |
| --- | --- | --- |
| Page | `#FAFAFA` | `#111111` |
| Body, links and focus | `#171717` | `#F5F5F5` |
| Supporting text | `#595959` | `#B5B5B5` |
| Decorative rules | `#DADADA` | `#363636` |
| Control outlines | `#707070` | `#999999` |

Underline text links and use the same monochrome treatment for visited links. Keep the Selected marker separate from an earned award. Use line patterns, direct labels and hatching in scientific figures. If color is essential to interpret a source figure, create a labeled grayscale alternative and link the original paper.

## Review

Check both themes at 360 px and 1440 px, at 200% zoom, with keyboard navigation, in print and with reduced motion. The portrait is optional. Removing it must not leave an empty column. Only show navigation links for populated sections.

<a id="guide-briefs-readme"></a>

# Ukesh Thapa · Monochrome research portfolio

[Start building](#guide-start-here) · [Lead plan](#guide-build) · [Shared contracts](#guide-contracts) · [Draft introductions](#guide-introductions)

A visitor should be able to find a paper, understand Ukesh’s contribution and open his CV in a few clicks. The eleven templates include a separate detail page for each publication, project, course and article.

## Navigation and emphasis

Use **Ukesh Thapa** as the home link. The header contains **Research · Publications · Teaching · Blog · CV** and the [light and dark switch](#guide-briefs-theme). The page follows the device preference until a visitor chooses a theme. Use only neutral grays, black and white.

- **Selected Publications** come directly after the introduction. Choose up to three for the homepage. The full archive stays sorted by year and marks those papers in place.
- **[Awards](#guide-briefs-awards)** come immediately after the selected papers. Keep the complete honors list at `/cv#awards` and link a paper-specific award to the winning work.
- **Research Grants** belong with the projects they supported at `/research#grants`. Link to `/grants` for the complete funding history. Feature one active grant on the homepage when available.

## Start here

1. Read the [technology guide](#guide-briefs-technology) for the stack and project structure.
2. Review the three references in the [design guide](#guide-briefs-design) and apply its recommendations to the shared header, typography and layouts.
3. Build the pages below with local sample records. Replace draft text with approved content before release.
4. Connect the [publication and grant updates](#guide-briefs-updates) after the pages render correctly with local data.

## Page map

| Page brief | Public path | Main task |
| --- | --- | --- |
| [Home](#guide-briefs-01-home) | `/` | Introduce Ukesh and highlight selected work |
| [Publications](#guide-briefs-02-publications) | `/publications` | Find a paper by year, title or venue |
| [Paper](#guide-briefs-03-paper) | `/publications/[slug]` | Read a summary and access the paper or code |
| [Research](#guide-briefs-04-research) | `/research` | Explore projects and research questions |
| [Project](#guide-briefs-05-project) | `/research/[slug]` | See methods, evidence and limitations |
| [Grants](#guide-briefs-06-grants) | `/grants` | Review funding, dates and roles |
| [Teaching](#guide-briefs-07-teaching) | `/teaching` | Find a course or learning resource |
| [Course](#guide-briefs-11-course) | `/teaching/[slug]` | Watch a lesson and find resources |
| [Blog](#guide-briefs-08-blog) | `/blog` | Browse technical writing |
| [Article](#guide-briefs-09-article) | `/blog/[slug]` | Follow an explanation or worked example |
| [CV](#guide-briefs-10-cv) | `/cv` | Read, print or download a CV |

A slug is the stable, readable part of a URL. For example, one project can use `/research/vertebrae-segmentation`. The four detail briefs each describe a reusable template. New entries use those templates automatically.

## First release

- Prepare one reviewed project and one paper for eventual release with working detail links. Confirm public grant details and award records before including them.
- Add the approved CV and public contact links. Hide unavailable downloads and empty sections.
- Preview a narrow phone screen and a desktop. Test both themes and navigation with a keyboard, then open a detail URL directly in a new tab.
- Run the update process twice with unchanged input. Confirm there are no duplicate entries, then simulate an unavailable data source and check that the last working site remains available.

All sample copy and data in this pack are drafts or examples. Keep unreviewed examples out of the public build.

<a id="guide-briefs-technology"></a>

# Technology choices

[Portfolio index](#guide-briefs-readme) · [Design](#guide-briefs-design) · [Data updates](#guide-briefs-updates)

**Build the portfolio with Astro, TypeScript and Tailwind CSS.** Use Python for importing research records. Once enabled, GitHub Actions runs the build and GitHub Pages serves the generated site. The initial version needs no database or always-running server.

## What each tool does

| Tool | Job | Where it runs |
| --- | --- | --- |
| Astro | Generate HTML for all eleven routes and reuse page layouts | Build |
| TypeScript | Define data types and implement sorting, filtering and route generation | Build and small browser scripts |
| Tailwind CSS with CSS variables | Apply typography, monochrome themes and responsive layouts | Build and browser |
| Markdown with YAML front matter | Store project write-ups, lecture descriptions and blog articles | Repository |
| remark-math, rehype-katex and KaTeX CSS | Render equations in blog articles | Build and browser |
| Astro content collections with Zod schemas | Check required fields, dates and relationships | Build |
| Python with uv, HTTPX and PyYAML | Read ORCID, enrich papers by DOI and merge reviewed YAML records | Locally or on a GitHub runner |
| JSON | Pass validated publication and grant records to Astro | Build |
| GitHub Actions | Check changes, run weekly updates and deploy successful builds | GitHub |
| GitHub Pages | Host static pages, figures and the approved CV PDF | Public web |

## Shared features

- [Dark and light mode](#guide-briefs-theme) uses CSS custom properties, a native button, a small script and local storage. The switch stays in the header on every route.
- [Publication highlights](#guide-briefs-02-publications) use a reviewed list of IDs. Astro generates yearly groups and TypeScript handles the archive controls.
- [Awards](#guide-briefs-awards) use reviewed YAML. [Grants](#guide-briefs-06-grants) combine funding records and local edits. Both use the same data wherever they appear.
- The [design guide](#guide-briefs-design) maps each supplied reference to a specific page decision.

## Add only when a page needs it

| Technology | Reason to add it |
| --- | --- |
| MDX | Embed an interactive component in a technical article |
| React | Manage a complex interactive demo such as a Grid World policy editor |
| Three.js | Render a 3D mesh in a project demonstration |
| OpenAlex | Show citation counts with source and retrieval date after verifying author matches |
| Native view transitions | Add subtle page transitions in supporting browsers while keeping normal links |

Start with ordinary HTML links and a small TypeScript filter. A paper list does not need React. Load a large demo only when a visitor requests it.

## Suggested project structure

| Location | Contents |
| --- | --- |
| `src/pages/` | The eleven Astro route templates in the route briefs |
| `src/layouts/` | Shared site and article layouts |
| `src/components/` | Header, footer, theme switch, paper row, award row, grant row and year heading |
| `src/styles/global.css` | Shared colors, fonts, focus styles and print rules |
| `src/content.config.ts` | Collection loaders and validation schemas |
| `src/content/` | Research, teaching and blog articles in Markdown |
| `src/data/` | Reviewed profile, CV, highlights and manual record files |
| `src/data/generated/` | Validated public JSON from the Python import |
| `scripts/sync.py` | Proposed import and reconciliation script |
| `tests/` | Import fixtures, data checks and route tests |
| `public/` | Approved CV, static figures and downloadable resources |
| `.github/workflows/` | Checks only until release approval. Store inactive workflow templates under `ops/templates/` |

## Implementation order

1. Scaffold a static Astro project with TypeScript. Install Tailwind through the Vite plugin and import the global stylesheet in the base layout.
2. Create shared layouts and typed local data. Use `getStaticPaths()` in the four dynamic route files to generate one page per published slug.
3. Build the archive and detail pages from the same records. Verify long titles and empty fields before connecting external sources.
4. Add the Python importer. Generate the JavaScript lockfile and `uv.lock` so local and automated builds resolve the same dependencies.
5. Configure the production site URL. For a project hosted under a repository subpath, set Astro’s `base` and use base-aware URLs for links, assets and the PDF.
6. Build, preview and test direct links. Prepare the Pages workflow for `dist/` locally. Activate it only after separate authorization.

## Official guides

[Astro routing](https://docs.astro.build/en/guides/routing/) · [Content collections](https://docs.astro.build/en/guides/content-collections/) · [Tailwind for Astro](https://tailwindcss.com/docs/installation/framework-guides/astro) · [View transitions](https://docs.astro.build/en/guides/view-transitions/) · [GitHub Pages deployment](https://docs.astro.build/en/guides/deploy/github/)

<a id="guide-briefs-theme"></a>

# Light and dark switch

[Design guide](#guide-briefs-design) · [Technology](#guide-briefs-technology) · [Portfolio index](#guide-briefs-readme)

Use a single native toggle button in the shared header. With the switch off, the site is light. With it on, the site is dark. The first visit follows the device. After a visitor chooses, keep that choice across pages and visits when storage is available.

## 1. Resolve the theme before paint

Place this in the shared Astro layout’s head before the main stylesheet. Use regular multi-page navigation. This example also works when storage is blocked, though the preference then lasts only on the current page.

```astro
<script is:inline>
  (() => {
    let saved
    try { saved = localStorage.getItem('portfolio-theme') } catch {}
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.dataset.theme = saved
    }
  })()
</script>
```

## 2. Use neutral CSS variables

In the global stylesheet, keep every RGB channel equal. Use the same link styling in both modes.

```css
:root {
  color-scheme: light;
  --page: #FAFAFA;
  --ink: #171717;
  --muted: #595959;
  --rule: #DADADA;
  --control: #707070;
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --page: #111111;
  --ink: #F5F5F5;
  --muted: #B5B5B5;
  --rule: #363636;
  --control: #999999;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    color-scheme: dark;
    --page: #111111;
    --ink: #F5F5F5;
    --muted: #B5B5B5;
    --rule: #363636;
    --control: #999999;
  }
}
body { background: var(--page); color: var(--ink); }
a, a:visited { color: var(--ink); text-decoration: underline; }
a:hover { text-decoration-thickness: 2px; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
[data-selected="true"] { border-inline-start: 2px solid var(--ink); padding-inline-start: 1rem; }
#theme-toggle {
  min-height: 44px;
  min-width: 44px;
  background: var(--page);
  color: var(--ink);
  border: 1px solid var(--control);
  padding-inline: .75rem;
}
#theme-toggle[aria-pressed="true"] { background: var(--ink); color: var(--page); }
@media print {
  #theme-toggle { display: none; }
  body, a, a:visited { color: black; background: white; }
}
```

## 3. Connect the shared header

Keep the label stable. The pressed state indicates whether dark mode is active. Use the native button for Enter and Space support. With JavaScript disabled, hide the switch and follow the device through CSS.

```astro
<button type="button" id="theme-toggle" aria-pressed="false" hidden>Dark mode</button>
<script>
  const root = document.documentElement
  const button = document.querySelector<HTMLButtonElement>('#theme-toggle')
  const device = window.matchMedia('(prefers-color-scheme: dark)')
  function isDark() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : device.matches
  }
  function refresh() {
    button?.setAttribute('aria-pressed', String(isDark()))
  }
  if (button) {
    refresh()
    button.hidden = false
    button.addEventListener('click', () => {
      const theme = isDark() ? 'light' : 'dark'
      root.dataset.theme = theme
      try { localStorage.setItem('portfolio-theme', theme) } catch {}
      refresh()
    })
    device.addEventListener('change', refresh)
  }
</script>
```

## Acceptance checks

1. With a dark device preference and no saved choice, open a paper directly. The initial background should be dark.
2. Press Space on the switch. The background becomes light, the button reports false and focus stays in place.
3. Open Research and reload. The chosen mode should persist when storage works.
4. Block storage and confirm that the toggle still works on the current page. Check the device fallback without JavaScript.
5. Check the monochrome selection rule, underlined paper links and visible keyboard focus in both modes.

<a id="guide-briefs-updates"></a>

# Publication and grant updates

[Portfolio index](#guide-briefs-readme) · [Publications](#guide-briefs-02-publications) · [Grants](#guide-briefs-06-grants)

The goal is to add records once and reuse them everywhere. A new publication year appears as soon as the first dated record for that year reaches the site. Grants remain under their award year when their status changes.

## Sources and ownership

| Record | Starting point | What Ukesh controls |
| --- | --- | --- |
| Papers | Public ORCID works, supplemented by Crossref for matching DOIs | Summaries, corrections, display order, code links and featured status |
| Grants | Public ORCID funding plus reviewed local grants | Role, description, disclosure of amount and status corrections |
| [Awards](#guide-briefs-awards) | Manually reviewed honors | Issuer, year, recognized work and homepage visibility |
| Research and blog articles | Markdown files in the repository | Content, figures, draft status and links to related papers |
| CV | Reviewed CV data and a separately approved PDF | Public employment, education and contact details |

The [ORCID iD linked by the ECG paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC12609841/) is [0009-0001-4008-534X](https://orcid.org/0009-0001-4008-534X). Check the visible works and funding against an approved CV before the first import. Public records may be incomplete. Crossref can add eligible works to ORCID when the publisher supplies the iD and the author grants permission.

## Weekly process after activation

Prepare inactive templates as specified in the [sync assignment](#guide-roles-05-sync). Keep the schedule and deployment disabled during the local build. The snapshot must persist across runners, so document the private storage location and how to restore it before enabling scheduled updates.

1. Run on Sunday at 08:00 Kathmandu time, on a manual request and when approved data changes. Use the default UTC schedule shown below.
2. Read public ORCID `/works` and `/fundings` groups. Fetch individual records by put code when summaries omit useful fields. Request public read access and keep API credentials in GitHub Actions secrets.
3. Remove DOI URL prefixes and whitespace and lowercase the DOI for matching. Fetch Crossref metadata where available. A missing DOI must not exclude a paper.
4. Merge papers by DOI or persistent source identifier. Flag uncertain title and author matches for review. Keep distinct preprints and journal articles linked when they have different identifiers.
5. Match grants by funder and award number, then by stable source identifier. Let a reviewed manual record reference the same source ID to prevent duplicates.
6. Apply reviewed corrections last. Preserve stable slugs and curated text when metadata changes. Only export fields approved for public display. Never commit confidential award details to a public repository.
7. Produce `publications.json` and `grants.json`. Validate dates, unique identifiers, slugs and related links. Compare against the last accepted records. Hold unexpected removals for review.
8. Build the entire site with Astro. Check internal URLs, then deploy only after all checks pass. Keep the accepted data snapshot for the next run.

### GitHub Actions trigger fragment

This snippet specifies triggers only. The implementation still needs jobs for importing, testing, building and deploying.

```yaml
on:
  schedule:
    - cron: "15 2 * * 0"
  workflow_dispatch:
  push:
    branches: [main]
```

Scheduled jobs can run late. GitHub can disable schedules in a public repository after 60 days of inactivity. Keep the manual trigger available and check the latest successful run periodically.

## Manual edits

- **Add a missed paper** by recording a DOI or a stable local ID in `src/data/publications.yaml`. Reuse the same ID when an imported match becomes available.
- **Add a local grant** using the [grant example](#guide-briefs-06-grants) in `src/data/grants.yaml`. The end date can be unknown. Enter the award year separately from its start date.
- **Feature a paper** by adding its stable ID to the ordered `publication_ids` array in `src/data/highlights.yaml`. See the [example](#guide-briefs-02-publications). Removing it from that list leaves the archive entry intact.
- **Correct a mistake** in a reviewed source file. Generated JSON is replaced on each successful import.
- **Review an update** by comparing changed titles, dates, identifiers and public fields with the source. Check the homepage and affected detail pages in preview.

## Selection and review policy

Leave the curated publication ID list and the awards file untouched during imports. Accept new public papers with an unambiguous ORCID match and a validated title and identifier. Hold incomplete or ambiguous entries for review. Keep new funding records in a private review step until their publishable fields are confirmed. Draft flags control website visibility only. Never store confidential data in the public repository.

The archive groups papers by publication year and grants by award year. The [Awards](#guide-briefs-awards) section uses the year of recognition. A 2025 paper recognized in 2026 remains in the 2025 publication group.

## Failure and acceptance tests

| Situation | Required result |
| --- | --- |
| Same DOI arrives as a URL and plain text | One paper and one stable detail URL |
| First publication of a new year arrives | New year heading appears automatically |
| A paper has no year | It appears under “Year unavailable” |
| Funding source is unavailable | Keep the previous public site and report the failed import |
| Crossref has no record for a DOI | Keep the ORCID record and reviewed fields |
| A grant ends on Sunday | It remains active through Sunday in Kathmandu and changes on the next build after that date |
| API returns an unexpected empty list | Stop before deployment and request review |
| A grant amount has no publication approval | No amount appears in public HTML, JSON or repository files |

## References

[Reading ORCID data](https://info.orcid.org/documentation/api-tutorials/api-tutorial-read-data-on-a-record/) · [Crossref auto-update](https://www.crossref.org/community/orcid) · [Crossref REST API](https://www.crossref.org/documentation/retrieve-metadata/rest-api/) · [GitHub scheduled workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)

<a id="guide-roles-01-ui"></a>

# portfolio_ui · Visual design and navigation

You are the frontend engineer responsible for how the site reads, moves and responds to a visitor. Someone arriving on a paper from a direct link should recognize Ukesh’s site and find the rest of his work as easily as someone arriving on the homepage.

Read [the contracts](#guide-contracts), [design references](#guide-briefs-design), [theme example](#guide-briefs-theme) and [homepage brief](#guide-briefs-01-home).

## Ownership

Write only `src/layouts/`, `src/components/ui/`, `src/styles/` and `tests/ui/`. The lead assembles the homepage. Request any dependency, font file or global configuration change from the lead.

## Assignment

1. Build the two layouts with shared metadata, canonical URLs when configured, skip link, navigation, main landmark, footer and a single theme button. Read profile fields from the lead’s helper. Keep long-form text near 68 characters per line.
2. Use Ukesh’s name to return home. Place Research, Publications, Teaching, Blog and CV in that order. Derive active navigation from the base-aware route. Use an accessible disclosure on narrow screens and restore focus on close. Expose core links if scripts fail.
3. Implement the grayscale palette and theme initialization before first paint. Scope visitor preferences to this site. Keep the button usable with keyboard, blocked storage, device changes and reduced motion.
4. Style scientific tables, captions, code, KaTeX, inline links, focus rings and print output. Use neutral tones in syntax highlighting. Preserve meaning in diagrams through labels and patterns.
5. Provide examples of the layouts’ imports and slots to other agents. Avoid placing page content or an H1 inside the shared chrome.

## Prove the result

Test keyboard navigation and the switch at phone and desktop widths, including nested routes, subpaths, reload and no JavaScript. Report any fonts falling back, along with changed paths and commands. Hand layout names and CSS variables to the lead.

<a id="guide-roles-02-publications"></a>

# portfolio_papers · Papers and discovery

You are responsible for the path from a research interest to a specific publication. A supervisor may have only a fragment of a title or the year. A collaborator needs the exact citation and any available code. Keep both paths short.

Read [contracts](#guide-contracts), [archive](#guide-briefs-02-publications), [paper details](#guide-briefs-03-paper), [awards](#guide-briefs-awards) and [updates](#guide-briefs-updates).

## Ownership

Write only `src/pages/publications/`, `src/components/papers/`, `src/features/papers/` and `tests/papers/`. Consume the shared dataset and layouts. The importer belongs to the sync role.

## Assignment

1. Render the archive from the complete visible dataset. Create year groups, jump links and filter choices from records. Show undated entries last regardless of direction.
2. Implement text search, year, Selected and sort controls with a shareable URL and reset. Restore state on back navigation. Keep plain year navigation and full content available without scripts. Do not expose unpublished data in a browser search index.
3. Export PaperRow with the agreed props. Preserve author order, identify Ukesh by ORCID or a reviewed match and expose only valid resources. Use a text label and monochrome rule for Selected. A paper award requires an explicit paper ID.
4. Generate one detail URL per visible paper. Keep the DOI, byline, venue, date, copyable citation and verified contributions in a clear reading order. Provide a normal link to the publisher if copying fails.
5. Return a sample component call to the lead. The homepage may use editorial order while the archive retains chronological order.

## Prove the result

Test duplicate source records after reconciliation, diacritics, ties, unknown years, long bylines, awards on the correct conference version, empty searches and selection persistence after a new import. Report changed paths, commands and any records needing manual review.

<a id="guide-roles-03-research"></a>

# portfolio_research · Projects, funding, honors and CV

You connect research questions to the evidence behind them. Help a reader distinguish what Ukesh has published, what he is evaluating now and what he hopes to investigate next. Keep every factual claim traceable to a reviewed record.

Read [contracts](#guide-contracts), [introductions](#guide-introductions), [research](#guide-briefs-04-research), [project](#guide-briefs-05-project), [funding](#guide-briefs-06-grants), [awards](#guide-briefs-awards) and [CV](#guide-briefs-10-cv).

## Ownership

Write only `src/pages/research/`, `src/pages/grants/`, `src/pages/cv.astro`, `src/components/research/`, `src/content/research/` and `tests/research/`. Request edits to the shared data or CV PDF through the lead.

## Assignment

1. Write a short, question-led research introduction and separate ongoing, completed and exploratory work. Render project pages from visible Markdown. Use the vertebrae example as a draft. Explain limitations and proposed evaluation without inventing clinical results.
2. Add funding below current projects at `/research#grants`. Generate the longer `/grants` archive with stable anchors. Reuse GrantRow in the archive, summary and CV. Group once by award year. Call the shared status helper with the build date.
3. Export AwardRow. Place the complete honors list at `/cv#awards` and funding at `/cv#grants`. Pass only confirmed records to the homepage and paper views. Keep confidential amounts absent even from machine-readable markup.
4. Build the printable HTML CV. Keep an independent date for a reviewed PDF. When absent, offer printing and hide the download link. Preserve links to papers and courses at a deployment subpath.

## Prove the result

Check date boundaries in Kathmandu, unconfirmed dates, excluded amounts, duplicate funding, unavailable assets and long print entries. Report changed files and commands, with a short list of claims or missing inputs that need confirmation.

<a id="guide-roles-04-learning"></a>

# portfolio_learning · Teaching, videos and the Blog

You design the learning experience for students who arrive from a video and researchers who follow a technical explanation. Make it easy to move between a lesson, a reproducible example and an article without requiring an account.

Read [contracts](#guide-contracts), [Teaching](#guide-briefs-07-teaching), [course details](#guide-briefs-11-course), [Blog](#guide-briefs-08-blog), [article](#guide-briefs-09-article) and [draft copy](#guide-introductions).

## Ownership

Write only `src/pages/teaching/`, `src/pages/blog/`, `src/content/teaching/`, `src/content/blog/`, `src/components/learning/` and `tests/learning/`. Ask the lead for changes to collection definitions or Markdown plugins.

## Assignment

1. Generate the course archive and course details. Derive Teaching Videos from lessons that have a reviewed public ID. Connect anchors, optional transcripts, language labels, notebook links and prerequisites.
2. Provide an accessible load button. Create an iframe only after activation with no autoplay. Include a normal watch link. Validate IDs and URLs. With no ID, render available reading and exercises without a blank player.
3. Build a chronological Blog and standalone article routes. Use the shared visibility and local date rules for archives, links and detail paths. Keep the publication date stable after revisions.
4. Use the draft Bellman lesson and article as a connected demonstration. Preserve the distinction between a terminal and continuing state. Execute the small Python example locally. Keep examples unpublished until reviewed.
5. Use monochrome, readable code and equations. Keep wide blocks scrollable independently. Provide a short path back to the course from the article and the reverse link when available.

## Prove the result

Test a lesson in each language, no video, blocked embeds, duplicate anchors and midnight publication boundaries. Verify no request to a video provider before activation. Return changed paths, route examples, commands and any missing transcripts or real URLs.

<a id="guide-roles-05-sync"></a>

# portfolio_sync · Research data and automation

You own the repeatable data update. The site must remain usable when an external source is incomplete or unavailable. A weekly refresh should add new work while preserving Ukesh’s summaries, selected papers, ownership details and stable links.

Read [contracts](#guide-contracts), [update rules](#guide-briefs-updates), [grants](#guide-briefs-06-grants), [awards](#guide-briefs-awards) and [quality checks](#guide-quality).

## Ownership

Write only `scripts/`, `pyproject.toml`, `uv.lock`, `tests/fixtures/`, `tests/sync/` and `ops/templates/`. Local candidate output belongs in `.tmp/sync/`. Never write to the active workflow directory or overwrite the accepted data. Return the candidate to the lead.

## Assignment

1. Implement a Python CLI with uv, HTTPX, PyYAML and pytest. Support the exact offline command in QUALITY.md, an explicit live mode and an optional input snapshot. Fixture mode must reject network access. Never require credentials for local tests.
2. Retrieve public ORCID works and funding with timeouts and bounded retry for transient errors. Enrich identifiable papers through Crossref. Record source IDs and preserve slugs. Normalize DOI aliases. Keep distinct preprints and conference extensions separate. Send ambiguous matches to a private review report.
3. Merge manual corrections last and validate relationships. Skip unconfirmed funding additions. Filter fields before persistence. No API keys, raw private award details or personal data in logs. Emit candidate JSON arrays, metadata and a summary of changes. On unexpected removals, invalid input or outages, stop before replacement.
4. Write inactive workflow templates under `ops/templates/` with a Sunday 02:15 UTC schedule, manual retry, a single update at a time, least privilege, validation and a separate protected release step. Include no credentials. Never trigger the workflow. Document how to enable it later.
5. Specify how the last accepted sanitized snapshot persists across ephemeral runners. After authorization, retain approved snapshots in durable storage with version history. Update eligible unambiguous papers automatically each week. Keep uncertain matches, removals and newly discovered grants pending review without blocking unrelated safe additions. If the entire source fails validation, preserve the previous release. Separate fetching from publication. Include comparison, rollback and a warning when a review is pending.

## Prove the result

Run fixture imports twice with a frozen clock, compare bytes and test API failure, grant duplication, manual selection, missing DOI and year changes. Report results, storage choices and steps that require future authorization. Hand the lead a sample local diff and the names of required environment variables only.

<a id="guide-roles-06-qa"></a>

# portfolio_qa · Independent release review

You are the final reviewer. Approach the integrated site as a supervisor, a student and a maintainer. Trace what each visitor can actually open and compare the result with the acceptance criteria. Challenge unsupported academic claims and untested assumptions.

Read [quality checks](#guide-quality), [contracts](#guide-contracts), [all route briefs](#guide-briefs-readme) and [design](#guide-briefs-design).

## Ownership

Write only `tests/e2e/`, `tests/integration/` and `QA-REPORT.md`. Use temporary test output. Do not change application code, live data, dependency files or workflows. The lead coordinates fixes.

## Assignment

1. Verify the integrated diff and run the complete command list. Test a clean public build and isolated fixture build. Check the full set of eleven route templates in the populated build.
2. Use Playwright when available. Navigate with a keyboard in both themes and at phone and desktop widths. Confirm focus, overflow, valid fragments, direct reloads, local media fallbacks and clean browser logs. Check the root and repository-subpath configurations.
3. Trace a changed paper through the importer, archive, highlighted list, detail route and CV. Confirm the correct paper carries its honor. Test hidden grant amounts and draft isolation across HTML, JSON, sitemap, search and feeds if present.
4. Verify video embeds require a gesture and the lesson remains useful with scripts blocked. Inspect the print CV and the mathematical article in both themes.
5. Record each defect with steps, actual and expected behavior, severity and owner. Include commands and evidence. Report unexecuted checks and why. Retest fixes before closing the review.

## Handoff

Give the lead a concise release assessment and the remaining risks. Never mark an unexecuted test as passed. Keep screenshots and private reports out of public output. A successful local review does not authorize publication.
