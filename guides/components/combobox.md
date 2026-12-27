# Combobox

Searchable combobox for Phoenix LiveView forms. Behavior follows [Zag.js Combobox](https://zagjs.com/components/react/combobox).
Pass options with `Corex.List.new/1`. With `redirect`, use per-item `:to`, `:redirect` (`:href` | `:patch` | `:navigate` | `false`), and `:new_tab`; Zag runs single-select when `redirect` is true.

## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.combobox id="combobox"
      class="combobox"
      translation={%Corex.Combobox.Translation{placeholder: "Select a country", empty: "No results"}}
      items={Corex.List.new([
        %{label: "France", value: "fra"},
        %{label: "Belgium", value: "bel"},
        %{label: "Germany", value: "deu"},
        %{label: "Netherlands", value: "nld"},
        %{label: "Switzerland", value: "che"},
        %{label: "Austria", value: "aut"}
      ])}
    >
      <:trigger>
        <.heroicon name="hero-chevron-down" />
      </:trigger>
    </.combobox>
```

### Grouped

```heex
<.combobox id="combobox-2"
      class="combobox"
      translation={%Corex.Combobox.Translation{placeholder: "Select a country", empty: "No results"}}
      items={Corex.List.new([
        %{label: "France", value: "fra", group: "Europe"},
        %{label: "Belgium", value: "bel", group: "Europe"},
        %{label: "Germany", value: "deu", group: "Europe"},
        %{label: "Netherlands", value: "nld", group: "Europe"},
        %{label: "Switzerland", value: "che", group: "Europe"},
        %{label: "Austria", value: "aut", group: "Europe"},
        %{label: "Japan", value: "jpn", group: "Asia"},
        %{label: "China", value: "chn", group: "Asia"},
        %{label: "South Korea", value: "kor", group: "Asia"},
        %{label: "Thailand", value: "tha", group: "Asia"},
        %{label: "USA", value: "usa", group: "North America"},
        %{label: "Canada", value: "can", group: "North America"},
        %{label: "Mexico", value: "mex", group: "North America"}
      ])}
    >
      <:trigger>
        <.heroicon name="hero-chevron-down" />
      </:trigger>
    </.combobox>
```

### Extended

This example requires the installation of [Flagpack](https://hex.pm/packages/flagpack) to display the use of custom item rendering.

```heex
  <.combobox id="combobox-3"
      class="combobox"
      translation={%Corex.Combobox.Translation{placeholder: "Select a country", empty: "No results"}}
      items={Corex.List.new([
        %{label: "France", value: "fra"},
        %{label: "Belgium", value: "bel"},
        %{label: "Germany", value: "deu"},
        %{label: "Netherlands", value: "nld"},
        %{label: "Switzerland", value: "che"},
        %{label: "Austria", value: "aut"}
      ])}
    >
      <:item :let={item}>
        <% Code.ensure_loaded!(Flagpack) %>
        <Flagpack.flag name={String.to_existing_atom(to_string(item.value))} />
        {item.label}
      </:item>
      <:trigger>
        <.heroicon name="hero-chevron-down" />
      </:trigger>
      <:clear_trigger>
        <.heroicon name="hero-backspace" />
      </:clear_trigger>
      <:item_indicator>
        <.heroicon name="hero-check" />
      </:item_indicator>
    </.combobox>
```

### Extended Grouped

This example requires the installation of [Flagpack](https://hex.pm/packages/flagpack) to display the use of custom item rendering.

```heex
<.combobox id="combobox-4"
      class="combobox"
      translation={%Corex.Combobox.Translation{placeholder: "Select a country", empty: "No results"}}
      items={Corex.List.new([
        %{label: "France", value: "fra", group: "Europe"},
        %{label: "Belgium", value: "bel", group: "Europe"},
        %{label: "Germany", value: "deu", group: "Europe"},
        %{label: "Japan", value: "jpn", group: "Asia"},
        %{label: "China", value: "chn", group: "Asia"},
        %{label: "South Korea", value: "kor", group: "Asia"}
      ])}
    >
      <:item :let={item}>
        <% Code.ensure_loaded!(Flagpack) %>
        <Flagpack.flag name={String.to_existing_atom(to_string(item.value))} />
        {item.label}
      </:item>
      <:trigger>
        <.heroicon name="hero-chevron-down" />
      </:trigger>
      <:clear_trigger>
        <.heroicon name="hero-backspace" />
      </:clear_trigger>
      <:item_indicator>
        <.heroicon name="hero-check" />
      </:item_indicator>
    </.combobox>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.combobox>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set selection (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set selection (server) | `socket` |
| [`set_open/2`](#set_open/2) | Open or close menu (client) | `%Phoenix.LiveView.JS{}` |
| [`set_open/3`](#set_open/3) | Open or close menu (server) | `socket` |

```heex
<.action phx-click={Corex.Combobox.set_value("combobox-api", ["fra"])} class="button ui-size-sm">France</.action>
```

## Events

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="combobox_value_changed"` | Selection changes | `%{"id" => id, "value" => values, "items" => items}` |
| `on_open_change="combobox_open_changed"` | Menu open state changes | `%{"id" => id, "open" => open, "reason" => reason, "value" => values}` |
| `on_input_value_change="combobox_search"` | Input text changes (server filter) | `%{"id" => id, "value" => string, "reason" => reason}` |
| `on_highlight_change="combobox_highlight_changed"` | Highlighted option changes | `%{"id" => id, "highlightedValue" => value}` |
| `on_select="combobox_selected"` | Item picked | `%{"id" => id, "value" => values, "itemValue" => item}` |

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="combobox-value-changed"` | Selection changes | `id`, `value`, `items` |
| `on_open_change_client="combobox-open-changed"` | Menu open state changes | `id`, `open`, `reason`, `value` |
| `on_input_value_change_client="combobox-input-changed"` | Input text changes | `id`, `value`, `reason` |
| `on_highlight_change_client="combobox-highlight-changed"` | Highlighted option changes | `id`, `highlightedValue` |
| `on_select_client="combobox-selected"` | Item picked | `id`, `value`, `itemValue` |

## Patterns

### Server-side filtering

Disable client filtering with `filter={false}` and use `on_input_value_change` to filter on the server. This example uses a local list; replace with a database query for real apps.

```heex
defmodule MyAppWeb.CountryCombobox do
  use MyAppWeb, :live_view

  @items [
    %{value: "fra", label: "France"},
    %{value: "bel", label: "Belgium"},
    %{value: "deu", label: "Germany"},
    %{value: "usa", label: "USA"},
    %{value: "jpn", label: "Japan"}
  ]

  def mount(_params, _session, socket) do
    {:ok, assign(socket, items: [])}
  end

  def handle_event("search", %{"value" => value, "reason" => "input-change"}, socket) do
    filtered =
      if byte_size(value) < 1 do
        []
      else
        term = String.downcase(value)
        Enum.filter(@items, fn item ->
          String.contains?(String.downcase(item.label), term)
        end)
      end

    {:noreply, assign(socket, items: filtered)}
  end

  def render(assigns) do
    ~H"""
    <.combobox id="combobox-6"
      items={@items}
      filter={false}
      on_input_value_change="search"
    >
      <:trigger><.heroicon name="hero-chevron-down" /></:trigger>
    </.combobox>
    """
  end
end
```

## Style

Target parts with `data-{scope}-{part}`:

```css
[data-combobox-root] {}
[data-combobox-control] {}
[data-combobox-input] {}
[data-combobox-trigger] {}
[data-combobox-clear-trigger] {}
[data-combobox-content] {}
[data-combobox-empty] {}
[data-combobox-item-group] {}
[data-combobox-item-group-label] {}
[data-combobox-item] {}
[data-combobox-item-text] {}
[data-combobox-item-indicator] {}
```

If you wish to use the default Corex styling, you can use the class `combobox` on the component.
This requires the `corex_design` dependency and `mix corex.design.build`; import the component css file.

```css
@import "../corex/corex.css";
```

You can then use modifiers

```heex
<.combobox id="combobox" class="combobox ui-accent ui-size-lg" items={Corex.List.new([])}>
  <:empty>No results</:empty>
  <:trigger>
    <.heroicon name="hero-chevron-down" />
  </:trigger>
</.combobox>
```

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`), **Max height** (`ui-max-height-*` on the host; clamps content). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the input and triggers. Variant modifiers control field surface treatment. Default is subtle; add `combobox ui-solid` for a filled control.

<!-- tabs-open -->

### Semantic

Palette variables for combobox ink and fill. Does not change surface treatment by itself.

| Modifier | Classes |
| -------- | ------- |
| Default | `combobox` |
| Accent | `combobox ui-accent` |
| Brand | `combobox ui-brand` |
| Alert | `combobox ui-alert` |
| Info | `combobox ui-info` |
| Success | `combobox ui-success` |

### Variant

Visual treatment of the input and trigger surfaces. Combine with a semantic modifier for palette-driven ink and fill.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `combobox` or `combobox ui-accent` |
| Solid | `combobox ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `combobox ui-size-sm` |
| MD | `combobox ui-size-md` |
| LG | `combobox ui-size-lg` |
| XL | `combobox ui-size-xl` |

### Max height

Overrides the default content max-height. Example: `combobox ui-max-height-sm`.

<!-- tabs-close -->

## Form

Use `field={f[:key]}` with a form built from an Ecto changeset. Set the form `id` in `to_form/2` and use `<.form for={@form}>`. See [Select](`Corex.Select`) **Form** for full controller and LiveView examples.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

### Localization

Pass `translation={%Corex.Combobox.Translation{}}` for partial overrides. See [`Corex.Combobox.Translation`](`Corex.Combobox.Translation`) for defaults.
