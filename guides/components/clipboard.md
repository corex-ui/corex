# Clipboard

Copy-to-clipboard control for Phoenix LiveView. Behavior follows [Zag.js Clipboard](https://zagjs.com/components/react/clipboard).
Set `value` for the initial string to copy. Use `Corex.Clipboard.set_value/2` or `corex:clipboard:set-value` to change it on the client.

## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.clipboard id="clipboard-1" class="clipboard" value="hello@example.com">
  <:label>Email</:label>
  <:copy>
    <.heroicon name="hero-clipboard" />
  </:copy>
  <:copied>
    <.heroicon name="hero-check" />
  </:copied>
</.clipboard>
```

### Trigger only

```heex
<.clipboard id="clipboard-2"
  class="clipboard"
  value="https://example.com/share"
  input={false}
  trigger_aria_label="Copy link"
>
  <:copy>
    <.heroicon name="hero-clipboard" />
  </:copy>
  <:copied>
    <.heroicon name="hero-check" />
  </:copied>
</.clipboard>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.clipboard>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`copy/1`](#copy/1) | Copy current value (client) | `%Phoenix.LiveView.JS{}` |
| [`copy/2`](#copy/2) | Copy current value (server) | `socket` |
| [`set_value/2`](#set_value/2) | Set value to copy (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set value to copy (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.clipboard>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_copy="clipboard_copied"` | User copies | `%{"id" => id, "value" => value}` |

<!-- tabs-open -->

### on_copy

```heex
<.clipboard id="clipboard-5"
  class="clipboard"
  value="info@netoum.com"
  on_copy="clipboard_copied"
>
  <:label>Copy</:label>
  <:copy>
    <.heroicon name="hero-clipboard" />
  </:copy>
  <:copied>
    <.heroicon name="hero-check" />
  </:copied>
</.clipboard>
```

```elixir
def handle_event("clipboard_copied", %{"value" => value, "id" => _id}, socket) do
  {:noreply, assign(socket, :last_copied, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_copy_client="clipboard-copied"` | User copies | `id`, `value` |

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `clipboard.css`, then set `class="clipboard"` on `<.clipboard>`.

```css
[data-clipboard-root] {}
[data-clipboard-trigger] {}
[data-clipboard-control] {}
[data-clipboard-input] {}
[data-clipboard-copy] {}
[data-clipboard-copied] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.clipboard>`). Combine axes, for example `clipboard ui-accent ui-size-lg` or `clipboard ui-info ui-solid`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the trigger. Variant modifiers control trigger surface treatment. Default is subtle. Copied feedback tints the input and trigger border and text only (surface stays on the UI tokens). Default copied palette is success; add a semantic modifier to override.

<!-- tabs-open -->

### Semantic

Palette variables for clipboard ink and fill. Does not change surface treatment by itself.

| Modifier | Classes |
| -------- | ------- |
| Default (success on copy) | `clipboard` |
| Accent | `clipboard ui-accent` |
| Brand | `clipboard ui-brand` |
| Alert | `clipboard ui-alert` |
| Info | `clipboard ui-info` |
| Success | `clipboard ui-success` |

### Variant

Visual treatment of the copy trigger. Combine with a semantic modifier for palette-driven ink and fill.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `clipboard` or `clipboard ui-accent` |
| Solid | `clipboard ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `clipboard ui-size-sm` |
| MD | `clipboard ui-size-md` |
| LG | `clipboard ui-size-lg` |
| XL | `clipboard ui-size-xl` |

<!-- tabs-close -->
