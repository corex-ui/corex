# Color Picker

Color picker for Phoenix LiveView forms. Behavior follows [Zag.js Color Picker](https://zagjs.com/components/react/color-picker).
## Anatomy

### Basic

```heex
<.color_picker id="color-picker"
  value="rgb(25, 9, 192, 0.9)"
  presets={["#ff0000", "#00ff00", "#0000ff", "rgb(25, 9, 192, 0.9)"]}
  class="color-picker">
  <:label>Select Color (RGBA)</:label>
</.color_picker>
```

## Style

Target elements via data attributes:

```css
[data-color-picker-root] {}
[data-color-picker-label] {}
[data-color-picker-control] {}
[data-color-picker-trigger] {}
[data-color-picker-content] {}
[data-color-picker-area] {}
[data-color-picker-channel-slider] {}
[data-color-picker-swatch-trigger] {}
[data-color-picker-error] {}
```

Import the Corex design:

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.color_picker>`). Combine axes, for example `color-picker ui-accent ui-size-lg` or `color-picker ui-info ui-solid`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the swatch trigger and channel inputs. Variant modifiers control field surface treatment. Default is subtle; add `color-picker ui-solid` for a filled control.

<!-- tabs-open -->

### Semantic

Palette variables for color picker ink and fill. Does not change surface treatment by itself.

| Modifier | Classes |
| -------- | ------- |
| Default | `color-picker` |
| Accent | `color-picker ui-accent` |
| Brand | `color-picker ui-brand` |
| Alert | `color-picker ui-alert` |
| Info | `color-picker ui-info` |
| Success | `color-picker ui-success` |

### Variant

Visual treatment of the swatch trigger and channel input surfaces. Combine with a semantic modifier for palette-driven ink and fill.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `color-picker` or `color-picker ui-accent` |
| Solid | `color-picker ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `color-picker ui-size-sm` |
| MD | `color-picker ui-size-md` |
| LG | `color-picker ui-size-lg` |
| XL | `color-picker ui-size-xl` |

<!-- tabs-close -->

## API

Requires a stable `id` on `<.color_picker>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set color (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set color (server) | `socket` |

<!-- tabs-open -->

### set_value

```heex
<.action phx-click={Corex.ColorPicker.set_value("color-picker-api", "#ff0000")} class="button ui-size-sm">
  Set red
</.action>
<.color_picker id="color-picker-api" value="#000000" class="color-picker">
  <:label>Color</:label>
</.color_picker>
```

```elixir
def handle_event("set_color", %{"color" => hex}, socket) do
  {:noreply, Corex.ColorPicker.set_value(socket, "color-picker-api", hex)}
end
```

<!-- tabs-close -->

## Events

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="color_value_changed"` | Color changes | `%{"id" => id, "valueAsString" => value}` |
| `on_open_change="color_open_changed"` | Open state changes | `%{"id" => id, "open" => open}` |

<!-- tabs-open -->

### on_value_change

```heex
<.color_picker id="color-picker"
  class="color-picker"
  value="#3b82f6"
  on_value_change="color_value_changed">
  <:label>Color</:label>
</.color_picker>
```

```elixir
def handle_event("color_value_changed", %{"valueAsString" => value}, socket) do
  {:noreply, assign(socket, :color, value)}
end
```

### on_open_change

```heex
<.color_picker id="color-picker-2"
  class="color-picker"
  value="#3b82f6"
  on_open_change="color_open_changed">
  <:label>Color</:label>
</.color_picker>
```

```elixir
def handle_event("color_open_changed", %{"open" => open}, socket) do
  {:noreply, assign(socket, :color_picker_open, open)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="color-value-changed"` | Color changes | `id`, `valueAsString` |
| `on_open_change_client="color-open-changed"` | Open state changes | `id`, `open` |
| `on_format_change_client="color-format-changed"` | Format changes | `id`, `format` |
| `on_pointer_down_outside_client="color-pointer-down-outside"` | Pointer down outside | `id`, ... |
| `on_focus_outside_client="color-focus-outside"` | Focus outside | `id`, ... |
| `on_interact_outside_client="color-interact-outside"` | Interact outside | `id`, ... |

<!-- tabs-open -->

### on_value_change_client

```heex
<.color_picker
  id="color-picker-events-client"
  class="color-picker"
  value="#3b82f6"
  on_value_change_client="color-value-changed">
  <:label>Color</:label>
</.color_picker>
```

```javascript
document.getElementById("color-picker-events-client")?.addEventListener("color-value-changed", (e) => {
  console.log(e.detail);
});
```

### on_open_change_client

```heex
<.color_picker
  id="color-picker-open-events-client"
  class="color-picker"
  value="#3b82f6"
  on_open_change_client="color-open-changed">
  <:label>Color</:label>
</.color_picker>
```

```javascript
document.getElementById("color-picker-open-events-client")?.addEventListener("color-open-changed", (e) => {
  console.log(e.detail);
});
```

<!-- tabs-close -->

## Form

Set the form `id` in `to_form/2` and use `<.form for={@form}>`. Use `field={@form[:color]}` so the picker name matches the form. For Ecto validation in LiveView, add `phx-change` on the form so params stay in sync.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

<!-- tabs-open -->

### Phoenix form (changeset)

#### Heex

```heex
    <.form
      :let={f}
      for={@form}
      action="/color-picker/form"
      method="post"
      class="flex flex-col gap-space-lg w-full max-w-xl"
    >
      <.color_picker
        field={f[:color]}
        class="color-picker"
        presets={["#ff0000", "#00ff00", "#0000ff"]}>
        <:label>Color</:label>
        <:error :let={msg}>
          <.heroicon name="hero-exclamation-circle" class="icon" />
          {msg}
        </:error>
      </.color_picker>

      <.action type="submit" class="button ui-accent">
        Submit
      </.action>
    </.form>
```

#### Elixir

```elixir
    def color_picker_form_page(conn, _params) do
      phoenix_form =
        Phoenix.Component.to_form(%{"color" => "#3b82f6"},
          as: :color_picker_phoenix,
          id: "color-picker-form-phoenix"
        )

      render(conn, :color_picker_form_page, phoenix_form: phoenix_form)
    end

    def color_picker_form_submit(conn, params) do
      if is_map(params["color_picker_phoenix"]) do
        color = params["color_picker_phoenix"]["color"] || ""

        conn
        |> put_flash(:info, "Submitted: color=#{inspect(color)}")
        |> redirect(to: "/color-picker/form")
      end
    end
```

### Ecto changeset (validation)

#### Heex

```heex
    <.form
      :let={f}
      for={@form}
      action="/color-picker/form"
      method="post"
      class="flex flex-col gap-space-lg w-full max-w-xl"
    >
      <.color_picker
        field={f[:color]}
        class="color-picker"
        presets={["#ff0000", "#00ff00", "#0000ff"]}>
        <:label>Color</:label>
        <:error :let={msg}>
          <.heroicon name="hero-exclamation-circle" class="icon" />
          {msg}
        </:error>
      </.color_picker>

      <.action type="submit" class="button ui-accent">
        Submit
      </.action>
    </.form>
```

#### Elixir

```elixir
    def color_picker_form_validate_page(conn, _params) do
      changeset =
        MyApp.Form.ColorPickerForm.changeset_validate(%MyApp.Form.ColorPickerForm{}, %{})

      form =
        Phoenix.Component.to_form(changeset,
          as: :color_picker_validate,
          id: "color-picker-validate-form"
        )

      render(conn, :color_picker_form_page, form: form)
    end

    def color_picker_form_validate_create(conn, %{"color_picker_validate" => params}) do
      case MyApp.Form.ColorPickerForm.changeset_validate(%MyApp.Form.ColorPickerForm{}, params) do
        %Ecto.Changeset{valid?: true} = changeset ->
          data = Ecto.Changeset.apply_changes(changeset)

          conn
          |> put_flash(:info, "Saved: color=#{data.color}")
          |> redirect(to: "/settings")

        changeset ->
          changeset = Map.put(changeset, :action, :insert)

          form =
            Phoenix.Component.to_form(changeset,
              as: :color_picker_validate,
              id: "color-picker-validate-form"
            )

          render(conn, :color_picker_form_page, form: form)
      end
    end
```

#### Ecto

```elixir
    defmodule MyApp.Form.ColorPickerForm do
      use Ecto.Schema
      import Ecto.Changeset

      embedded_schema do
        field :color, :string, default: "#3b82f6"
      end

      def changeset(form, attrs \\ %{}) do
        form
        |> cast(attrs, [:color])
        |> validate_required([:color])
      end

      def changeset_validate(form, attrs \\ %{}) do
        form
        |> cast(attrs, [:color])
        |> validate_required([:color])
        |> validate_alpha_max_50()
      end

      defp validate_alpha_max_50(changeset) do
        with value when is_binary(value) <- get_field(changeset, :color),
             [_, alpha] <-
               Regex.run(~r/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*([\d.]+)\s*\)/, value),
             {float_val, _} <- Float.parse(alpha),
             true <- float_val > 0.5 do
          add_error(changeset, :color, "maximum alpha allowed is 50%")
        else
          _ -> changeset
        end
      end
    end
```

### Native form (plain HTML)

```heex
    <form
      action="/color-picker/form"
      method="post"
      class="flex flex-col gap-space-lg w-full max-w-xl"
    >
      <input type="hidden" name="_csrf_token" value={Plug.CSRFProtection.get_csrf_token()} />
      <.color_picker id="color-picker-3"
        name="color_picker_form[color]"
        value="#3b82f6"
        class="color-picker">
        <:label>Color</:label>
      </.color_picker>
      <.action type="submit" class="button ui-accent">
        Submit
      </.action>
    </form>
```

#### Elixir

```elixir
    def color_picker_form_submit(conn, %{"color_picker_form" => %{"color" => color}}) do
      conn
      |> put_flash(:info, "Submitted: color=#{color}")
      |> redirect(to: "/color-picker/form")
    end
```

<!-- tabs-close -->
