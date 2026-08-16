# AIXelerate Challenge

Static replacement website for the AIXelerate Challenge, a free, student-run responsible-AI build sprint for high school students.

## Run locally

```bash
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173/`.

## Structure

- `/` — Home
- `/challenge/` — Event mechanics and judging
- `/mission/` — Organizational mission
- `/about/` — Team and fiscal sponsorship
- `/events/` — Previous-event archive
- `/apply/` — Student and mentor application tracks
- `/support/` — Donor and sponsor information

The site is dependency-free and uses shared `styles.css` and `site.js` files.

## Before production launch

- Connect the application form to an approved form provider.
- Confirm the event duration, eligibility, team size, and next-cohort dates.
- Add verified participant, project, mentor, and event-recap content.
- Confirm the donation allocation and sponsorship tiers.
- Add the official Instagram URL.
