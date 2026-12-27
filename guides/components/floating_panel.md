# Floating Panel

Draggable floating panel for Phoenix LiveView. Behavior follows [Zag.js Floating Panel](https://zagjs.com/components/react/floating-panel).
## Anatomy

### Basic

```heex
<.floating_panel id="floating-panel-1" class="floating-panel">
  <:trigger class="button ui-size-sm">
    <span data-closed>Open panel</span>
    <span data-open>Close panel</span>
  </:trigger>
  <:title>Panel</:title>
  <:minimize_trigger>
    <.heroicon name="hero-arrow-down-left" class="icon" />
  </:minimize_trigger>
  <:maximize_trigger>
    <.heroicon name="hero-arrows-pointing-out" class="icon" />
  </:maximize_trigger>
  <:default_trigger>
    <.heroicon name="hero-rectangle-stack" class="icon" />
  </:default_trigger>
  <:close_trigger>
    <.heroicon name="hero-x-mark" class="icon" />
  </:close_trigger>
  <:content>
    <p>
      Congue molestie ipsum gravida a. Sed ac eros luctus, cursus turpis
      non, pellentesque elit. Pellentesque sagittis fermentum.
    </p>
  </:content>
</.floating_panel>
```

Required slots: `:trigger`, `:title`, `:close_trigger`, `:content`.

Set **`class`** on **`:trigger`** to style the outer trigger button (e.g. `button ui-size-sm`).

Use **`data-open`** and **`data-closed`** on elements inside `:trigger` to swap label when the panel is open vs closed (see default rules in `floating-panel.css`). You can also target **`[data-floating-panel-trigger][data-state="open"]`** / **`closed`** with your own selectors.

Optional slots: `:minimize_trigger`, `:maximize_trigger`, `:default_trigger`. Omit them to hide the minimize, maximize, and restore controls.

Set **`position={%Corex.Point{}}` or `position={%{x: n, y: n}}`** for a fixed initial Zag `Point` (**`data-default-position`** / **`defaultPosition`**). If **`position`** is set, it overrides anchor placement.

Set **`size={%{width:, height:}}`** for initial dimensions (**`data-default-size`** / Zag **`defaultSize`**). Use **`value_size`** for a current size (**`data-size`** / Zag **`size`**).

Optional **`positioning={%Corex.Positioning{}}`** sets **`data-position-*`** for the client hook. When **`position`** is omitted, the hook passes Zag **`getAnchorPosition`** from placement and boundary (e.g. **`placement: "bottom-start"`** and **`gutter: 16`** for a bottom corner). Do not rely on both **`position`** and **`positioning`** for the same panel; prefer **`position`** for explicit pixels, **`positioning`** for placement rules.

## API

Requires a stable `id` on `<.floating_panel>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_open/2`](#set_open/2) | Set open state (client) | `%Phoenix.LiveView.JS{}` |
| [`set_open/3`](#set_open/3) | Set open state (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.floating_panel>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_open_change="panel_open_changed"` | Open state changes | `%{"id" => id, "open" => boolean}` |
| `on_position_change="panel_position_changed"` | Position changes | `%{"id" => id, ...}` |
| `on_size_change="panel_size_changed"` | Size changes | `%{"id" => id, ...}` |
| `on_stage_change="panel_stage_changed"` | Stage changes | `%{"id" => id, ...}` |

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_open_change_client="panel-open-changed"` | Open state changes | `id`, `open` |
| `on_position_change_client="panel-position-changed"` | Position changes | `id`, ... |
| `on_size_change_client="panel-size-changed"` | Size changes | `id`, ... |
| `on_stage_change_client="panel-stage-changed"` | Stage changes | `id`, ... |

## Style

Use data attributes to target elements:

```css
[data-floating-panel-root] {}
[data-floating-panel-trigger] {}
[data-floating-panel-positioner] {}
[data-floating-panel-content] {}
[data-floating-panel-title] {}
[data-floating-panel-header] {}
[data-floating-panel-body] {}
[data-floating-panel-drag-trigger] {}
[data-floating-panel-resize-trigger] {}
[data-floating-panel-close-trigger] {}
[data-floating-panel-control] {}
[data-floating-panel-stage-trigger] {}
```

If you wish to use the default Corex styling, you can use the class `floating-panel` on the component.
This requires the `corex_design` dependency and `mix corex.design.build`; import the component css file.

```css
@import "../corex/corex.css";
```

You can then use modifiers

```heex
<.floating_panel id="floating-panel" class="floating-panel ui-accent ui-size-lg">
  <:trigger>
    <span data-closed>Closed</span>
    <span data-open>Open</span>
  </:trigger>
  <:title>Title</:title>
  <:close_trigger>Close</:close_trigger>
  <:content>Body</:content>
</.floating_panel>
```

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the trigger and panel body. Variant modifiers control trigger and panel surface treatment. Default is subtle; add `floating-panel ui-solid` for a filled trigger or panel.
