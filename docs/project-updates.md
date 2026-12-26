# Project section update: plan

## Goal

Let people explore each project inside the site. Today the section is three text cards, and the
only way to see what a project looks like is to leave for its showcase. The showcases stay linked;
they just stop being the only place with pictures.

## Starting point

This branch starts from the version that is live in production, which is two commits ahead of
`main` (the BetterUp entry and Copia as the featured project).

## What changes

**1. A project selector.** One row of tabs above a single large panel, drawn as a small directed
graph so it belongs with the page background: a node per project, edges with chevrons between
them, and a highlight that travels along the edge to the project you pick.

**2. A stage for each project.** The visual half of the panel is different for each one, because
the projects are different things.

| Project | Stage | Material |
| --- | --- | --- |
| Copia | A browser window with five screens to switch between | Real screenshots from the showcase (made-up demo account), dark and light |
| RepRight | A pose skeleton doing a squat, with a rep slider, form faults to try, and live form checks | An illustration that uses the thresholds and coaching cues from the app's own code |
| Cadence | A fan of phones with four screens to switch between | Real screens from the showcase (made-up demo account), dark and light |

Screens can be opened larger, which matters on a phone.

**3. More detail, still short.** Beside the stage: the description, a few numbers, the stack and
the links. Under it: a "how it flows" diagram, five steps per project, with a packet moving along
the edges like the ones in the background.

## Sticking to the theme

- Existing tokens only (`accent`, `accent-alt`, `card`, `muted`, `border`), so light and dark both
  work and a palette change still happens in one place.
- Existing pieces: `Section`, `Reveal`, `Card`, `Badge`, `Button`, the mono labels, and the easing
  curve used everywhere else.
- No new dependencies.

## Accuracy

- Numbers and claims come from each project's showcase, README or source.
- Demo data is labelled as demo data, and the RepRight sketch is labelled as an illustration.
- Cadence's text is out of date. It shipped as a private period tracker, so the blurb and
  description get rewritten, and its new showcase gets linked next to the GitHub repo.

## Accessibility and performance

- Real tabs: arrow keys, Home and End, one tab stop, and labelled panels.
- Everything works by tap, with no hover-only content.
- `prefers-reduced-motion` stops the squat, the packets and the transitions. The slider still works.
- Animation only runs while its panel is open and on screen.
- Screenshots load when they are needed, not all up front.

## Where things live

- `lib/data.ts`: all copy, screens, numbers and flow steps, same as the rest of the site
- `components/sections/projects.tsx`: the section wrapper
- `components/projects/`: selector, stages and flow diagram
- `public/projects/`: screenshots

## Done when

- The build, types and lint pass.
- The selector, screens and slider work by keyboard, mouse and touch at phone and desktop widths,
  in both themes.
- A preview deployment is up. Nothing gets merged until it has been looked at.
