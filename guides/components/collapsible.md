# Collapsible

Collapsible panel for Phoenix LiveView. Behavior follows [Zag.js Collapsible](https://zagjs.com/components/react/collapsible).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.collapsible id="collapsible-1" class="collapsible">
  <:trigger>Toggle</:trigger>
  <:content>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </:content>
</.collapsible>
```

### With indicator

Optional **`:closed`** and **`:opened`** slots render after the trigger label. Use one chevron in **`:closed`** and default CSS rotates it when open.

```heex
<.collapsible id="collapsible-2" class="collapsible">
  <:trigger>Toggle</:trigger>
  <:closed>
    <.heroicon name="hero-chevron-right" />
  </:closed>
  <:content>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </:content>
</.collapsible>
```

### Custom slots

Use `:let={collapsible}` on slots to read `collapsible.open` and `collapsible.disabled`.

```heex
<.collapsible id="collapsible-3" class="collapsible">
  <:trigger :let={c}>
    {if c.open, do: "Collapse", else: "Expand"}
  </:trigger>
  <:closed>
    <.heroicon name="hero-chevron-down" />
  </:closed>
  <:opened>
    <.heroicon name="hero-chevron-up" />
  </:opened>
  <:content :let={_c}>
    Panel body with custom opened/closed adornments.
  </:content>
</.collapsible>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.collapsible>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_open/2`](#set_open/2) | Set open state (client) | `%Phoenix.LiveView.JS{}` |
| [`set_open/3`](#set_open/3) | Set open state (server) | `socket` |

<!-- tabs-open -->

### set_open

```heex
<.action phx-click={Corex.Collapsible.set_open("collapsible-api", true)} class="button ui-size-sm">
  Open
</.action>
<.collapsible id="collapsible-api" class="collapsible">
  <:trigger>Toggle</:trigger>
  <:closed>
    <.heroicon name="hero-chevron-right" />
  </:closed>
  <:content>Lorem ipsum dolor sit amet.</:content>
</.collapsible>
```

```elixir
def handle_event("open_collapsible", _, socket) do
  {:noreply, Corex.Collapsible.set_open(socket, "collapsible-api", true)}
end
```

<!-- tabs-close -->

## Events

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_open_change="collapsible_open_changed"` | Open state changes | `%{"id" => id, "open" => open}` |

<!-- tabs-open -->

### on_open_change

```heex
<.collapsible id="collapsible-5"
  class="collapsible"
  on_open_change="collapsible_open_changed"
>
  <:trigger>Toggle</:trigger>
  <:closed>
    <.heroicon name="hero-chevron-right" />
  </:closed>
  <:content>Lorem ipsum dolor sit amet.</:content>
</.collapsible>
```

```elixir
def handle_event("collapsible_open_changed", %{"id" => id, "open" => open}, socket) do
  {:noreply, assign(socket, :open, open)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_open_change_client="collapsible-open-changed"` | Open state changes | `id`, `open`, `previousOpen` |

<!-- tabs-open -->

### on_open_change_client

```heex
<.collapsible
  id="collapsible-events-client"
  class="collapsible"
  on_open_change_client="collapsible-open-changed"
>
  <:trigger>Toggle</:trigger>
  <:closed>
    <.heroicon name="hero-chevron-right" />
  </:closed>
  <:content>Lorem ipsum dolor sit amet.</:content>
</.collapsible>
```

```javascript
document.getElementById("collapsible-events-client")?.addEventListener("collapsible-open-changed", (e) => {
  console.log(e.detail);
});
```

<!-- tabs-close -->

## Patterns

<!-- tabs-open -->

### Async

```heex
<.async_result :let={panel} assign={@collapsible}>
  <:loading>
    <.collapsible_skeleton class="collapsible" />
  </:loading>
  <.collapsible id="collapsible" class="collapsible" open={panel.open}>
    <:trigger>Details</:trigger>
    <:closed>
      <.heroicon name="hero-chevron-right" />
    </:closed>
    <:content>{panel.body}</:content>
  </.collapsible>
</.async_result>
```

```elixir
socket =
  assign_async(socket, :collapsible, fn ->
    {:ok, %{collapsible: %{open: false, body: "Loaded after async."}}}
  end)
```

### Controlled

```heex
<.collapsible id="collapsible-2"
  class="collapsible"
  open={@open}
  on_open_change="patterns_collapsible_changed"
>
  <:trigger>Controlled</:trigger>
  <:closed>
    <.heroicon name="hero-chevron-right" />
  </:closed>
  <:content>LiveView owns open.</:content>
</.collapsible>
```

```elixir
def handle_event("patterns_collapsible_changed", %{"open" => open}, socket) do
  {:noreply, assign(socket, :open, open)}
end
```

<!-- tabs-close -->

## Style

Target parts with `data-{scope}-{part}`. Content exposes `--height`, `--collapsed-height`, and related CSS variables for height animations.

```css
[data-collapsible-root] {}
[data-collapsible-trigger] {}
[data-collapsible-content] {}
[data-collapsible-closed] {}
[data-collapsible-opened] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.collapsible>`). Combine axes, for example `collapsible ui-accent ui-size-lg` or `collapsible ui-info`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`), **Max height** (`ui-max-height-*` on the host; clamps content). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on triggers. Variant modifiers control surface treatment. Default open triggers use a neutral selected surface with semantic text ink; add `ui-solid` for a filled open trigger.

<!-- tabs-open -->

### Semantic

Palette variables for trigger ink and fill. Does not change open trigger treatment by itself.

| Modifier | Classes |
| -------- | ------- |
| Default | `collapsible ui-size-md` |
| Accent | `collapsible ui-size-md ui-accent` |
| Brand | `collapsible ui-size-md ui-brand` |
| Alert | `collapsible ui-size-md ui-alert` |
| Info | `collapsible ui-size-md ui-info` |
| Success | `collapsible ui-size-md ui-success` |

### Variant

Visual treatment of the trigger. Combine with a semantic modifier for palette-driven ink and fill.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `collapsible ui-size-md` or `collapsible ui-size-md ui-accent` |
| Solid | `collapsible ui-size-md ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `collapsible ui-size-sm` |
| MD | `collapsible ui-size-md` |
| LG | `collapsible ui-size-lg` |

### Max height

Opt-in clamp on content. Example: `collapsible ui-max-height-sm`.

<!-- tabs-close -->
