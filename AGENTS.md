# Architecture rules

- Maintain course-specific October programme content in typed course records merged by existing slug; this preserves inbound links and avoids duplicate courses.
- Homepage, programme and navigation summaries for October courses must resolve from those same records; this keeps dates, fees and titles consistent across entry points.
- Upcoming schedules are opt-in per course and cancellation processing fees are course-specific overrides; unrelated courses retain their approved schedule visibility and policies.
- Generated course hero images are illustrative assets, never evidence of actual classes or completed runs.
- Cloud coaching courses use typed fee breakdowns and an opt-in content layout; optional exam items drive individual price rows and separate course-only/full-package offers, while unrelated tax and cancellation defaults remain unchanged.
- Course examination information shares one presentation component that formats supplied labels without rewriting disclaimer or examination bodies; this keeps coaching and standard courses visually consistent.
- Kubernetes coaching listings and hero imagery resolve from shared typed course records; routePath preserves owner-requested URLs and legacy aliases prevent duplicate courses.
- Use HelmetProvider for route-owned metadata; static HTML retains sitewide fallback tags without a canonical to avoid duplicate canonicals.
- Programme track subgroup membership and order resolve from one typed grouping module consumed by the programmes page, with labels read from locale keys; this keeps subgroup contents identical across languages and prevents a course appearing in two groups.
- OffSec coaching content, fees, illustrative hero and listing titles resolve from one typed course record merged by slug; this prevents duplicate pages and inconsistent catalogue facts.
- New faculty profiles shared by the homepage and team page use a single data record with locale-keyed translations; this avoids duplicated portrait and biography details.
- Quantum course content and full locale overrides share one typed record; its catalogue, homepage, menu and course page resolve from that record so the optional bespoke extension cannot become a duplicate course or an implied core inclusion.
- Examination-inclusive certification courses keep exam outlines as dated versions in the course record, with curriculum weightings derived from them and unverified versions carrying no weightings; the applicable outline is chosen by examination date, so syllabus changes need one data edit.
- Fee inclusions are flagged per item and only confirmed items are shown; this keeps unapproved package claims off course pages.
- Course and breadcrumb structured data is built by one helper from the course record's fee, dates and category, and enquiry messages are composed from the same record constants; this keeps search metadata and enquiries in step with published facts.
- About text, capability lists, examination domain overviews, case studies and morning/afternoon day sessions are opt-in fields on the course record rendered by the shared course content component; this lets new courses add sections without a separate template.
- Case-study deliverables are flagged per item like fee inclusions and shown only when confirmed; this keeps unapproved training outputs off course pages.
- Extra titled course sections (intro, bullet list, notes) are supplied as detailSections on the course record; this avoids a new component per section type.
