# Editable

Inline editable text for Phoenix LiveView forms. Behavior follows [Zag.js Editable](https://zagjs.com/components/react/editable).
## Anatomy

### Basic

```heex
<.editable id="editable" value="Click to edit" class="editable">
</.editable>
```

Click the preview to edit. Enter commits and Escape cancels. Preview value is managed by the component and the Editable TS hook.

## API

Pass a stable `id` when using [`set_value/2`](#set_value/2) or [`set_value/3`](#set_value/3). Otherwise an id is generated automatically.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set preview value (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set preview value (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.editable>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="editable_changed"` | Value committed or cancelled | `%{"id" => id, "value" => string}` |

<!-- tabs-open -->

### on_value_change

```heex
<.editable id="editable-3"
  value="Click to edit"
  class="editable"
  on_value_change="editable_changed"
>
</.editable>
```

```elixir
def handle_event("editable_changed", %{"id" => _id, "value" => value}, socket) do
  {:noreply, assign(socket, :name, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="editable-changed"` | Value changes | `id`, `value` |

## Form

Use `field={f[:name]}` inside `<.form>` for changeset-backed forms.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

```heex
<.form for={@form} phx-change="validate">
  <.editable field={@form[:name]} class="editable">
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.editable>
</.form>
```

## Style

Use data attributes to target elements:

```css
[data-editable-root] {}
[data-editable-area] {}
[data-editable-label] {}
[data-editable-input] {}
[data-editable-preview] {}
[data-editable-edit-trigger] {}
[data-editable-control] {}
[data-editable-submit-trigger] {}
[data-editable-cancel-trigger] {}
[data-editable-error] {}
```

If you wish to use the default Corex styling, you can use the class `editable` on the component.
This requires the `corex_design` dependency and `mix corex.design.build`; import the component css file.

```css
@import "../corex/corex.css";
```

You can then use modifiers

```heex
<.editable id="editable" class="editable ui-accent ui-size-lg" value="">
</.editable>
```

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Host width utilities (`w-*`, `max-w-*`, `w-full`) set the track the field fills. Preview and input share that width so entering edit mode stays stable (same pattern as clipboard).

Semantic modifiers set palette variables on the input, preview, and edit trigger. Variant modifiers control field surface treatment. Default is subtle; add `editable ui-solid` for a filled field. Cancel and submit triggers keep their alert and success styling.

<!-- tabs-open -->

### Semantic

Palette variables for editable ink and fill. Does not change surface treatment by itself.

| Modifier | Classes |
| -------- | ------- |
| Default | `editable` |
| Accent | `editable ui-accent` |
| Brand | `editable ui-brand` |
| Alert | `editable ui-alert` |
| Info | `editable ui-info` |
| Success | `editable ui-success` |

### Variant

Visual treatment of the input, preview, and edit trigger surfaces. Combine with a semantic modifier for palette-driven ink and fill.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `editable` or `editable ui-accent` |
| Solid | `editable ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `editable ui-size-sm` |
| MD | `editable ui-size-md` |
| LG | `editable ui-size-lg` |
| XL | `editable ui-size-xl` |

<!-- tabs-close -->
