# Image audit: what the new site shows against the old site

Run on 7 December 2026 against the live WordPress site and the Sanity dataset `production`.

## Headline

| | Count |
| --- | --- |
| Image records wired into the site | 520 |
| Traced to a kfoco.com URL, byte-identical to the live file | 512 |
| Traced but not byte-identical | 0 |
| Not from kfoco.com (stock placeholders) | 8 |
| Unreachable today | 0 |
| Attached to the wrong record | 0 |
| Bytes verified | 109.3 MB |
| PDF (company profile) byte-identical | 1 |

Method: every source URL was downloaded again today, hashed with SHA-1, and compared with the
`sha1hash` Sanity stores for the asset built from it. A match means the file on the site is the
exact file the old site served, not a re-encode, a re-compression or a thumbnail.

## Resolution

- 144 of the URLs the old site uses in its markup are downscaled copies (`-600x600`, `-scaled`).
  Each of those was resolved back to the larger file on the same server before upload.
- No image in the site now points at a `-WIDTHxHEIGHT` URL.
- 6 images are the site's own `-scaled` file because no larger copy exists on kfoco.com.

## Not from the old site (8)

These are the qualification certificate cards. The old site has no certificates section, so the
previous seed's Unsplash placeholders are still in place and their titles still read `TODO`.

**Status: hidden on purpose.** Omar chose to hide the certificates rather than delete them, so the
eight entries and their images stay in `scripts/seed/data.json` and in Sanity, and the section no
longer renders on the home page. The switch is `SHOW_QUALIFICATIONS` in `src/data/site-flags.ts`,
set to `false`; change it to `true` to bring the strip back. Nothing else has to change. When real
certificate scans arrive, replace the eight `image` URLs in the seed, re-run the seed, then flip the
flag.

| Record | Source |
| --- | --- |
| qualification:qualification-1 | https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=1000&q=80 |
| qualification:qualification-2 | https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=1000&q=80 |
| qualification:qualification-3 | https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1000&q=80 |
| qualification:qualification-4 | https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80 |
| qualification:qualification-5 | https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1000&q=80 |
| qualification:qualification-6 | https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1000&q=80 |
| qualification:qualification-7 | https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80 |
| qualification:qualification-8 | https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80 |

## Cover images taken from the post's featured image (9)

These records have no photo inside their body on the old site. Each uses the featured image the
old site itself sets for that post, which is what its own listing shows for them.

| Record | Featured image |
| --- | --- |
| project: jouf-university-hospital-partial-operation-design | 2026/11/kfo-jouf-card.png |
| project: odwani-hospital-renovation-repurposing-supervision-jeddah | 2026/11/kfo-akdital-card.png |
| project: dr-awad-albishri-hospital-renovation-supervision-makkah | 2026/11/kfo-akdital-card.png |
| project: dr-abdul-rahman-al-mishari-hospital-inpatient-wards-renovation | 2026/11/kfo-akdital-card.png |
| event: future-health-projects-forum | 2023/10/WhatsApp-Image-2023-10-01-at-08.26.30.jpeg |
| event: exhibition-of-college-of-engineering-dau | 2023/09/c499b-IMG_1503.jpg |
| event: principles-of-hospital-design | 2023/09/a8e20-.png |
| event: form-of-design-planning-and-furnishing-hos-and-facility | 2023/09/a2554-2019-03-05_14-56-22-1.jpg |
| event: symposium-on-modern-trends-in-hospital-construction | 2023/09/a2554-2019-03-05_14-56-22.jpg |

Three of those projects (odwani, dr-awad-albishri, dr-abdul-rahman) share one featured image,
`kfo-akdital-card.png`, because that is what the old site has set on all three posts.

## Wiring

- Every project's images are a subset of the images on that project's own page.
- Every client logo is on the our-clients page.
- Every category image is one of the eight tiles on the home page, in the same order.
- Event images are a subset of that post's images, plus the featured image noted above.
- 5 photos are used by two projects, `int-riyadh` and `riyadh-hospital`, because the old site
  shows those same photos on both pages. Not a mis-wiring, but worth knowing.

## Leftovers in the dataset (47)

The dataset holds 47 image assets that no record in the current content points at. They are
from the previous seed: Unsplash placeholders for the old hero and page headers, and photos for
the three projects that were never on the old site. They cost nothing but they are not part of
the migration.

| File | Bytes |
| --- | --- |
| kfo-wm-kfo-int-sanaya-dental-03.jpg | 77627 |
| photo-1497366216548-37526070297c.jpg | 186636 |
| photo-1589330694653-ded6df03f754.jpg | 36295 |
| WhatsApp-Image-2023-10-01-at-08.26.30.jpeg | 262811 |
| photo-1586773860418-d37222d8fce3.jpg | 338740 |
| photo-1562774053-701939374585.jpg | 249412 |
| photo-1504307651254-35680f356dfd.jpg | 638072 |
| photo-1497366754035-f200968a6e72.jpg | 368826 |
| photo-1568667256549-094345857637.jpg | 355752 |
| photo-1487958449943-2429e8be8625.jpg | 320633 |
| photo-1606857521015-7f9fcf423740.jpg | 124124 |
| admin-ajax-8.jpeg | 4525 |
| photo-1449157291145-7efd050a4d0e.jpg | 481215 |
| photo-1454165804606-c3d57bc86b40.jpg | 102238 |
| photo-1497366754035-f200968a6e72.jpg | 145167 |
| photo-1497366811353-6870744d04b2.jpg | 363501 |
| kfo-wm-int-sajaya-04.jpg | 136372 |
| photo-1524661135-423995f22d0b.jpg | 417622 |
| photo-1581091226825-a6a2a5aee158.jpg | 203958 |
| kfo-wm-kfo-int-sajaya-04.jpg | 44273 |
| photo-1618221195710-dd6b41faaea6.jpg | 170549 |
| kfo-wm-kfo-int-sanaya-dental-04.jpg | 97875 |
| kfo-wm-kfo-int-sanaya-dental-02.jpg | 87450 |
| kfo-jouf-card.png | 73927 |
| photo-1631815588090-d4bfec5b1ccb.jpg | 516941 |
| photo-1586773860418-d37222d8fce3.jpg | 275973 |
| photo-1503387762-592deb58ef4e.jpg | 218793 |
| photo-1600585154340-be6161a56a0c.jpg | 240509 |
| kfo-wm-kfo-int-blood-bank-04.jpg | 79938 |
| kfo-wm-int-bloodbank-04.jpg | 163051 |
| kfo-wm-kfo-int-blood-bank-03.jpg | 87001 |
| a8e20-.png | 268950 |
| photo-1631217868264-e5b90bb7e133.jpg | 222485 |
| photo-1566073771259-6a8506099945.jpg | 237548 |
| kfo-wm-kfo-int-sajaya-02.jpg | 56610 |
| photo-1587351021759-3e566b6af7cc.jpg | 352413 |
| kfo-wm-kfo-int-sajaya-03.jpg | 51706 |
| photo-1436491865332-7a61a109cc05.jpg | 90450 |
| photo-1497215728101-856f4ea42174.jpg | 378110 |
| c499b-IMG_1503.jpg | 118049 |
| kfo-wm-kfo-int-blood-bank-02.jpg | 103537 |
| photo-1486406146926-c627a92ad1ab.jpg | 519837 |
| photo-1434030216411-0b793f4b4173.jpg | 78804 |
| kfo-wm-int-sanaya-04.jpg | 119714 |
| kfo-wm-Untitled-8ss.png | 1002855 |
| photo-1519494026892-80bbd2d6fd0d.jpg | 262301 |
| a2554-2019-03-05_14-56-22.jpg | 21726 |
