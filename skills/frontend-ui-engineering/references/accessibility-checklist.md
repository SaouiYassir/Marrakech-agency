# Accessibility Checklist

Use this checklist for interactive web UI. Target WCAG 2.2 AA unless the project or legal requirement specifies a different standard.

## Semantics and structure

- Use native elements such as `button`, `a`, `input`, `select`, `textarea`, `dialog`, `nav`, `main`, `header`, and `footer` before recreating them with roles.
- Keep one descriptive `h1` for the page and use heading levels in a logical outline.
- Give repeated navigation regions distinct labels when necessary.
- Use real lists and tables for list and tabular relationships. Add table captions and header associations where needed.
- Keep DOM order aligned with visual and keyboard order. Avoid positive `tabindex` values.
- Set the page language and mark changes of language when meaningful.

## Names and instructions

- Give every control an accessible name that matches or includes its visible label.
- Associate form labels with inputs. Do not rely on placeholders as labels.
- Associate helper text and errors with the relevant field using `aria-describedby` or the framework's equivalent.
- Give icon-only buttons concise action labels such as `Close dialog` or `Delete invoice`.
- Give meaningful images useful alternative text; use empty alternative text for decorative images.
- Ensure link text makes sense in context and distinguish links from buttons by behavior.

## Keyboard and focus

- Reach and operate every action with the keyboard alone.
- Use Enter and Space behavior supplied by native controls; do not invent different conventions without a strong reason.
- Keep focus indicators visible with at least a clear 2D outline or equivalent high-contrast treatment.
- Do not trap focus except inside a modal interaction. Always provide a reliable way to close or leave.
- On modal open, move focus to an appropriate element; on close, restore it to the opener when the opener still exists.
- Support expected arrow-key, Home, End, Escape, and type-ahead behavior for composite widgets such as menus, tabs, listboxes, trees, and grids.
- Keep sticky headers and overlays from obscuring the focused element.

## Forms and validation

- Identify required fields in text or programmatically, not by color alone.
- Use the correct input type, input mode, autocomplete token, and constraints.
- Validate at a point that helps the user without interrupting typing.
- Present an error summary for complex forms and move focus to it after a failed submission.
- Write errors that identify the problem and how to fix it. Preserve valid user input after failure.
- Allow review and correction before high-impact submissions.

## Dynamic content and status

- Use `aria-busy` for a region being updated and a restrained live region for important results.
- Do not put whole pages or rapidly changing content in live regions.
- Announce form submission results, background failures, newly added items, and completed async actions when the visual change is not otherwise apparent.
- Keep focus stable during background refreshes. Move focus only when the user's task requires it.
- Provide text alternatives for charts, status icons, badges, and other visual-only information.

## Dialogs, popovers, and menus

- Give every dialog an accessible name and, when helpful, a description.
- Make only the modal content interactive while a modal is open.
- Support Escape to close dismissible overlays without losing unsaved work silently.
- Place popovers and menus next to their trigger in reading order when possible.
- Return focus predictably when an overlay closes.

## Color, contrast, and motion

- Meet at least 4.5:1 contrast for normal text and 3:1 for large text.
- Meet at least 3:1 contrast for meaningful component boundaries, icons, focus indicators, and states.
- Pair color changes with text, icons, patterns, or shape changes.
- Respect `prefers-reduced-motion`; remove nonessential animation and avoid large parallax or flashing effects.
- Keep essential transitions short and interruptible. Never delay access to controls for decoration.

## Responsive and zoom behavior

- Support 200% browser zoom without loss of content or operation.
- Reflow at a viewport equivalent to 320 CSS pixels without horizontal page scrolling, except for inherently two-dimensional content.
- Support text spacing overrides without clipping or overlapping.
- Keep targets at least 24 by 24 CSS pixels or provide sufficient spacing; prefer larger touch targets for primary mobile controls.
- Do not require a specific device orientation unless essential.

## Media and time-based content

- Provide captions for prerecorded video with meaningful audio.
- Provide transcripts or descriptions when the information is not available visually or audibly.
- Avoid autoplay with sound. Supply visible playback, pause, volume, and seek controls.
- Let users extend or disable time limits unless the timing is essential.

## Verification

1. Navigate the complete flow using only Tab, Shift+Tab, Enter, Space, arrow keys, and Escape.
2. Inspect headings, landmarks, labels, names, descriptions, roles, values, and live announcements with accessibility tooling.
3. Test at 200% zoom and at 320 CSS pixels wide.
4. Test light, dark, high-contrast, forced-colors, and reduced-motion modes when the product supports them.
5. Run the repository's automated accessibility checks or axe-core, then manually verify the issues automation cannot detect.
6. Test at least one representative flow with a screen reader when the change includes custom widgets, dialogs, complex forms, data grids, or dynamic status updates.
