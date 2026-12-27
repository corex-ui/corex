# Listbox

Listbox for Phoenix LiveView forms. Behavior follows [Zag.js Listbox](https://zagjs.com/components/react/listbox).
Pass `items={Corex.List.new([...])}`. With `redirect`, use per-item `:to` and `:redirect` (`:href` | `:patch` | `:navigate` | `false`); Zag runs single-select when `redirect` is true.

## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.listbox id="listbox-1" class="listbox" items={
  Corex.List.new([
    %{label: "France", value: "fra"},
    %{label: "Belgium", value: "bel"},
    %{label: "Germany", value: "deu"},
    %{label: "Netherlands", value: "nld"},
    %{label: "Switzerland", value: "che"},
    %{label: "Austria", value: "aut"}
  ])
}>
  <:label>Choose a country</:label>
</.listbox>
```

### With indicator

```heex
<.listbox id="listbox-2" class="listbox" items={
  Corex.List.new([
    %{label: "France", value: "fra"},
    %{label: "Belgium", value: "bel"},
    %{label: "Germany", value: "deu"},
    %{label: "Netherlands", value: "nld"},
    %{label: "Switzerland", value: "che"},
    %{label: "Austria", value: "aut"}
  ])
}>
  <:label>Choose a country</:label>
  <:item_indicator><.heroicon name="hero-check" /></:item_indicator>
</.listbox>
```

### Grouped

```heex
<.listbox id="listbox-3" class="listbox" items={
  Corex.List.new([
    %{label: "France", value: "fra", group: "Europe"},
    %{label: "Belgium", value: "bel", group: "Europe"},
    %{label: "Germany", value: "deu", group: "Europe"},
    %{label: "Japan", value: "jpn", group: "Asia"},
    %{label: "China", value: "chn", group: "Asia"},
    %{label: "USA", value: "usa", group: "North America"}
  ])
}>
  <:label>Choose a country</:label>
  <:item_indicator><.heroicon name="hero-check" /></:item_indicator>
</.listbox>
```

### Custom item slot

Requires [Flagpack](https://hex.pm/packages/flagpack). Use `:item` with `:let={%{item: entry}}`.

```heex
<.listbox id="listbox-4" class="listbox" items={
  Corex.List.new([
    %{label: "France", value: "fra"},
    %{label: "Belgium", value: "bel"},
    %{label: "Germany", value: "deu"},
    %{label: "Netherlands", value: "nld"},
    %{label: "Switzerland", value: "che"},
    %{label: "Austria", value: "aut"}
  ])
}>
  <:label>Country of residence</:label>
  <:item :let={%{item: entry}}>
    <% Code.ensure_loaded!(Flagpack) %>
    <Flagpack.flag name={String.to_existing_atom(to_string(entry.value))} />
    {entry.label}
  </:item>
  <:item_indicator><.heroicon name="hero-check" /></:item_indicator>
</.listbox>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.listbox>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set selection (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set selection (server) | `socket` |
| [`value/1`](#value/1) | Read selection (client) | `%Phoenix.LiveView.JS{}` |
| [`value/2`](#value/2) | Read selection (client, opts) | `%Phoenix.LiveView.JS{}` |
| [`value/3`](#value/3) | Read selection (server) | `socket` |
| [`value/4`](#value/4) | Read selection (server, opts) | `socket` |

<!-- tabs-open -->

### set_value

```heex
<.action phx-click={Corex.Listbox.set_value("listbox-api-sv-client", ["bel"])} class="button ui-size-sm">
  Belgium
</.action>
<.listbox id="listbox-api-sv-client" class="listbox" items={
  Corex.List.new([
    %{label: "France", value: "fra"},
    %{label: "Belgium", value: "bel"},
    %{label: "Germany", value: "deu"}
  ])
}>
  <:label>Choose a country</:label>
  <:item_indicator><.heroicon name="hero-check" /></:item_indicator>
</.listbox>
```

```elixir
def handle_event("set_value", _params, socket) do
  {:noreply, Corex.Listbox.set_value(socket, "listbox-api-sv-server", ["bel"])}
end
```

### value

```heex
<.action phx-click={Corex.Listbox.value("listbox-api-val-client")} class="button ui-size-sm">
  Read selection
</.action>
```

```elixir
def handle_event("listbox_api_value_server", _params, socket) do
  {:noreply, Corex.Listbox.value(socket, "listbox-api-val-server")}
end
```

<!-- tabs-close -->

## Events

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="listbox_value_changed"` | Selection changes | `%{"id" => id, "value" => values}` — list of selected value strings |

<!-- tabs-open -->

### on_value_change

```heex
<.listbox id="listbox-6"
  class="listbox"
  items={
    Corex.List.new([
      %{label: "France", value: "fra"},
      %{label: "Belgium", value: "bel"},
      %{label: "Germany", value: "deu"}
    ])
  }
  on_value_change="listbox_value_changed"
>
  <:label>Choose a country</:label>
  <:item_indicator><.heroicon name="hero-check" /></:item_indicator>
</.listbox>
```

```elixir
def handle_event("listbox_value_changed", %{"id" => id, "value" => value}, socket) do
  {:noreply, assign(socket, :selected, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="listbox-value-changed"` | Selection changes | `id`, `value`, `items` |

<!-- tabs-open -->

### on_value_change_client

```heex
<.listbox
  id="listbox-events-client"
  class="listbox"
  items={
    Corex.List.new([
      %{label: "France", value: "fra"},
      %{label: "Belgium", value: "bel"},
      %{label: "Germany", value: "deu"}
    ])
  }
  on_value_change_client="listbox-value-changed"
>
  <:label>Choose a country</:label>
  <:item_indicator><.heroicon name="hero-check" /></:item_indicator>
</.listbox>
```

```javascript
document.getElementById("listbox-events-client")?.addEventListener("listbox-value-changed", (event) => {
  console.log(event.detail);
});
```

<!-- tabs-close -->

## Patterns

<!-- tabs-open -->

### Dynamic items

Grow or shrink options at runtime by updating a list assign and passing `Corex.List.new(@items)` as `items`. Listbox options are rebuilt from props after morph (not a LiveView stream consumer); use `Phoenix.LiveView.stream/3` only with components that render `@streams.*` (for example `data_table`).

```elixir
defmodule MyAppWeb.ListboxDynamicLive do
  use MyAppWeb, :live_view

  def mount(_params, _session, socket) do
    initial = [
      %{value: "1", label: "Apple"},
      %{value: "2", label: "Banana"},
      %{value: "3", label: "Cherry"}
    ]

    {:ok, socket |> assign(:items, initial) |> assign(:next_id, 4)}
  end

  def handle_event("add_item", _params, socket) do
    id = to_string(socket.assigns.next_id)
    item = %{value: id, label: "Item " <> id}

    {:noreply,
     socket
     |> assign(:items, socket.assigns.items ++ [item])
     |> assign(:next_id, socket.assigns.next_id + 1)}
  end

  def render(assigns) do
    ~H"""
    <.listbox id="patterns-dynamic" class="listbox" items={Corex.List.new(@items)}>
      <:label>Choose an item</:label>
      <:empty>No items</:empty>
      <:item_indicator><.heroicon name="hero-check" /></:item_indicator>
    </.listbox>
    """
  end
end
```

### Controlled

```heex
<.listbox id="listbox"
  class="listbox"
  value={@value}
  on_value_change="listbox_controlled_changed"
  items={
    Corex.List.new([
      %{label: "France", value: "fra"},
      %{label: "Belgium", value: "bel"},
      %{label: "Germany", value: "deu"}
    ])
  }
>
  <:label>Choose a country</:label>
  <:item_indicator><.heroicon name="hero-check" /></:item_indicator>
</.listbox>
```

```elixir
def handle_event("listbox_controlled_changed", %{"value" => value}, socket) do
  {:noreply, assign(socket, :value, value)}
end
```

<!-- tabs-close -->

## Style

Import `listbox.css` and stack modifiers on the host (`class` on `<.listbox>`). Use Tailwind `max-w-*` on the root for width caps.

```css
@import "../corex/corex.css";
```

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`), **Max height** (`ui-max-height-*` on the host; clamps content). See the [modifier guide](modifiers.html).

Variant modifiers control unselected item surface treatment. Selected items keep semantic fill. Default is subtle; add `listbox ui-solid` for filled rows.

<!-- tabs-open -->

### Semantic

| Modifier | Classes |
| -------- | ------- |
| Default | `listbox` |
| Accent | `listbox ui-accent` |
| Brand | `listbox ui-brand` |
| Alert | `listbox ui-alert` |
| Info | `listbox ui-info` |
| Success | `listbox ui-success` |

### Variant

Visual treatment of unselected items.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `listbox` or `listbox ui-accent` |
| Solid | `listbox ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `listbox ui-size-sm` |
| MD | `listbox ui-size-md` |
| LG | `listbox ui-size-lg` |
| XL | `listbox ui-size-xl` |

### Max height

Opt-in clamp on the list content. Example: `listbox ui-max-height-sm`.

<!-- tabs-close -->
