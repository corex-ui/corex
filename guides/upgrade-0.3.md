# Upgrading to 0.3.0

0.3.0 rebuilds Corex on Zag.js v2 and is a breaking release. Every component's
DOM contract changes, and several part names moved. This guide covers what to
change; the [component docs](api-reference.html) show the new anatomy for each
one.

There is no deprecation shim. The v1 and v2 DOM contracts cannot coexist
without shipping both attribute sets on every part, which is exactly what this
release removes.

## Before you upgrade

0.3.0 requires:

- Elixir 1.17 or later
- Phoenix LiveView 1.1 or later

Run your test suite on 0.2.x first and fix anything red. The refactor changes
markup broadly, so a failing baseline makes the diff hard to read.

## One attribute per part

v1 wrote two attributes:

```html
<div data-scope="slider" data-part="thumb"></div>
```

v2 writes one, whose value is the machine id:

```html
<div data-slider-thumb="my-slider"></div>
```

Every CSS selector, JS query, and test selector that matched `data-scope` and
`data-part` must be rewritten:

```css
/* 0.2 */
[data-scope="slider"][data-part="thumb"] { }

/* 0.3 */
[data-slider-thumb] { }
```

If you wrote custom CSS against Corex parts, this is the largest mechanical
change in the release.

## Renamed parts

Zag renamed these in v2. Corex follows, so the attribute name changes:

| Component | 0.2 part | 0.3 part |
| --- | --- | --- |
| carousel | `item-group` | `viewport` |
| file-upload | `item-delete-trigger` | `item-remove-trigger` |
| tags-input | `item-delete-trigger` | `item-remove-trigger` |
| radio-group | `indicator` (on the root) | `hidden-input` (per item) |
| pagination | `prev-trigger` | `previous-trigger` |
| date-picker | `prev-trigger` | `previous-trigger` |
| accordion | `trigger` / `content` / `indicator` | `item-trigger` / `item-content` / `item-indicator` |
| tree-view | `branch` / `item` | `node-group` / `node` |

The carousel rename also reaches the Elixir API: `carousel_item_group/1`
becomes `carousel_viewport/1`, and the compound context yields `viewport`.

Public HEEx helpers follow the same names, with no aliases:

- `accordion_trigger/1` → `accordion_item_trigger/1`
- `accordion_content/1` → `accordion_item_content/1`
- `accordion_indicator/1` → `accordion_item_indicator/1`
- `<:prev_trigger>` → `<:previous_trigger>`
- `carousel_prev_trigger/1` → `carousel_previous_trigger/1`
- `tree_view_branch/1` → `tree_view_node_group/1`
- `tree_view_item/1` → `tree_view_node/1`

## Removed parts

Zag removed these. Where Corex still exposes them, they are rendered by Corex
rather than by Zag:

| Component | Removed | What to use |
| --- | --- | --- |
| editable | `root`, `area`, `label`, `control`, `edit-trigger`, `submit-trigger`, `cancel-trigger` | `preview` and `input` |

## Editable

Zag v2 reduced `@zag-js/editable` to two parts, `preview` and `input`. Editing
starts by clicking the preview. Enter commits, Escape cancels, and blur follows
Zag.

0.3 drops the 0.2 trigger API:

- Remove `:label`, `:edit_trigger`, `:submit_trigger`, and `:cancel_trigger`.
- Render only the host, `preview`, and `input`.
- `value` still controls the committed text.
- `on_value_change` still fires on commit.

## Controlled mode

`controlled` now applies per bindable prop rather than per component. In
practice the attribute and the behaviour are the same: `controlled` plus
`value` (or `checked`, `open`, `pressed`) means the server owns the state.

What changed is coverage. Components that previously had no controlled mode
now have it, because the binding is generated from the component spec rather
than hand-written per component.

## Ignore lists are generated

0.2 shipped a hand-maintained list of attributes the client must not overwrite
on every part. Those lists drifted: they still named `data-hover`,
`data-focus`, `data-active`, and `data-readonly` on parts where Zag v2 no
longer writes them, which is how the accordion indicator reset bug happened.

0.3 derives the lists from `Corex.Spec.Data`, generated from the installed Zag
package into `priv/spec/<component>.json` copies for tooling. Nothing in your
application changes, but if you forked a component's `Connect` module, replace
its `@ignored_attrs` with:

```elixir
use Corex.Spec.Ignore,
  scope: "slider",
  parts: [root: "slider:{{id}}", thumb: "slider:{{id}}:thumb:{{index}}"]
```

## Custom machines

If you wrap a machine that Zag does not ship, 0.3 gives it the same runtime:

```elixir
defmodule MyApp.Rating.Machine do
  use Corex.CustomMachine, scope: "rating", hook: "Rating", parts: [:root, :item]
end
```

```javascript
import { defineMachine } from "corex/custom-machine";

export const Rating = defineMachine({ hook: "Rating", machine, connect, anatomy });
```

## Optimistic updates

0.3 adds the half of the contract LiveView does not provide: apply a change on
the client, then keep or roll it back when the server answers.

```elixir
def handle_event("rename", %{"value" => value}, socket) do
  ref = Corex.Optimistic.ref()

  case Items.rename(socket.assigns.item, value) do
    {:ok, item} -> {:noreply, Corex.Optimistic.confirm(socket, ref, item)}
    {:error, reason} -> {:noreply, Corex.Optimistic.reject(socket, ref, reason)}
  end
end
```

## Testing

`@zag-js/testing` models now run against Corex markup in Vitest, so behavior
that used to need a browser is covered without one. If you maintain your own
Wallaby helpers, they keep working; the change is additive.

## Checking your upgrade

1. `mix deps.update corex` and `mix assets.build`.
2. Search your CSS and JS for `data-scope` and `data-part` and rewrite them.
3. Search for the renamed parts in the table above.
4. Run your suite.
5. Run your app and check each form still submits the values you expect; the
   hidden-input markup is part of the v2 contract.
