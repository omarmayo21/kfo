# Content migration from kfoco.com

Source: the live WordPress site `https://kfoco.com` (English at the root, Arabic under `/ar`),
read on 7 December 2026 through its open WP REST API plus the rendered pages.

## What was pulled

| Source on kfoco.com | Count | Where it lands |
| --- | --- | --- |
| Portfolio projects (EN + AR) | 62 + 62 | `projects[]` |
| Pages (EN / AR) | 24 / 20 | copy in `messages/*.json`, `categories[]`, `site`, `assets` |
| Posts / events (EN + AR) | 7 + 7 | `events[]` |
| Client logos | 39 | `clients[]` |
| Team members | 12 | `team[]` |
| Services (home + services page) | 4 + 8 | `services[]`, `serviceList[]` |
| Knowledge Center videos | 13 | `knowledgeVideos[]` |
| Company profile PDFs | 2 | `assets.companyProfilePdf`, `articles[]` (type `download`) |
| Images (originals) | 521 unique | uploaded as Sanity image assets |

Every image is wired to the record it belongs to; `scripts/seed/media-manifest.json` lists each
source URL and the record that uses it. Thumbnails such as `photo-600x600.jpeg` and `-scaled`
variants were resolved back to the full-size original before upload (144 URLs were upgraded).

## Fields taken from the site as-is

Project pages carry a label/value block: Client, Projects Capacity, Land Area, Total Built Area,
Scope Of Work, Location. Those pairs become `client`, `status`, `area`, `services`, `location` and
the `body` lines in both languages. Where a project page has no row for a field, the field is empty
rather than filled from another source.

## Not on the old site (left as TODO placeholders, flagged in the UI)

- Vision and mission statements, and the second half of the company story.
- The history timeline beyond the founding year (2004, from the site's own meta description).
- Certificate titles for the eight qualification cards.
- Office working hours, and a map embed.
- Client names: the old site shows logos only, with no names in the markup.

## Corrections made during the port

- Three projects that existed only in the seed (`int-blood-bank`, `int-sajaya`,
  `int-sanaya-dental`) are not on the old site and were removed from the seed and the dataset.
- Four placeholder articles with `TODO` summaries were replaced by the two real PDF downloads.
- Project titles, clients and areas were re-read from the site: the previous seed had shifted
  label/value pairs on some projects (for example `client` holding the next label's text).
- `dallah-new-offices` is titled and sized as the site has it (500 m², not 400).
- Category assignment follows the category printed on each project's own page on the old site. Four
  projects (residential-building, -2, -3 and supervision-office-for-riyadh-distribution-center) carry an
  "Educational" chip there even though the sector pages list them under Residential/Industrial; the
  project page wins, so they stay under Education.
- Years of experience is 22 everywhere (stats, hero badge, footer, meta and copy), matching the
  site's own body text and numbers section and the 2004 founding year in its meta description. The
  29+ on the site's hero badge and footer contradicted that and was dropped.

## Re-running

```bash
SANITY_API_WRITE_TOKEN=... npm run migrate:content
```

The script uploads any image not already in `/tmp/kfo-asset-cache.json` and overwrites documents
with the same `_id`. Documents that no longer exist in the seed are not deleted by the script;
remove them by hand if a record is dropped again.
