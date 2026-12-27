# Slider

Linear slider for Phoenix LiveView forms. Behavior follows [Zag.js Slider](https://zagjs.com/components/react/slider)
(the same machine powers [range slider](https://zagjs.com/components/react/range-slider)).
Use `slider/1` with one value for a single thumb, or a list for multiple thumbs.

## Anatomy

<!-- tabs-open -->

### Basic

```heex
<.slider id="slider" class="slider">
  <:label>Volume</:label>
</.slider>
```

### Range

```heex
<.slider id="slider-2" class="slider" value={[20, 80]}>
  <:label>Price</:label>
</.slider>
```

### With marks

```heex
<.slider id="slider-3" class="slider" markers marker_values={[0, 25, 50, 75, 100]}>
  <:label>Volume</:label>
</.slider>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.slider>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set value (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set value (server) | `socket` |
| [`set_thumb_value/3`](#set_thumb_value/3) | Set one thumb (client) | `%Phoenix.LiveView.JS{}` |
| [`set_thumb_value/4`](#set_thumb_value/4) | Set one thumb (server) | `socket` |
| [`increment/1`](#increment/1) | Increment first thumb (client) | `%Phoenix.LiveView.JS{}` |
| [`increment/2`](#increment/2) | Increment (client with index, or server) | `%Phoenix.LiveView.JS{}` or `socket` |
| [`increment/3`](#increment/3) | Increment thumb (server) | `socket` |
| [`decrement/1`](#decrement/1) | Decrement first thumb (client) | `%Phoenix.LiveView.JS{}` |
| [`decrement/2`](#decrement/2) | Decrement (client with index, or server) | `%Phoenix.LiveView.JS{}` or `socket` |
| [`decrement/3`](#decrement/3) | Decrement thumb (server) | `socket` |
| [`value/1`](#value/1) | Read value (client) | `%Phoenix.LiveView.JS{}` |
| [`value/2`](#value/2) | Read value (client, opts) | `%Phoenix.LiveView.JS{}` |
| [`value/3`](#value/3) | Read value (server) | `socket` |

For `value`, use `respond_to: :server | :client | :both`. LiveView receives `corex:slider:value-response`; the DOM receives `corex:slider:value`.

## Events

Pick an event name and pass it to `on_*` on `<.slider>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="slider_changed"` | Value changes while dragging | `%{"id" => id, "value" => list}` |
| `on_value_change_end="slider_changed_end"` | User releases a thumb | `%{"id" => id, "value" => list}` |

<!-- tabs-open -->

### on_value_change

```heex
<.slider id="slider-6"
  class="slider"
  on_value_change="slider_changed"
  markers marker_values={[0, 25, 50, 75, 100]}
>
  <:label>Volume</:label>
</.slider>
```

```elixir
def handle_event("slider_changed", %{"value" => value}, socket) do
  {:noreply, assign(socket, :value, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="slider-changed"` | Value changes while dragging | `id`, `value` |
| `on_value_change_end_client="slider-changed-end"` | User releases a thumb | `id`, `value` |

## Style

Use data attributes to target elements:

```css
[data-slider-root] {}
[data-slider-control] {}
[data-slider-track] {}
[data-slider-range] {}
[data-slider-thumb] {}
[data-slider-value-text] {}
[data-slider-marker-group] {}
[data-slider-marker] {}
```

If you wish to use the default Corex styling, you can use the class `slider` on the component.
This requires the `corex_design` dependency and `mix corex.design.build`; import the component css file.

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.slider>`). Combine axes, for example `slider ui-accent ui-size-lg` or `slider ui-info`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the track fill and thumb handle. Selection paint always fills; there is no variant axis.

<!-- tabs-open -->

### Semantic

Palette variables for range fill and thumb ink.

| Modifier | Classes |
| -------- | ------- |
| Default | `slider` |
| Accent | `slider ui-accent` |
| Brand | `slider ui-brand` |
| Alert | `slider ui-alert` |
| Info | `slider ui-info` |
| Success | `slider ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `slider ui-size-sm` |
| MD | `slider ui-size-md` |
| LG | `slider ui-size-lg` |
| XL | `slider ui-size-xl` |

<!-- tabs-close -->

## Patterns

### Async and skeleton

Use `assign_async/3` with `<.async_result>` and show `slider_skeleton/1` while loading.

```elixir
<.async_result :let={slider} assign={@slider}>
  <:loading>
    <.slider_skeleton class="slider" />
  </:loading>
  <:failed>Could not load.</:failed>
  <.slider id="async-slider" class="slider" value={slider.value} />
</.async_result>
```

## Form

When using with Phoenix forms, set the form `id` in `to_form/2` (for example `to_form(changeset, as: :name, id: "my-form")`) and use `<.form for={@form}>`.

A single thumb submits one number. Two or more thumbs submit `name[]` list params.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

```elixir
def slider_form_page(conn, _params) do
  form =
    %MyApp.Form.SliderForm{}
    |> MyApp.Form.SliderForm.changeset(%{})
    |> Phoenix.Component.to_form(as: :slider_form, id: "slider-form")

  render(conn, :slider_form_page, form: form)
end
```

```heex
<.form :let={f} for={@form} action={@action} method="post">
  <.slider field={f[:volume]} class="slider" markers marker_values={[0, 25, 50, 75, 100]}>
    <:label>Volume</:label>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.slider>
  <button type="submit">Submit</button>
</.form>
```
