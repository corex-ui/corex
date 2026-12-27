# Toggle Group

Toggle group for Phoenix LiveView. Behavior follows [Zag.js Toggle Group](https://zagjs.com/components/react/toggle-group).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.toggle_group id="toggle-group-1" class="toggle-group">
  <:item value="lorem">Lorem</:item>
  <:item value="duis">Duis</:item>
  <:item value="donec">Donec</:item>
</.toggle_group>
```

### With indicator

```heex
<.toggle_group id="toggle-group-2" class="toggle-group">
  <:item value="bold">
    <.heroicon name="hero-bold" />
    Bold
  </:item>
</.toggle_group>

<.toggle_group id="toggle-group-3" class="toggle-group">
  <:item value="bold" aria_label="Bold">
    <.heroicon name="hero-bold" />
    <span class="sr-only">Bold</span>
  </:item>
</.toggle_group>
```

### Single selection

Set `multiple={false}` so only one item can be selected at a time.

```heex
<.toggle_group id="toggle-group-4"
  class="toggle-group"
  multiple={false}
  value={["duis"]}
>
  <:item value="lorem">Lorem</:item>
  <:item value="duis">Duis</:item>
  <:item value="donec">Donec</:item>
</.toggle_group>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.toggle_group>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set selected values (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set selected values (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.toggle_group>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="toggle_group_changed"` | Selected values change | `%{"id" => id, "value" => values}` — list of selected item `value` strings |

<!-- tabs-open -->

### on_value_change

```heex
<.toggle_group id="toggle-group-7"
  class="toggle-group"
  on_value_change="toggle_group_changed"
  multiple
>
  <:item value="lorem">Lorem</:item>
  <:item value="duis">Duis</:item>
  <:item value="donec">Donec</:item>
</.toggle_group>
```

```elixir
def handle_event("toggle_group_changed", %{"id" => id, "value" => value}, socket) do
  {:noreply, assign(socket, :toggle_group_value, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="toggle-group-changed"` | Selected values change | `id`, `value` |

<!-- tabs-open -->

### on_value_change_client

```heex
<.toggle_group
  id="toggle-group-events-client"
  class="toggle-group"
  on_value_change_client="toggle-group-changed"
  multiple
>
  <:item value="lorem">Lorem</:item>
  <:item value="duis">Duis</:item>
  <:item value="donec">Donec</:item>
</.toggle_group>
```

```javascript
const el = document.getElementById("toggle-group-events-client");
el?.addEventListener("toggle-group-changed", (event) => console.log(event.detail));
```

<!-- tabs-close -->

## Patterns

<!-- tabs-open -->

### Controlled

For server-owned selection, bind `value` and handle `on_value_change` in LiveView.

```heex
<.toggle_group id="toggle-group"
  class="toggle-group"
  value={@value}
  multiple
  on_value_change="toggle_group_pattern"
>
  <:item value="lorem">Lorem</:item>
  <:item value="duis">Duis</:item>
  <:item value="donec">Donec</:item>
</.toggle_group>
```

```elixir
def mount(_params, _session, socket) do
  {:ok, assign(socket, :value, ["lorem"])}
end

def handle_event("toggle_group_pattern", %{"value" => v}, socket) do
  {:noreply, assign(socket, :value, v || [])}
end
```

<!-- tabs-close -->

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `toggle-group.css`, then set `class="toggle-group"` on `<.toggle_group>`.

```css
[data-toggle-group-root] {}
[data-toggle-group-item] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.toggle_group>`). Combine axes, for example `toggle-group ui-accent ui-size-lg`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables for the filled selected state. Idle items stay neutral. Selected items always fill.

<!-- tabs-open -->

### Semantic

Palette variables for the filled selected state.

| Modifier | Classes |
| -------- | ------- |
| Default | `toggle-group` |
| Accent | `toggle-group ui-accent` |
| Brand | `toggle-group ui-brand` |
| Alert | `toggle-group ui-alert` |
| Info | `toggle-group ui-info` |
| Success | `toggle-group ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `toggle-group ui-size-sm` |
| MD | `toggle-group ui-size-md` |
| LG | `toggle-group ui-size-lg` |
| XL | `toggle-group ui-size-xl` |

### Rounded

| Modifier | Classes |
| -------- | ------- |
| None | `toggle-group ui-rounded-none` |
| SM | `toggle-group ui-rounded-sm` |
| MD | `toggle-group ui-rounded-md` |
| LG | `toggle-group ui-rounded-lg` |
| XL | `toggle-group ui-rounded-xl` |
| Full | `toggle-group ui-rounded-full` |

<!-- tabs-close -->
