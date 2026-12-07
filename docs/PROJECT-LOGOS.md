# Client logo on each project card

Each project card should carry the logo of the institution the project belongs to. This is the
mapping worked out by reading each project, with the evidence for every row. It is not wired into
the site yet; the plan is at the bottom.

## How the mapping was made

- The institution for each project comes from the project's own page: its title, and the `Client:`
  line in its label block where the old site prints one.
- The logo comes from the 39 client logos already migrated, identified by reading the logo images
  (they carry the institution's name in Latin or Arabic script) and, where the logo is text, by OCR.
- Where a project's institution has no logo among the 39, the card gets no logo. Nothing is
  substituted and nothing is guessed.

## Institution to logo

Client documents are `client-1` … `client-39` in the order the old site's clients page shows them.

| Institution | Logo document | Logo file |
| --- | --- | --- |
| Dallah Healthcare | client-2 | d3-8e4ez-f4302b07017c-1.jpg |
| Dr. Soliman Fakeeh Hospital | client-7 | d3-8e4e-f4302b07017c-1-1.jpg |
| Akdital Healthcare Group | client-39 | logo-akdital.png |
| Ministry of Health | client-6 | 1-1.jpg |
| King Khaled Eye Specialist Hospital | client-11 | d3-8e4e-f4302bs07017c-1.jpg |
| Kingdom Hospital | client-8 | d3-8e4e-f4302b0s7017c-1.jpg |
| Majesty Hospital | client-18 | 212.jpg |
| Dr. Mohammed Alfagih Hospital | client-1 | d3-8e4e-f4302sb07017c-1.jpg |
| Almana | client-3 | logo-almana.png |
| Abdulrahman bin Abdulaziz Al Rajhi Endowments | client-36 | logo-alrajhi-endowments.png |
| Al Maarefa University | client-5 | 111.jpg |
| Al Hammadi | client-4 | d3-8e4e-f4302db07017c-1.jpg |
| Jouf University | client-37 | logo-jouf-university.png |
| Thuriah Medical Center | client-26 | 1.jpg |
| Masharef | client-28 | d3-8e4e-f4302b07017c-1-2.jpg |
| Riyadh Tower Medical Care | client-9 | d3-8e4ess-f4302b07017c-1.jpg |
| MEENA Clinics | client-33 | Updated-Profillle.jpg |
| National Blood and Cancer Center | client-25 | 22221.jpg |
| Health Endowments | client-32 | ss.jpg |

## Projects and their logo

43 of the 62 projects have an institution with a logo.

**Dallah Healthcare** (15): int-dallah-hq, int-dallah-namar, int-dallah-nakheel,
dallah-derab-hospital-administration-building, dallah-healthcare-projects,
dallah-al-nakheel-construction-supervision-projects, dallah-al-nakheel-medical-complex,
dallah-psychiatric-hospital-dirab, dallah-al-arid-healthcare-medical-complex, dallah-new-offices,
dallah-namar-medical-complex, outpatient-rehab-building-namar-hospital, dallah-pediatric-hospital,
dallah-al-nakheel-residential-buildings, dallah-north-clinics

**Dr. Soliman Fakeeh Hospital** (4): int-fakeeh-psych, dr-soliman-fakeeh-hospital-jeddah,
dr-soliman-fakeeh-hospital-projects, dr-soliman-fakeeh-hospital-psychiatric-ward-isolation-rooms

**Akdital Healthcare Group** (4): akdital-hospitals-construction-supervision-projects,
odwani-hospital-renovation-repurposing-supervision-jeddah,
dr-awad-albishri-hospital-renovation-supervision-makkah,
dr-abdul-rahman-al-mishari-hospital-inpatient-wards-renovation

**Ministry of Health** (1): moh-healthcare-facilities-engineering-specifications-standards

**King Khaled Eye Specialist Hospital** (2): int-kkesh, king-khaled-eye-specialist-hospital

**Kingdom Hospital** (2): int-kingdom, kingdom-hospital-renovation-project

**Majesty Hospital** (2): int-majesty, majesty-hospital-riyadh

**Dr. Mohammed Alfagih Hospital** (2): int-mohammed-fagih, dr-mohammed-alfagih-hospital

**Almana** (1): almana-medical-complex-college-of-nursing

**Al Rajhi Endowments** (1): sheikh-abdulrahman-bin-abdulaziz-al-rajhi-hospital-medical-community

**Al Maarefa University** (1): al-maarefa-university-hospital-hotel-sports-center-recreation-center-public-library

**Al Hammadi** (1): al-hammadi-medical-complex

**Jouf University** (1): jouf-university-hospital-partial-operation-design. Its `Client:` line says
STS, which is the contractor; the institution the hospital belongs to is Jouf University, and the
old site shows the university logo among the clients.

**Thuriah Medical Center** (1): thuriah-specialized-ivf-hospital

**Masharef** (1): masharef-hospital

**Riyadh Tower Medical Care** (1): riyadh-tower-hospital

**MEENA Clinics** (1): meena-clinics-subsidiary-of-al-tawuniya

**National Blood and Cancer Center** (1): national-blood-and-cancer-center

**Health Endowments** (1): health-endowment-mc

## Projects with no logo (19)

Their institution has no logo among the 39 the old site publishes, or the page names no institution.

| Project | What its page says | Why no logo |
| --- | --- | --- |
| int-riyadh, riyadh-hospital | Client: Riyadh Hospital | No Riyadh Hospital logo among the 39. Riyadh Tower Medical Care is a different client. |
| noya-cosmetic-clinic | Client: Noya Clinic | No logo |
| hawtat-sudair-hospital-main-building-expansion | Client: Riyadh Second Health Cluster | No logo |
| int-prestige | Client: Primary Care - KSA | No logo |
| int-swiss-neuro | Client: Majd Medical Company - KSA | No logo |
| al-majmaah-commercial-center | no client line | None named |
| irad-complex | no client line | None named |
| malisa-clinics | no client line | None named |
| pain-management-mc | no client line | None named |
| al-madinah-hospital | no client line | None named |
| institute-of-consulting-and-business-solutions-prince-sattam-bin-abdulaziz-university | no client line | None named |
| al-adwani-general-hospital | no client line | None named |
| dammam-private-hospital | no client line | None named |
| tabuk-hospital | no client line | None named |
| residential-building, residential-building-2, residential-building-3 | no client line | None named |
| supervision-office-for-riyadh-distribution-center | no client line | None named |

## Plan to wire it up

1. Add `clientLogo` (type `image`) to the `project` schema in `sanity/schemaTypes/index.ts`, so it is
   editable in the Studio.
2. Add `"clientLogo": clientLogo.asset->url` to the project projection in `src/lib/content.ts` and
   to the `Project` type.
3. Add `clientLogo` to each project in `scripts/seed/data.json` using the mapping above, and upload it
   in `scripts/migrate-content.mjs` with the existing `ref()` helper.
4. Render it in `ProjectsGrid.tsx` on the card, small and quiet: a white chip on the image's
   top-start corner, opposite the category chip, at about 28px tall, with the same `mix-blend-multiply`
   treatment the clients tiles use so the white backgrounds of the logo files disappear.
