# Toggle

Toggle button for Phoenix LiveView. Behavior follows [Zag.js Toggle](https://zagjs.com/components/react/toggle).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.toggle id="toggle-1" class="toggle">
  lorem
</.toggle>
```

### With indicator

```heex
<.toggle id="toggle-2" class="toggle">
  <:indicator><.heroicon name="hero-bold" /></:indicator>
  Bold
</.toggle>

<.toggle id="toggle-3" class="toggle">
  <:indicator><.heroicon name="hero-bold" /></:indicator>
  <span class="sr-only">Bold</span>
</.toggle>
```

### Dual label

Set `data-toggle-dual-label` on the host to swap visible label text when pressed. Use a second `<span data-pressed>` for the on-state label.

```heex
<.toggle id="toggle-4" class="toggle" data-toggle-dual-label>
  <span>lorem</span>
  <span data-pressed>donec</span>
</.toggle>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.toggle>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_pressed/2`](#set_pressed/2) | Set pressed state (client) | `%Phoenix.LiveView.JS{}` |
| [`set_pressed/3`](#set_pressed/3) | Set pressed state (server) | `socket` |
| [`toggle_pressed/2`](#toggle_pressed/2) | Toggle pressed (client) | `%Phoenix.LiveView.JS{}` |
| [`toggle_pressed/3`](#toggle_pressed/3) | Toggle pressed (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.toggle>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_pressed_change="toggle_pressed_changed"` | Pressed state changes | `%{"id" => id, "pressed" => boolean}` |

<!-- tabs-open -->

### on_pressed_change

```heex
<.toggle id="toggle-7"
  class="toggle"
  pressed={false}
  on_pressed_change="toggle_pressed_changed"
>
  lorem
</.toggle>
```

```elixir
def handle_event("toggle_pressed_changed", %{"pressed" => pressed}, socket) do
  p = pressed == true or pressed == "true"
  {:noreply, assign(socket, :pressed, p)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_pressed_change_client="toggle-client-changed"` | Pressed state changes | `id`, `pressed` |

<!-- tabs-open -->

### on_pressed_change_client

```heex
<.toggle
  id="toggle-on-pressed-change-client"
  class="toggle"
  on_pressed_change_client="toggle-client-changed"
>
  lorem
</.toggle>
```

```javascript
const el = document.getElementById("toggle-on-pressed-change-client");
el?.addEventListener("toggle-client-changed", (e) => console.log(e.detail));
```

<!-- tabs-close -->

## Patterns

<!-- tabs-open -->

### Controlled

For server-owned pressed state, bind `pressed` and handle `on_pressed_change` in LiveView.

```heex
<.toggle id="toggle"
  class="toggle"
  pressed={@pressed}
  on_pressed_change="toggle_patterns_pressed"
>
  lorem
</.toggle>
```

```elixir
def mount(_params, _session, socket) do
  {:ok, assign(socket, :pressed, false)}
end

def handle_event("toggle_patterns_pressed", %{"pressed" => pressed}, socket) do
  {:noreply, assign(socket, :pressed, pressed == true or pressed == "true")}
end
```

<!-- tabs-close -->

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `toggle.css`, then set `class="toggle"` on `<.toggle>`.

```css
[data-toggle-root] {}
[data-toggle-indicator] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.toggle>`). Combine axes, for example `toggle ui-accent ui-size-lg`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables for the filled on state. Off stays neutral. On always fills (`--ctl-fill`, or ink when no semantic role is set).

<!-- tabs-open -->

### Semantic

Palette variables for the filled on state.

| Modifier | Classes |
| -------- | ------- |
| Default | `toggle` |
| Accent | `toggle ui-accent` |
| Brand | `toggle ui-brand` |
| Alert | `toggle ui-alert` |
| Info | `toggle ui-info` |
| Success | `toggle ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `toggle ui-size-sm` |
| MD | `toggle ui-size-md` |
| LG | `toggle ui-size-lg` |
| XL | `toggle ui-size-xl` |

### Rounded

| Modifier | Classes |
| -------- | ------- |
| None | `toggle ui-rounded-none` |
| SM | `toggle ui-rounded-sm` |
| MD | `toggle ui-rounded-md` |
| LG | `toggle ui-rounded-lg` |
| XL | `toggle ui-rounded-xl` |
| Full | `toggle ui-rounded-full` |

<!-- tabs-close -->
