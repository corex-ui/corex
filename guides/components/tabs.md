# Tabs

Tabs for Phoenix LiveView. Behavior follows [Zag.js Tabs](https://zagjs.com/components/react/tabs).
## Anatomy

<!-- tabs-open -->

### Basic

You can use `Corex.Content.new/1` to create a list of content items.

The `value` for each item is optional and will be auto-generated if not provided.

You can specify `disabled` for each item.

```heex
<.tabs id="tabs-1"
  class="tabs"
  items={Corex.Content.new([
    [label: "Lorem", content: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique."],
    [label: "Duis", content: "Nullam eget vestibulum ligula, at interdum tellus."],
    [label: "Donec", content: "Congue molestie ipsum gravida a. Sed ac eros luctus."]
  ])}
/>
```

### With indicator

Set the boolean `indicator` attribute to render the single shared item indicator (Zag) after the tab triggers.

```heex
<.tabs id="tabs-2"
  class="tabs"
  indicator
  items={Corex.Content.new([
    [value: "lorem", label: "Lorem", content: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique."],
    [label: "Duis", content: "Nullam eget vestibulum ligula, at interdum tellus."],
    [value: "donec", label: "Donec", content: "Congue molestie ipsum gravida a. Sed ac eros luctus."]
  ])}
>
</.tabs>
```

### Custom

Use `:trigger` and `:content` together to fully customize how each item is rendered. Render icons or extras inside each `:trigger` slot. Use `:let={item}` on slots to access the item and its `data` (including `meta` for per-item customization). Use `tabs_indicator` once inside `tabs_list` when you need the shared indicator in compound mode.

```heex
<.tabs id="tabs-3"
  class="tabs"
  value="lorem"
  items={Corex.Content.new([
    [value: "lorem", label: "Lorem", content: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique.", meta: %{indicator: "hero-chevron-right"}],
    [label: "Duis", content: "Nullam eget vestibulum ligula, at interdum tellus.", meta: %{indicator: "hero-chevron-right"}],
    [value: "donec", label: "Donec", content: "Congue molestie ipsum gravida a. Sed ac eros luctus."]
  ])}
>
  <:trigger :let={item}>
    {item.label}
  </:trigger>
  <:content :let={item}>
    {item.content}
  </:content>
</.tabs>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.tabs>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set active tab (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set active tab (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.tabs>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="tabs_value_changed"` | Active tab changes | `%{"id" => id, "value" => value}` |
| `on_focus_change="tabs_focus_changed"` | Focused tab changes | `%{"id" => id, "value" => value}` |

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="tabs-value-changed"` | Active tab changes | `id`, `value` |
| `on_focus_change_client="tabs-focus-changed"` | Focused tab changes | `id`, `value` |

## Patterns

<!-- tabs-open -->

### Controlled

```heex
<.tabs id="tabs-6"
  value={@value}
  on_value_change="tabs_value_changed"
  class="tabs"
  items={
    Corex.Content.new([
      %{value: "lorem", label: "Lorem", content: "Consectetur adipiscing elit."},
      %{value: "duis", label: "Duis", content: "Nullam eget vestibulum ligula."}
    ])
  }
/>
```

```elixir
def handle_event("tabs_value_changed", %{"value" => value}, socket) do
  {:noreply, assign(socket, :value, value)}
end
```

### Async

```heex
<.async_result :let={tabs} assign={@tabs}>
  <:loading><.tabs_skeleton count={3} class="tabs" /></:loading>
  <:failed>Could not load tabs.</:failed>
  <.tabs id="tabs-7" class="tabs" items={tabs.items} value={tabs.value} />
</.async_result>
```

```elixir
socket =
  assign_async(socket, :tabs, fn ->
    {:ok,
     %{
       tabs: %{
         items:
           Corex.Content.new([
             %{value: "lorem", label: "Lorem", content: "Consectetur adipiscing elit."},
             %{value: "duis", label: "Duis", content: "Nullam eget vestibulum ligula."}
           ]),
         value: "duis"
       }
     }}
  end)
```

<!-- tabs-close -->

## Style

Use data attributes to target elements:

```css
[data-tabs-root] {}
[data-tabs-item] {}
[data-tabs-item-trigger] {}
[data-tabs-item-content] {}
[data-tabs-item-indicator] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.tabs>`). Combine axes, for example `tabs ui-accent ui-size-lg` or `tabs ui-info`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on triggers. Selected triggers always fill (`--ctl-fill`, or ink when no semantic role is set).

<!-- tabs-open -->

### Semantic

Palette variables for trigger ink and the filled selected state.

| Modifier | Classes |
| -------- | ------- |
| Default | `tabs` |
| Accent | `tabs ui-accent` |
| Brand | `tabs ui-brand` |
| Alert | `tabs ui-alert` |
| Info | `tabs ui-info` |
| Success | `tabs ui-success` |


### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `tabs ui-size-sm` |
| MD | `tabs ui-size-md` |
| LG | `tabs ui-size-lg` |
| XL | `tabs ui-size-xl` |

<!-- tabs-close -->
