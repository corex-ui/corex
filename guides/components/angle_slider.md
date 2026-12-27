# Angle Slider

Circular angle control for Phoenix LiveView forms. Behavior follows [Zag.js Angle Slider](https://zagjs.com/components/react/angle-slider).
WAI-ARIA circular angle control. Use `angle_slider/1` with an optional label slot and marks.

## Anatomy

<!-- tabs-open -->

### Basic

```heex
<.angle_slider id="angle-slider" class="angle-slider">
  <:label>Angle</:label>
</.angle_slider>
```

### With marks

```heex
<.angle_slider id="angle-slider-2" class="angle-slider" markers marker_values={[0, 90, 180, 270]}>
  <:label>Angle</:label>
</.angle_slider>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.angle_slider>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set angle in degrees (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set angle in degrees (server) | `socket` |
| [`value/2`](#value/2) | Read angle (client) | `%Phoenix.LiveView.JS{}` |
| [`value/3`](#value/3) | Read angle (server) | `socket` |

For `value`, use `respond_to: :server | :client | :both`. LiveView receives `corex:angle-slider:value-response`; the DOM receives `corex:angle-slider:value`.

## Events

Pick an event name and pass it to `on_*` on `<.angle_slider>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="angle_changed"` | Value changes while dragging | `%{"id" => id, "value" => number, "valueAsDegree" => number}` |
| `on_value_change_end="angle_changed_end"` | User releases thumb | `%{"id" => id, "value" => number, "valueAsDegree" => number}` |

<!-- tabs-open -->

### on_value_change

```heex
<.angle_slider id="angle-slider-5"
  class="angle-slider"
  on_value_change="angle_changed"
  markers
  marker_values={[0, 90, 180, 270]}
>
  <:label>Angle</:label>
</.angle_slider>
```

```elixir
def handle_event("angle_changed", %{"value" => value}, socket) do
  {:noreply, assign(socket, :value, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="angle-changed"` | Value changes while dragging | `id`, `value`, `valueAsDegree` |
| `on_value_change_end_client="angle-changed-end"` | User releases thumb | `id`, `value`, `valueAsDegree` |

## Style

Use data attributes to target elements:

```css
[data-angle-slider-root] {}
[data-angle-slider-control] {}
[data-angle-slider-thumb] {}
[data-angle-slider-value-text] {}
[data-angle-slider-marker-group] {}
[data-angle-slider-marker] {}
```

If you wish to use the default Corex styling, you can use the class `angle-slider` on the component.
This requires the `corex_design` dependency and `mix corex.design.build`; import the component css file.

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.angle_slider>`). Combine axes, for example `angle-slider ui-accent ui-size-lg` or `angle-slider ui-info`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the control and thumb handle. Selection paint always fills; there is no variant axis.

<!-- tabs-open -->

### Semantic

Palette variables for control fill and thumb ink.

| Modifier | Classes |
| -------- | ------- |
| Default | `angle-slider` |
| Accent | `angle-slider ui-accent` |
| Brand | `angle-slider ui-brand` |
| Alert | `angle-slider ui-alert` |
| Info | `angle-slider ui-info` |
| Success | `angle-slider ui-success` |


### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `angle-slider ui-size-sm` |
| MD | `angle-slider ui-size-md` |
| LG | `angle-slider ui-size-lg` |
| XL | `angle-slider ui-size-xl` |

<!-- tabs-close -->

## Patterns

### Async and skeleton

Use `assign_async/3` with `<.async_result>` and show `angle_slider_skeleton/1` while loading.

```elixir
<.async_result :let={slider} assign={@slider}>
  <:loading>
    <.angle_slider_skeleton class="angle-slider" />
  </:loading>
  <:failed>Could not load.</:failed>
  <.angle_slider id="async-angle" class="angle-slider" value={slider.value} />
</.async_result>
```

## Form

When using with Phoenix forms, set the form `id` in `to_form/2` (for example `to_form(changeset, as: :name, id: "my-form")`) and use `<.form for={@form}>`.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

```elixir
def angle_slider_form_page(conn, _params) do
  form =
    %MyApp.Form.AngleSliderForm{}
    |> MyApp.Form.AngleSliderForm.changeset(%{})
    |> Phoenix.Component.to_form(as: :angle_slider_form, id: "angle-slider-form")

  render(conn, :angle_slider_form_page, form: form)
end
```

```heex
<.form :let={f} for={@form} action={@action} method="post">
  <.angle_slider field={f[:angle]} class="angle-slider" markers marker_values={[0, 90, 180, 270]}>
    <:label>Angle</:label>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.angle_slider>
  <button type="submit">Submit</button>
</.form>
```
