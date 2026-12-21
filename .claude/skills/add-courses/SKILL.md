---
name: add-courses
description: Add or update courses on the site's /courses page from a transcript, grade card, course list or the user's description. Use when the user shares courses they have taken or asks to change the Courses page.
---

# Add courses

All courses live in `src/data/courses.yaml`, one entry each. The format is documented at the top of that file:
`name` (required), `code`, `semester` (number; leave out for online courses), `term` (label such as "Monsoon 2025"),
`area` (used for the filter buttons), `credits`, `grade`, `note`, `link`, `where` (provider, for courses outside the university).

- Copy names and codes exactly as the document gives them. Don't invent notes, areas or grades; leave a field out if unsure and list what's missing for the user.
- Use a small, consistent set of areas (for example Mathematics, Machine learning, Computer science, Electives) so the filter stays short. Ask the user if a course doesn't clearly fit one.
- Grades are hidden unless `showGrades: true` in `src/site.config.ts`. Never switch that on without the user asking: a transcript is private until they say otherwise.
- Delete the `sample: true` entries once real courses are in.

Run `npm run build`, then commit as `Courses: ...` and push when the user wants it live.
