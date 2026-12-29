# Editing the Redbird Robotics (FRC 1807) Website

Students do **not** need to know HTML, CSS, React, or web development to update the **Robots** or **Team** pages. All robot entries, subteams, and leadership rosters are stored as plain-text **Markdown (`.md`)** files in the `content/` folder.

## Adding a New Robot Season
1. Copy any existing file in `content/robots/` (for example `content/robots/2025-reefscape.md`).
2. Rename it to the new year and game, e.g. `content/robots/2026-rebuilt.md`.
3. Update the top section between `---` lines (YAML frontmatter):
   - `year`, `game`, `name`, `tagline`, `record`, `districtRank`, `drivetrain`, `weight`, `awards`
4. Write the engineering overview and subsystem notes underneath using normal Markdown (`## Heading`, `- Bullet point`, `**bold**`).
5. Save and commit — the website automatically picks up the new file!

## Updating Subteams or Student Leadership
- Edit `content/team/subteams.md` to update subteam descriptions, leads, or tools.
- Edit `content/team/leadership.md` to update captains, subteam leads, and mentors each season.

## Branding Rules
Always follow the official **Redbird Robotics Team 1807 Branding Standards** (`public/docs/2023-branding-standards.pdf`):
- Primary colors: Redbird Red (`#FB0102`), Black (`#000000`), White (`#FFFFFF`)
- Secondary colors: Faded Red (`#B54B4B`), Grey (`#434343`), Light Grey (`#E4E4E4`)
- Fonts: **Roboto** (body) and **Russo One** (team number & robot names)
