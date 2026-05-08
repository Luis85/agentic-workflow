/**
 * Tracker filter island — client-side toggle behaviour for `FilterGroup`.
 *
 * Bundle budget: ≤ 5 KB minified per design.md §C.5 D-09 / NFR-SITE-002.
 * Implementation is plain DOM (no React, no framework, no library) so the
 * bundle stays well below the budget.
 *
 * DOM contract (set by FilterGroup.astro / FilterChip.astro / TrackerItem.astro):
 *   - `[data-filter-chip][data-filter-key="<key>"][data-filter-value="<value>"]`
 *     — toggle button. `<key>` ∈ {`roadmap-status`, `stage`, `feature-type`}.
 *     `aria-pressed` is the active-state attribute.
 *   - `[data-filter-clear]` — reset button rendered alongside the chips.
 *   - `[data-tracker-list]` — the `<ul>` whose direct `li.tracker-item`
 *     children are filtered. Rows carry `data-<key>` attributes whose
 *     values are the candidates for matching.
 *
 * Behaviour:
 *   - Clicking a chip toggles its `aria-pressed` to `true` and sets every
 *     other chip with the same key (or any key) to `false` — only one
 *     filter active at a time per the WCAG keyboard contract in
 *     design.md Part A §Focus order.
 *   - Rows whose `data-<key>` value matches the active chip's
 *     `data-filter-value` remain visible; others get `hidden`.
 *   - Clicking [data-filter-clear] sets every chip's `aria-pressed` to
 *     `false` and unhides every row.
 *
 * Exported `attachFilterIsland(root)` is the test seam. The auto-attach
 * statement at the bottom binds to `document` when this module is loaded
 * by Astro's `<script>` bundler — it is a no-op outside the browser.
 */

interface ChipState {
  element: HTMLButtonElement;
  key: string;
  value: string;
}

function isHTMLElement(node: unknown): node is HTMLElement {
  return typeof node === "object" && node !== null && "tagName" in (node as object);
}

function chipFor(button: HTMLElement): ChipState | null {
  const key = button.getAttribute("data-filter-key");
  const value = button.getAttribute("data-filter-value");
  if (!key || !value) return null;
  return { element: button as HTMLButtonElement, key, value };
}

function applyFilter(root: ParentNode, chip: ChipState | null): void {
  const list = root.querySelector("[data-tracker-list]");
  if (!list) return;
  const rows = list.querySelectorAll<HTMLElement>(":scope > li.tracker-item");
  for (const row of rows) {
    if (!chip) {
      row.removeAttribute("hidden");
      continue;
    }
    const matches = row.getAttribute(`data-${chip.key}`) === chip.value;
    if (matches) row.removeAttribute("hidden");
    else row.setAttribute("hidden", "");
  }
}

function setChipsPressed(chips: ChipState[], activeKeyValue: string | null): void {
  for (const chip of chips) {
    const id = `${chip.key}=${chip.value}`;
    chip.element.setAttribute(
      "aria-pressed",
      activeKeyValue === id ? "true" : "false",
    );
  }
}

export function attachFilterIsland(root: ParentNode = document): void {
  const chipNodes = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-filter-chip]"),
  );
  const chips: ChipState[] = chipNodes
    .map((node) => chipFor(node))
    .filter((c): c is ChipState => c !== null);
  if (chips.length === 0) return;

  let activeId: string | null = null;

  for (const chip of chips) {
    chip.element.addEventListener("click", (event) => {
      const target = event.currentTarget;
      if (!isHTMLElement(target)) return;
      const id = `${chip.key}=${chip.value}`;
      if (activeId === id) {
        // Re-pressing the active chip clears the filter.
        activeId = null;
        setChipsPressed(chips, null);
        applyFilter(root, null);
        return;
      }
      activeId = id;
      setChipsPressed(chips, id);
      applyFilter(root, chip);
    });
  }

  const clearBtn = root.querySelector<HTMLButtonElement>("[data-filter-clear]");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      activeId = null;
      setChipsPressed(chips, null);
      applyFilter(root, null);
    });
  }
}

// Auto-attach when bundled by Astro's `<script>` tag in FilterGroup.astro.
// Guarded so the module is also safe to import in unit tests (where the
// caller invokes `attachFilterIsland(jsdom.document)` directly).
if (typeof document !== "undefined" && document.readyState !== "loading") {
  attachFilterIsland(document);
} else if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => attachFilterIsland(document), {
    once: true,
  });
}
