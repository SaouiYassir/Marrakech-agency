---
name: frontend-ui-engineering
description: Build and refine production-quality, accessible, responsive user interfaces. Use for creating or modifying pages and components, implementing layouts and interactions, managing client or server UI state, fixing visual or UX defects, applying a design system, or reviewing frontend work for polish, responsiveness, and WCAG conformance in React, Vue, Svelte, HTML/CSS, or similar web stacks.
---

# Frontend UI Engineering

Create user-facing interfaces that feel intentional, coherent, and ready for production. Match the product's existing visual language and engineering conventions instead of imposing a generic template.

## Follow the implementation workflow

1. Inspect the repository before designing.
   - Identify the framework, component library, styling approach, design tokens, icons, fonts, routing, data layer, and test commands.
   - Reuse established primitives and patterns. Add a dependency only when the project lacks a suitable capability and the benefit justifies it.
2. Understand the experience.
   - Identify the primary user task, content hierarchy, actions, navigation, validation, and loading, empty, error, success, and permission states.
   - Preserve existing behavior unless the request explicitly changes it.
3. Establish the visual direction.
   - Derive spacing, typography, color, radius, borders, and elevation from the existing design system.
   - If no design system exists, define a small coherent token set before styling individual elements.
4. Implement the smallest coherent component structure.
   - Keep data access and orchestration separate from reusable presentation where that separation improves clarity or testing.
   - Prefer composition over large configuration objects and avoid premature abstractions.
5. Verify behavior and presentation.
   - Run the repository's relevant lint, type, test, and build commands.
   - Inspect the rendered UI at representative viewport sizes and interaction states. Check the console, keyboard flow, focus visibility, overflow, long content, and reduced motion.

## Build focused components

Colocate a component's implementation, tests, stories, hooks, and local types when the repository follows that pattern:

```text
src/components/TaskList/
  TaskList.tsx
  TaskList.test.tsx
  TaskList.stories.tsx
  use-task-list.ts
  types.ts
```

Prefer semantic composition:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Tasks</CardTitle>
  </CardHeader>
  <CardBody>
    <TaskList tasks={tasks} />
  </CardBody>
</Card>
```

Split components when they mix unrelated responsibilities or become difficult to scan, test, or reuse. Treat 200 lines as a review signal, not an automatic rule.

Keep presentation independent from remote-data mechanics when useful:

```tsx
function TaskListContainer() {
  const query = useTasks();

  if (query.isPending) return <TaskListSkeleton />;
  if (query.isError) return <TaskListError onRetry={query.refetch} />;
  if (query.data.length === 0) return <TaskListEmpty />;

  return <TaskList tasks={query.data} />;
}
```

## Choose the simplest state model

| State type | Prefer |
| --- | --- |
| Component-only interaction | Local state |
| State shared by a few siblings | Lifted state |
| Theme, auth, locale, or stable cross-tree data | Context |
| Filters, pagination, tabs, or shareable selections | URL state |
| Cached remote data and mutations | Existing server-state library |
| Complex app-wide client state | Existing global store |

Avoid passing props through components that do not consume them. Restructure the tree or introduce a narrowly scoped context when prop drilling becomes persistent.

## Apply a real visual system

- Use semantic design tokens rather than arbitrary colors and pixel values.
- Use a consistent spacing scale and a deliberate type hierarchy.
- Preserve one primary page heading and do not skip heading levels for visual convenience.
- Use restrained radius, borders, and elevation to communicate hierarchy.
- Use realistic copy and data lengths so wrapping, truncation, and overflow are visible during development.
- Give dense workflows enough information density; do not turn every value into a large card.
- Make the primary action obvious without styling every action as primary.

Avoid common generated-UI defaults unless the product already uses them:

| Avoid | Prefer |
| --- | --- |
| Purple or indigo as an automatic palette | The project's brand and semantic tokens |
| Decorative gradients on every surface | Flat surfaces or purposeful, subtle gradients |
| Maximum rounding everywhere | A small radius hierarchy |
| Uniform card grids for unrelated content | Layouts based on information priority |
| Oversized padding and sparse dashboards | A spacing scale suited to the task |
| Heavy stacked shadows | Borders or restrained elevation |
| Generic hero copy | Specific, content-first messaging |

## Make accessibility part of implementation

Read [references/accessibility-checklist.md](references/accessibility-checklist.md) whenever creating or materially changing an interactive interface.

At minimum:

- Use native semantic elements before ARIA roles.
- Give every control an accessible name and every input a programmatic label.
- Support complete keyboard operation with a logical focus order and visible focus indicators.
- Manage focus for dialogs, menus, drawers, route changes, errors, and dynamically inserted content.
- Meet WCAG AA contrast requirements and never use color as the only signal.
- Honor reduced-motion preferences and avoid motion that blocks interaction.
- Announce important asynchronous status changes without creating noisy live regions.

## Design responsively

Start from the narrow layout, then add complexity as space becomes available. Use content-driven breakpoints where the project permits them; verify at least 320px, 768px, 1024px, and 1440px when no product-specific device matrix exists.

- Prevent horizontal scrolling at 320 CSS pixels except for content that inherently needs two-dimensional navigation.
- Reflow layouts instead of merely shrinking desktop UI.
- Keep touch targets comfortable and controls usable with zoom and text enlargement.
- Test long labels, translated text, empty values, large values, and user-generated content.
- Preserve critical actions and context when navigation collapses.

## Handle every interaction state

- Prefer skeletons for content-shaped loading and progress indicators for indeterminate actions.
- Keep loading feedback accessible with `aria-busy`, status text, or an appropriately scoped live region.
- Make empty states explain what happened and offer a relevant next step when one exists.
- Make errors specific, recoverable, and associated with the affected field or region.
- Use optimistic updates only when rollback and failure feedback are reliable.
- Prevent duplicate submissions and explain destructive or irreversible actions.
- Preserve user input when a request fails whenever possible.

## Verify before finishing

- [ ] The UI renders without console errors or hydration warnings.
- [ ] Relevant lint, type, test, and build checks pass.
- [ ] Loading, empty, error, success, disabled, and permission states are handled.
- [ ] A keyboard-only user can reach, operate, and leave every interactive region.
- [ ] Focus is visible and moves predictably when content changes.
- [ ] Accessible names, labels, headings, landmarks, and status announcements are correct.
- [ ] Contrast and non-color cues meet WCAG AA expectations.
- [ ] Layout and content work at 320px, 768px, 1024px, and 1440px, or the project's target sizes.
- [ ] Zoom, long content, reduced motion, and touch interaction do not break the experience.
- [ ] The result follows the project's actual design system and does not look like a generic generated template.
