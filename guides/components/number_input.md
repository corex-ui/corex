# Number Input

Number input for Phoenix LiveView forms. Behavior follows [Zag.js Number Input](https://zagjs.com/components/react/number-input).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.number_input id="number-input" class="number-input">
  <:label>Quantity</:label>
  <:decrement_trigger><.heroicon name="hero-chevron-down" class="icon" /></:decrement_trigger>
  <:increment_trigger><.heroicon name="hero-chevron-up" class="icon" /></:increment_trigger>
</.number_input>
```

### Min, max, step

```heex
<.number_input id="number-input-2"
  class="number-input"
  min={0.0}
  max={100.0}
  step={5.0}
  value="10"
>
  <:label>Amount</:label>
  <:decrement_trigger><.heroicon name="hero-chevron-down" class="icon" /></:decrement_trigger>
  <:increment_trigger><.heroicon name="hero-chevron-up" class="icon" /></:increment_trigger>
</.number_input>
```

`min`, `max`, and `step` are floats. Use `step` for granularity: `step={1}` for whole-number steps (display omits `.0`), `step={0.01}` for two decimal places. The visible value is formatted on the server to match Zag after hydration.

<!-- tabs-close -->

Slots `:decrement_trigger` and `:increment_trigger` are optional (provide both or neither). Prefer a `:label` slot; without one the input uses a default `aria-label` from `translation.input`.

## API

Requires a stable `id` on `<.number_input>`. For forms, use `field`; use the API for imperative updates and reading machine state.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set value (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set value (server) | `socket` |
| [`clear_value/1`](#clear_value/1) | Clear value (client) | `%Phoenix.LiveView.JS{}` |
| [`clear_value/2`](#clear_value/2) | Clear value (server) | `socket` |
| [`increment/1`](#increment/1) | Increment by step (client) | `%Phoenix.LiveView.JS{}` |
| [`increment/2`](#increment/2) | Increment by step (server) | `socket` |
| [`decrement/1`](#decrement/1) | Decrement by step (client) | `%Phoenix.LiveView.JS{}` |
| [`decrement/2`](#decrement/2) | Decrement by step (server) | `socket` |
| [`set_to_min/1`](#set_to_min/1) | Set to `min` (client) | `%Phoenix.LiveView.JS{}` |
| [`set_to_min/2`](#set_to_min/2) | Set to `min` (server) | `socket` |
| [`set_to_max/1`](#set_to_max/1) | Set to `max` (client) | `%Phoenix.LiveView.JS{}` |
| [`set_to_max/2`](#set_to_max/2) | Set to `max` (server) | `socket` |
| [`focus/1`](#focus/1) | Focus input (client) | `%Phoenix.LiveView.JS{}` |
| [`focus/2`](#focus/2) | Focus input (server) | `socket` |
| [`state/1`](#state/1) | Read machine state (client) | `%Phoenix.LiveView.JS{}` |
| [`state/2`](#state/2) | Read machine state (client, opts) | `%Phoenix.LiveView.JS{}` |
| [`state/3`](#state/3) | Read machine state (server) | `socket` |

### Machine state (`state/2`, `state/3`)

Replies with `corex:number-input:state-response` (server) or `corex:number-input:state` on the host (client). Payload includes Zag machine fields:

| Field | Type | Meaning |
| ----- | ---- | ------- |
| `focused` | boolean | Input is focused |
| `invalid` | boolean | Input is invalid |
| `empty` | boolean | Value is empty |
| `value` | string | Formatted value |
| `valueAsNumber` | number | Numeric value |

## Events

Pick an event name and pass it to `on_*` on `<.number_input>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="number_input_changed"` | Value changes | `%{"id" => id, "value" => string, "valueAsNumber" => number}` |

<!-- tabs-open -->

### on_value_change

```heex
<.number_input id="number-input-5"
  class="number-input"
  on_value_change="number_input_changed"
>
  <:label>Quantity</:label>
  <:decrement_trigger><.heroicon name="hero-chevron-down" class="icon" /></:decrement_trigger>
  <:increment_trigger><.heroicon name="hero-chevron-up" class="icon" /></:increment_trigger>
</.number_input>
```

```elixir
def handle_event("number_input_changed", %{"id" => _id, "value" => value}, socket) do
  {:noreply, assign(socket, :quantity, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="number-input-changed"` | Value changes | `id`, `value`, `valueAsNumber` |

## Patterns

Pass `value` for the initial number on mount. The machine owns updates after that unless you use [`set_value/2`](#set_value/2) or form `field`.

## Form

Use `field={f[:value]}` inside `<.form>`. With a form field, increment and decrement stay local; the hidden input updates for submit.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

```heex
<.form for={@form} phx-change="validate">
  <.number_input field={@form[:value]} class="number-input">
    <:label>Quantity</:label>
    <:decrement_trigger><.heroicon name="hero-chevron-down" class="icon" /></:decrement_trigger>
    <:increment_trigger><.heroicon name="hero-chevron-up" class="icon" /></:increment_trigger>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.number_input>
</.form>
```

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `number-input.css`, then set `class="number-input"` on `<.number_input>`.

```css
[data-number-input-root] {}
[data-number-input-control] {}
[data-number-input-input] {}
[data-number-input-trigger-group] {}
[data-number-input-decrement-trigger] {}
[data-number-input-increment-trigger] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.number_input>`). Combine axes, for example `number-input ui-accent ui-size-lg` or `number-input ui-info`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables for focus and accent ink on the field and stepper triggers. The input surface stays the shared `ui-input` treatment. Number input has no variant axis.

<!-- tabs-open -->

### Semantic

Palette for focus and accent ink on the field and stepper triggers.

| Modifier | Classes |
| -------- | ------- |
| Default | `number-input` |
| Accent | `number-input ui-accent` |
| Brand | `number-input ui-brand` |
| Alert | `number-input ui-alert` |
| Info | `number-input ui-info` |
| Success | `number-input ui-success` |


### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `number-input ui-size-sm` |
| MD | `number-input ui-size-md` |
| LG | `number-input ui-size-lg` |
| XL | `number-input ui-size-xl` |

<!-- tabs-close -->
