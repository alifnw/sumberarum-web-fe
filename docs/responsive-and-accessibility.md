# Responsive and accessibility guide

The supplied Figma source establishes the desktop visual direction. It does not
contain an authoritative set of mobile frames. The implemented Next.js site is
responsive in code; do not claim that mobile screens were written back to
Figma.

## Breakpoints

The primary CSS breakpoints in `src/app/globals.css` are:

| Maximum width | Main behavior |
| --- | --- |
| `1080px` | Desktop navigation becomes a menu button; 3/4-column grids reduce; officials/BPD layout becomes one column. |
| `820px` | Two-column hero/split/budget/contact layouts stack; organization hierarchy becomes vertical; admin sidebar becomes an in-flow top section; login becomes one column. |
| `620px` | Content grids/forms become one column; header becomes 72px; cards/organization nodes become compact rows; admin/media previews stack. |

Use fluid `clamp()` spacing and the existing `.shell` container before adding a
new breakpoint.

## Mobile navigation

Below 1080px:

- the desktop navigation is hidden;
- a 44×44 menu button is shown;
- `aria-expanded`, `aria-controls`, and an explicit open/close label describe
  its state;
- links close the panel after navigation;
- the panel begins below the sticky header (81px, or 72px below 620px).

When changing header height, update the mobile-panel offset in the same change.
Test keyboard focus and prevent the panel from covering the first page heading.

## Officials hierarchy

Desktop:

- root and child nodes use responsive grids and connector lines;
- BPD is a separate panel and remains semantically parallel, not a child of the
  village head;
- deeper levels are rendered recursively from API parent relationships.

At 820px and below:

- each level becomes a single column;
- children receive a left border and indentation;
- horizontal connector lines are removed.

At 620px and below:

- each official becomes a compact portrait/name/role row;
- individual portraits remain small; initials are the fallback;
- long unit/position labels must wrap without horizontal scrolling.

Do not hard-code official names or positions into layout branches. Hierarchy
changes made in the CMS must continue to affect the chart.

## Admin responsiveness

### Navigation

The fixed 280px sidebar is used above 820px. At 820px and below it becomes an
in-flow, full-width panel with a 340px maximum height and internal scrolling.

### Tables

Admin tables keep their semantic `<table>` structure and are wrapped in
horizontal overflow. On phones:

- a horizontal table scroll is expected;
- the full page must not overflow;
- edit/delete buttons must remain reachable;
- headers and values must not overlap.

Do not convert tables to unlabelled visual cards without preserving accessible
field labels.

### Forms and media picker

Forms use two columns when space allows and one column below 620px. Full-width
fields lose the special grid span automatically.

The media picker must preserve:

- a labelled search input;
- a native select;
- a visible privacy state;
- a thumbnail or explicit unavailable state;
- validation/help text;
- an accessible upload link.

The preview changes to one column below 620px. Test long filenames and alt text.

## Touch and keyboard expectations

- Primary navigation/admin links use at least 44px height.
- Menu controls are 44×44px.
- Do not place destructive actions so close that they are easy to tap
  accidentally.
- All controls must be reachable and operable with keyboard only.
- `:focus-visible` has a high-contrast outline; do not remove it.
- Public and admin pages provide skip links to programmatically focusable main
  content regions.
- The document language is `id`.
- Breadcrumbs, navigation, pagination, progress, and empty-image states expose
  accessible labels.
- `prefers-reduced-motion: reduce` removes smooth scrolling and reduces
  transition/animation duration.

Meaningful photographs require useful alt text. Decorative brand/organization
thumbnails can use an empty alt attribute when the adjacent text already names
the same person/place.

## Phone QA matrix

Run this matrix in browser device emulation and, before release, at least one
real touch device.

| Width | Public checks | Admin checks |
| --- | --- | --- |
| `360px` | Menu opens/closes; no page-wide horizontal scroll; hero text/buttons wrap; officials hierarchy is vertical; PKK/Posyandu portraits do not crop names; forms remain usable | Login fits; sidebar is scrollable; tables scroll inside wrapper; create/edit forms are one column; media picker/preview fits; confirmation buttons remain reachable |
| `390px` | Same checks plus documentary image proportions, footer links, budget labels, search/filter controls, and 44px touch targets | Same checks plus long validation messages, long filenames, pagination, topbar actions, and logout |

Also check:

- 200% browser zoom at desktop width;
- keyboard-only navigation;
- reduced-motion mode;
- empty, loading, API-down, and validation-error states;
- portrait and landscape phone orientation;
- authenticated and unauthenticated routes.

## Visual change checklist

Before merging a layout change:

```bash
npm run lint
npm run typecheck
npm run build
```

Then compare at desktop, 820px, 390px, and 360px. Confirm the implementation
still follows the desktop Figma direction while remaining readable and
functional at widths not represented in that file.
