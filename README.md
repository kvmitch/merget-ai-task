# Merget take-home — Goals tree view

Svelte 5 + TypeScript goals/prompts tree UI aligned with the take-home brief: data from `src/lib/data/data.json`, agent-colored gutter, relative timestamps, legend, header with Tree tab active, and expand/collapse for per-goal prompt trees.

## Develop

```sh
pnpm install
pnpm dev
```

```sh
pnpm build
pnpm preview
```

## Notes for reviewers

This section covers tradeoffs and what I would extend with more time, as requested in the brief.

### Tradeoffs

- **Data loading:** The sample `data.json` is imported statically on the page. That keeps the UI simple and fast for the exercise; a real app would fetch, handle empty/error states, and possibly paginate large forests.
- **Expand/collapse state:** Expanded goal IDs live in a `Set` in the parent component. It does not persist across reloads or sync to the URL—fine for a demo, less ideal for sharing a deep link to an expanded subtree.
- **Prompt subtree UX:** The brief had no Figma for prompts; the nested prompt list reuses the same connector/gutter ideas as goals but with a simpler visual treatment (left border block) so it stays readable when mixed with goal rows.
- **Ordering:** Goals sort by `updated_at` (newest first), then `id`; prompts by `created_at`, then `id`. The JSON is treated as authoritative for parent pointers—no cycle detection.

### With more time

- Keyboard navigation (roving `tabindex`, arrows between rows, Enter to toggle).
- Persist expansion (URL query or `localStorage`) and optional “expand all / collapse all”.
- Tests for `build-trees` and gutter depth calculations; Storybook or screenshot tests for the row layouts.
- `prefers-reduced-motion` audit on the expand transitions (partially addressed; would double-check all motion paths).

### Video walkthrough

I recorded a short video that covers the same points as this section and showcases the running app. The recording was shared with the submission.
