# Radio Group

Radio group for Phoenix LiveView forms. Behavior follows [Zag.js Radio Group](https://zagjs.com/components/react/radio-group).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.radio_group id="radio-group"
  name="rg-minimal"
  class="radio-group"
  items={[
    %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
    %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
    %{value: "donec", label: "Donec condimentum ex mi"}
  ]}
>
  <:label>Choose one</:label>
</.radio_group>
```

### With indicator

```heex
<.radio_group id="radio-group-2"
  name="rg-indicator"
  class="radio-group"
  items={[
    %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
    %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
    %{value: "donec", label: "Donec condimentum ex mi"}
  ]}
>
  <:label>Choose one</:label>
  <:item_control><.heroicon name="hero-check" class="data-checked" /></:item_control>
</.radio_group>
```

### Invalid

```heex
<.radio_group id="radio-group-3"
  name="rg-invalid"
  class="radio-group"
  invalid
  errors={["Required"]}
  items={[
    %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
    %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
    %{value: "donec", label: "Donec condimentum ex mi"}
  ]}
>
  <:label>Choose one</:label>
  <:item_control><.heroicon name="hero-check" class="data-checked" /></:item_control>
  <:error :let={msg}>
    <.heroicon name="hero-exclamation-circle" class="icon" />
    {msg}
  </:error>
</.radio_group>
```

### Read-only

```heex
<.radio_group id="radio-group-4"
  name="rg-readonly"
  class="radio-group"
  read_only
  value="lorem"
  items={[
    %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
    %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
    %{value: "donec", label: "Donec condimentum ex mi"}
  ]}
>
  <:label>Choose one</:label>
  <:item_control><.heroicon name="hero-check" class="data-checked" /></:item_control>
</.radio_group>
```

<!-- tabs-close -->

Items can be `{value, label}` tuples or maps with `:value`, `:label`, and optional `:disabled`, `:invalid`.

## Events

Pick an event name and pass it to `on_*` on `<.radio_group>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="radio_group_changed"` | Selected value changes | `%{"id" => id, "value" => value}` |

<!-- tabs-open -->

### on_value_change

```heex
<.radio_group id="radio-group-6"
  name="rg-events"
  class="radio-group"
  on_value_change="radio_group_changed"
  items={[
    %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
    %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
    %{value: "donec", label: "Donec condimentum ex mi"}
  ]}
>
  <:label>Choose one</:label>
  <:item_control><.heroicon name="hero-check" class="data-checked" /></:item_control>
</.radio_group>
```

```elixir
def handle_event("radio_group_changed", %{"id" => _id, "value" => value}, socket) do
  {:noreply, assign(socket, :choice, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="radio-group-changed"` | Selected value changes | `id`, `value` |

<!-- tabs-open -->

### on_value_change_client

```heex
<.radio_group
  id="radio-group-events-client"
  name="rg-events-client"
  class="radio-group"
  on_value_change_client="radio-group-changed"
  items={[
    %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
    %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
    %{value: "donec", label: "Donec condimentum ex mi"}
  ]}
>
  <:label>Choose one</:label>
  <:item_control><.heroicon name="hero-check" class="data-checked" /></:item_control>
</.radio_group>
```

```javascript
const el = document.getElementById("radio-group-events-client");
el?.addEventListener("radio-group-changed", (event) => console.log(event.detail));
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.radio_group>`. Imperative helpers set the selected value.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set value (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set value (server) | `socket` |
| [`clear_value/1`](#clear_value/1) | Clear selection (client) | `%Phoenix.LiveView.JS{}` |
| [`clear_value/2`](#clear_value/2) | Clear selection (server) | `socket` |
| [`focus/1`](#focus/1) | Focus the group (client) | `%Phoenix.LiveView.JS{}` |
| [`focus/2`](#focus/2) | Focus the group (server) | `socket` |
| [`value/1`](#value/1) | Read current value (client) | `%Phoenix.LiveView.JS{}` |
| [`value/2`](#value/2) | Read current value (client, options) | `%Phoenix.LiveView.JS{}` |
| [`value/3`](#value/3) | Read current value (server) | `socket` |

<!-- tabs-open -->

### set_value

```heex
<.action phx-click={Corex.RadioGroup.set_value("radio-group-api-server", "duis")} class="button ui-size-sm">
  Set Duis
</.action>
<.radio_group
  id="radio-group-api-server"
  name="rg-api-server"
  class="radio-group"
  value="lorem"
  items={[
    %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
    %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
    %{value: "donec", label: "Donec condimentum ex mi"}
  ]}
>
  <:label>Pick</:label>
  <:item_control><.heroicon name="hero-check" class="data-checked" /></:item_control>
</.radio_group>
```

<!-- tabs-close -->

## Patterns

<!-- tabs-open -->

### Controlled

For server-owned selection, bind `value` and handle `on_value_change` in LiveView.

```heex
<.radio_group
  id="radio-group-api-controlled"
  name="rg-controlled"
  class="radio-group"
  value={@api_controlled_value}
  on_value_change="radio_group_api_controlled"
  items={[
    %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
    %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
    %{value: "donec", label: "Donec condimentum ex mi"}
  ]}
>
  <:label>Pick</:label>
  <:item_control><.heroicon name="hero-check" class="data-checked" /></:item_control>
</.radio_group>
```

```elixir
def handle_event("radio_group_api_controlled", %{"value" => v}, socket) do
  {:noreply, assign(socket, :api_controlled_value, v)}
end
```

### Dynamic items

Grow or shrink options at runtime by updating a list assign and passing it as `items`. Radio group items are rebuilt from props after morph (not a LiveView stream consumer); use `Phoenix.LiveView.stream/3` only with components that render `@streams.*` (for example `data_table`).

```heex
<.radio_group id="radio-group"
  name="dynamic-rg"
  class="radio-group"
  items={@items}
  value={@value}
  on_value_change="radio_group_value_changed"
>
  <:label>Choose one</:label>
  <:item_control><.heroicon name="hero-check" class="data-checked" /></:item_control>
</.radio_group>
```

<!-- tabs-close -->

## Form

Use `field={@form[:choice]}` inside `<.form>` so the hidden input name and validation align with Phoenix forms. Pass `invalid` only when you want invalid styling.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

```heex
<.form for={@form} phx-change="validate">
  <.radio_group
    field={@form[:choice]}
    class="radio-group"
    items={[
      %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
      %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
      %{value: "donec", label: "Donec condimentum ex mi"}
    ]}
  >
    <:label>Choose one</:label>
    <:item_control><.heroicon name="hero-check" class="data-checked" /></:item_control>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.radio_group>
</.form>
```

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `radio-group.css`, then set `class="radio-group"` on `<.radio_group>`.

```css
[data-radio-group-root] {}
[data-radio-group-label] {}
[data-radio-group-item] {}
[data-radio-group-item-text] {}
[data-radio-group-item-control] {}
[data-radio-group-item-hidden-input] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.radio_group>`). Combine axes, for example `radio-group ui-accent ui-size-lg`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set the checked item-control fill and indicator ink. Unchecked stays a neutral circle; checked uses the semantic fill with on-color ink. Radio group has no variant axis.

<!-- tabs-open -->

### Semantic

Palette for the checked item-control fill and indicator ink.

| Modifier | Classes |
| -------- | ------- |
| Default | `radio-group` |
| Accent | `radio-group ui-accent` |
| Brand | `radio-group ui-brand` |
| Alert | `radio-group ui-alert` |
| Info | `radio-group ui-info` |
| Success | `radio-group ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `radio-group ui-size-sm` |
| MD | `radio-group ui-size-md` |
| LG | `radio-group ui-size-lg` |
| XL | `radio-group ui-size-xl` |

<!-- tabs-close -->
