# Tooltip

Tooltip for Phoenix LiveView. Behavior follows [Zag.js Tooltip](https://zagjs.com/components/react/tooltip).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.tooltip id="tooltip-1" class="tooltip" show_arrow={false}>
  <:trigger>Hover me</:trigger>
  <:content>Tooltip content</:content>
</.tooltip>
```

### With arrow

```heex
<.tooltip id="tooltip-2" class="tooltip">
  <:trigger>Hover me</:trigger>
  <:content>Tooltip content</:content>
</.tooltip>
```

### Placement

```heex
<.tooltip id="tooltip-3" class="tooltip" positioning={%Corex.Positioning{placement: "bottom"}}>
  <:trigger>Bottom</:trigger>
  <:content>Tooltip below</:content>
</.tooltip>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.tooltip>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_open/2`](#set_open/2) | Set open state (client) | `%Phoenix.LiveView.JS{}` |
| [`set_open/3`](#set_open/3) | Set open state (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.tooltip>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_open_change="tooltip_open_changed"` | Open state changes | `%{"id" => id, "open" => boolean}` |
| `on_trigger_value_change="tooltip_trigger_changed"` | Active trigger changes (multi-trigger) | `%{"id" => id, "value" => value}` |

<!-- tabs-open -->

### on_open_change

```heex
<.tooltip id="tooltip-6" class="tooltip" on_open_change="tooltip_open_changed">
  <:trigger>Hover me</:trigger>
  <:content>Tooltip content</:content>
</.tooltip>
```

```elixir
def handle_event("tooltip_open_changed", %{"id" => _id, "open" => open}, socket) do
  {:noreply, assign(socket, :tooltip_open, open)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_open_change_client="tooltip-open-changed"` | Open state changes | `id`, `open` |
| `on_trigger_value_change_client="tooltip-trigger-changed"` | Active trigger changes | `id`, `value` |

## Patterns

<!-- tabs-open -->

### Multi-trigger

One content panel, several triggers. Each trigger `value` must be unique.

```heex
<.tooltip id="tooltip-7"
  class="tooltip"
  on_trigger_value_change="tooltip_trigger_changed"
>
  <:trigger value="a">First</:trigger>
  <:trigger value="b">Second</:trigger>
  <:content>Active: {@active_trigger}</:content>
</.tooltip>
```

```elixir
def handle_event("tooltip_trigger_changed", %{"value" => value}, socket) do
  {:noreply, assign(socket, :active_trigger, value)}
end
```

### Inside menu (or other roving-focus containers)

When a tooltip trigger sits inside a menu item, set `focusable={false}` on `<:trigger>` so
open focus does not land on the trigger and open the tooltip. Prefer `trigger_tag={:span}`
to avoid nested `<button>` elements inside `role="menuitem"`.

```heex
<.menu_item disabled value="support">
  <.tooltip id="tooltip-8" class="tooltip ui-size-sm" trigger_tag={:span}>
    <:trigger focusable={false}>Support</:trigger>
    <:content>Coming soon</:content>
  </.tooltip>
</.menu_item>
```

<!-- tabs-close -->

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `tooltip.css`, then set `class="tooltip"` on `<.tooltip>`.

```css
[data-tooltip-trigger] {}
[data-tooltip-positioner] {}
[data-tooltip-content] {}
[data-tooltip-arrow] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.tooltip>`).

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the content panel. Variant modifiers control tooltip panel surface treatment. Default is subtle; add `tooltip ui-solid` for a filled panel.

<!-- tabs-open -->

### Semantic

| Modifier | Classes |
| -------- | ------- |
| Default | `tooltip` |
| Accent | `tooltip ui-accent` |
| Brand | `tooltip ui-brand` |
| Alert | `tooltip ui-alert` |
| Info | `tooltip ui-info` |
| Success | `tooltip ui-success` |

### Variant

Visual treatment of `[data-tooltip-content]`.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `tooltip` or `tooltip ui-accent` |
| Solid | `tooltip ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `tooltip ui-size-sm` |
| MD | `tooltip ui-size-md` |
| LG | `tooltip ui-size-lg` |
| XL | `tooltip ui-size-xl` |

<!-- tabs-close -->
