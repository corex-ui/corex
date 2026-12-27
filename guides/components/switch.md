# Switch

Switch for Phoenix LiveView forms. Behavior follows [Zag.js Switch](https://zagjs.com/components/react/switch).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.switch id="switch" class="switch" aria_label="Enable notifications" />
```

### With label

```heex
<.switch id="switch-2" class="switch">
  <:label>Enable</:label>
</.switch>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.switch>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_checked/2`](#set_checked/2) | Set checked state (client) | `%Phoenix.LiveView.JS{}` |
| [`set_checked/3`](#set_checked/3) | Set checked state (server) | `socket` |
| [`toggle_checked/2`](#toggle_checked/2) | Toggle checked (client) | `%Phoenix.LiveView.JS{}` |
| [`toggle_checked/3`](#toggle_checked/3) | Toggle checked (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.switch>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_checked_change="switch_changed"` | Checked state changes | `%{"id" => id, "checked" => boolean}` |

<!-- tabs-open -->

### on_checked_change

```heex
<.switch id="switch-5" class="switch" on_checked_change="switch_changed">
  <:label>Subscribe</:label>
</.switch>
```

```elixir
def handle_event("switch_changed", %{"id" => id, "checked" => checked}, socket) do
  {:noreply, assign(socket, :checked, checked)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_checked_change_client="switch-changed"` | Checked state changes | `id`, `checked` |

<!-- tabs-open -->

### on_checked_change_client

```heex
<.switch id="switch-on-checked-change-client" class="switch" on_checked_change_client="switch-changed">
  <:label>Subscribe</:label>
</.switch>
```

```javascript
const el = document.getElementById("switch-on-checked-change-client");
el?.addEventListener("switch-changed", (event) => console.log(event.detail));
```

<!-- tabs-close -->

## Patterns

<!-- tabs-open -->

### Controlled

For server-owned checked state, bind `checked` and handle `on_checked_change` in LiveView.

```heex
<.switch id="switch"
  class="switch"
  checked={@checked}
  on_checked_change="patterns_checked"
>
  <:label>Enable</:label>
</.switch>
```

```elixir
def mount(_params, _session, socket) do
  {:ok, assign(socket, :checked, false)}
end

def handle_event("patterns_checked", %{"checked" => checked}, socket) do
  {:noreply, assign(socket, :checked, checked == true or checked == "true")}
end
```

<!-- tabs-close -->

## Form

Set the form `id` in `to_form/2` and use `<.form for={@form}>`. Use `field={@form[:notifications]}` so the switch name matches the form. For Ecto validation in LiveView, add `phx-change` on the form so params stay in sync.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

```heex
<.form for={@form} phx-change="validate">
  <.switch field={@form[:notifications]} class="switch">
    <:label>Enable notifications</:label>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.switch>
</.form>
```

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `switch.css`, then set `class="switch"` on `<.switch>`.

```css
[data-switch-root] {}
[data-switch-control] {}
[data-switch-thumb] {}
[data-switch-label] {}
[data-switch-input] {}
[data-switch-error] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.switch>`). Combine axes, for example `switch ui-accent ui-size-lg`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set the checked track fill and thumb ink. Unchecked stays a neutral track; checked uses the semantic fill with on-color thumb ink. Switch has no variant axis.

<!-- tabs-open -->

### Semantic

Palette for the checked track fill and thumb ink.

| Modifier | Classes |
| -------- | ------- |
| Default | `switch` |
| Accent | `switch ui-accent` |
| Brand | `switch ui-brand` |
| Alert | `switch ui-alert` |
| Info | `switch ui-info` |
| Success | `switch ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `switch ui-size-sm` |
| MD | `switch ui-size-md` |
| LG | `switch ui-size-lg` |
| XL | `switch ui-size-xl` |

<!-- tabs-close -->
