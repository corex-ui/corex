# Pin Input

PIN / OTP input for Phoenix LiveView forms. Behavior follows [Zag.js Pin Input](https://zagjs.com/components/react/pin-input).
## Anatomy

### Basic

```heex
<.pin_input id="pin-input" count={4} class="pin-input">
  <:label>Code</:label>
</.pin_input>
```

## API

Set a stable `id` when using imperative API helpers or `on_*` events. With `field={@form[:code]}`, the field id is used automatically.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set cell values (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set cell values (server) | `socket` |
| [`clear/1`](#clear/1) | Clear all cells (client) | `%Phoenix.LiveView.JS{}` |
| [`clear/2`](#clear/2) | Clear all cells (server) | `socket` |
| [`value/1`](#value/1) | Read values (client) | `%Phoenix.LiveView.JS{}` |
| [`value/2`](#value/2) | Read values (client, opts) | `%Phoenix.LiveView.JS{}` |
| [`value/3`](#value/3) | Read values (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.pin_input>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="pin_changed"` | Any cell changes | `%{"id" => id, "value" => list}` |
| `on_value_complete="pin_complete"` | All cells filled | `%{"id" => id, "value" => list}` |

<!-- tabs-open -->

### on_value_change

```heex
<.pin_input id="pin-input-3" count={4} class="pin-input" on_value_change="pin_changed">
  <:label>Code</:label>
</.pin_input>
```

```elixir
def handle_event("pin_changed", %{"id" => _id, "value" => value}, socket) do
  {:noreply, assign(socket, :pin, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="pin-changed"` | Any cell changes | `id`, `value` |
| `on_value_complete_client="pin-complete"` | All cells filled | `id`, `value` |

## Form

Use `field={f[:code]}` inside `<.form>` so the hidden input name and validation align with Phoenix forms.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

```heex
<.form for={@form} phx-change="validate">
  <.pin_input field={@form[:code]} count={4} class="pin-input">
    <:label>Verification code</:label>
  </.pin_input>
</.form>
```

## Style

Use data attributes to target elements:

```css
[data-pin-input-root] {}
[data-pin-input-label] {}
[data-pin-input-control] {}
[data-pin-input-input] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.pin_input>`). Combine axes, for example `pin-input ui-accent ui-size-lg`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables for focus and accent ink on each cell. The cell surface stays the shared `ui-input` treatment. Pin input has no variant axis. Complete and invalid states keep their dedicated styling.

<!-- tabs-open -->

### Semantic

Palette for focus and accent ink on each cell.

| Modifier | Classes |
| -------- | ------- |
| Default | `pin-input` |
| Accent | `pin-input ui-accent` |
| Brand | `pin-input ui-brand` |
| Alert | `pin-input ui-alert` |
| Info | `pin-input ui-info` |
| Success | `pin-input ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `pin-input ui-size-sm` |
| MD | `pin-input ui-size-md` |
| LG | `pin-input ui-size-lg` |
| XL | `pin-input ui-size-xl` |

### Radius

| Modifier | Classes |
| -------- | ------- |
| None | `pin-input ui-rounded-none` |
| SM | `pin-input ui-rounded-sm` |
| MD | `pin-input ui-rounded-md` |
| LG | `pin-input ui-rounded-lg` |
| XL | `pin-input ui-rounded-xl` |
| Full | `pin-input ui-rounded-full` |

<!-- tabs-close -->

The `value` assign is the initial cell contents via `data-default-value`.
