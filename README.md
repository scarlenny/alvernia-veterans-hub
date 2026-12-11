# Alvernia Veterans Hub

An AI101 student redesign by Scarlenny Guaragna: help veteran and military-connected students find benefits certification, military-credit guidance and campus community without first knowing the university's office structure.

## Review the website
The preserved campus explorer is `index.html`. Choose **Veteran student hub** to open the redesigned `veterans.html` page. The hub is also directly accessible at `/veterans.html` relative to the deployed project root.

For local use, run `python3 -m http.server 8136 --bind 127.0.0.1` in this folder and open `http://127.0.0.1:8136/veterans.html`. Plain HTML/CSS/JavaScript; no build or paid API required for the hub. Optional map/3D features in the preserved explorer require network access and may require separate provider setup. `config.js` ships with no Cesium token.

## What changed
- A dedicated veteran visitor journey, reached from the existing homepage.
- Three distinct starting points: exploring Alvernia, current student, and community.
- Hero action goes to Joseph Berardi for benefits certification.
- Deb Geiger (Military Recruitment & Student Success Coordinator) and Bret Krotee (Veterans Center Coordinator) are both displayed, with different responsibilities. The author confirms both roles.
- Keyboard tabs, visible focus, responsive layout and a no-JavaScript fallback showing every guide.

## Coursework evidence
- `TASK.md`: audience, task, intended change and acceptance criteria.
- `AI_USE.md`: tools, contribution, choices, test provenance and limitations.
- `TEST_LOG.md`: historical test/fix records; do not read these as fresh deployment checks.
- `REFLECTION.md`: current author-reviewed reflection.
- `Alvernia-Veterans-Hub-Demo.mp4`: 74.92-second silent captioned demonstration of actual automated browser interaction.
- `evidence/`: before/after and historical narrow-screen/keyboard evidence, plus representative current demo frames. Historical images can show earlier design/contact wording and are not the current page.
- `HUMAN_EVIDENCE.md`: remaining authentic peer-test and delivery gates.
- `SOURCES.md`: official source URLs, photo credits and author's contact/permission confirmation. Historical official-page HTML snapshots remain in the local working release, not redistributed here.

## Checks
`node test-core.js`, `node test-veterans.js`, and `node --check veterans.js` pass locally. The core suite has 10 groups; source checks do not replace browser interaction or human testing. The demo passed a complete ffmpeg decode. Current contacts/permission wording were checked against the served local HTML.

## Responsible use and remaining work
This is an unofficial student prototype, not an Alvernia service or endorsement. Photos and marks belong to Alvernia University; the author reports permission to use them for this project. This is not an open license for those assets. No eligibility, hours or credit guarantees are made; the prototype routes to official university information and does not collect benefit records.

The required real peer task/observation/revision/retest is not yet documented. Publication does not fulfill that requirement or submit to Canvas. Actual hosted-URL verification follows deployment; a physical-phone check of the website must be recorded separately from the earlier game test. The five-resource challenge and optional AI Center/map features are inherited starter features, not additional requirements for this focused redesign.
