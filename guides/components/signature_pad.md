# Signature Pad

Signature pad for Phoenix LiveView forms. Behavior follows [Zag.js Signature Pad](https://zagjs.com/components/react/signature-pad).
## Anatomy

<!-- tabs-open -->

### Basic Usage

```heex
<.signature_pad id="signature-pad" class="signature-pad">
  <:label>Sign here</:label>
  <:clear_trigger>
    <.heroicon name="hero-x-mark" />
  </:clear_trigger>
</.signature_pad>
```

### With Callback

```heex
<.signature_pad id="signature-pad-2"
  on_draw_end="signature_drawn"
  class="signature-pad">
  <:label>Sign here</:label>
  <:clear_trigger>
    <.heroicon name="hero-x-mark" />
  </:clear_trigger>
</.signature_pad>
```

```elixir
def handle_event("signature_drawn", %{"paths" => paths}, socket) do
  {:noreply, put_flash(socket, :info, "Signature drawn with #{length(paths)} paths")}
end
```

### Custom Drawing Options

```heex
<.signature_pad id="signature-pad-3"
  drawing_fill="blue"
  drawing_size={3}
  drawing_simulate_pressure
  class="signature-pad">
  <:label>Sign here</:label>
  <:clear_trigger>
    <.heroicon name="hero-x-mark" />
  </:clear_trigger>
</.signature_pad>
```

<!-- tabs-close -->

## Form

When using with Phoenix forms, set the form `id` in `to_form/2` (for example `to_form(changeset, as: :name, id: "my-form")`) and use `<.form for={@form}>`. For `phx-change` and `used_input?/1`, set `phx-change` on `<.form>` so the whole form is sent (not on a single input only).

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

With `field={@form[:signature]}`, paths submit as `name="…[]"` hidden array inputs. On draw or clear, the hook updates those inputs and dispatches `input` so LiveView tracks the field. Errors render only when `Phoenix.Component.used_input?/1` is true for the field.

### Controller

Build the form from an Ecto changeset:

```elixir
def form_page(conn, _params) do
  form =
    %MyApp.Form.SignatureForm{}
    |> MyApp.Form.SignatureForm.changeset(%{})
    |> Phoenix.Component.to_form(as: :signature_form, id: "signature-form")
  render(conn, :form_page, form: form)
end
```

```heex
<.form :let={f} for={@form} action={@action} method="post">
  <.signature_pad field={f[:signature]} class="signature-pad">
    <:label>Sign here</:label>
    <:clear_trigger>
      <.heroicon name="hero-x-mark" />
    </:clear_trigger>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.signature_pad>
  <button type="submit">Submit</button>
</.form>
```

### Live View

Prefer building the form from an Ecto changeset (see "With Ecto changeset" below).

### With Ecto changeset

First create your schema and changeset:

```elixir
defmodule MyApp.Accounts.User do
  use Ecto.Schema
  import Ecto.Changeset

  schema "users" do
    field :name, :string
    field :signature, :text
    timestamps(type: :utc_datetime)
  end

  def changeset(user, attrs) do
    user
    |> cast(attrs, [:name, :signature])
    |> validate_required([:name, :signature])
  end
end
```

```elixir
defmodule MyAppWeb.UserLive do
  use MyAppWeb, :live_view
  alias MyApp.Accounts.User

  def mount(_params, _session, socket) do
    {:ok, assign(socket, :form, to_form(User.changeset(%User{}, %{})))}
  end

  def handle_event("validate", %{"user" => user_params}, socket) do
    changeset = User.changeset(%User{}, user_params)
    {:noreply, assign(socket, form: to_form(changeset, action: :validate))}
  end

  def render(assigns) do
    ~H"""
    <.form for={@form} phx-change="validate">
      <.signature_pad
        field={@form[:signature]}
        id="my-signature-pad"
        class="signature-pad"
      >
        <:label>Sign here</:label>
        <:clear_trigger>
          <.heroicon name="hero-x-mark" />
        </:clear_trigger>
        <:error :let={msg}>
          <.heroicon name="hero-exclamation-circle" class="icon" />
          {msg}
        </:error>
      </.signature_pad>
    </.form>
    """
  end
end
```

## API

Requires a stable `id` on `<.signature_pad>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`clear/1`](#clear/1) | Clear canvas (client) | `%Phoenix.LiveView.JS{}` |
| [`clear/2`](#clear/2) | Clear canvas (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.signature_pad>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_draw_end="signature_drawn"` | Stroke ends | `%{"id" => id, "paths" => paths}` |

<!-- tabs-open -->

### on_draw_end

```heex
<.signature_pad id="signature-pad-6"
  class="signature-pad"
  on_draw_end="signature_drawn"
>
  <:label>Sign here</:label>
  <:clear_trigger>
    <.heroicon name="hero-x-mark" />
  </:clear_trigger>
</.signature_pad>
```

```elixir
def handle_event("signature_drawn", %{"id" => _id, "paths" => paths}, socket) do
  {:noreply, assign(socket, :path_count, length(paths))}
end
```

<!-- tabs-close -->

## Patterns

<!-- tabs-open -->

### LiveView sync

Pass `paths` from a LiveView assign and handle `on_draw_end` so the server owns stroke data.

```heex
<.signature_pad id="signature-pad-7"
  class="signature-pad"
  paths={@signature_paths}
  on_draw_end="signature_drawn"
>
  <:label>Sign here</:label>
  <:clear_trigger>
    <.heroicon name="hero-x-mark" />
  </:clear_trigger>
</.signature_pad>
```

```elixir
def handle_event("signature_drawn", %{"paths" => paths}, socket) do
  {:noreply, assign(socket, :signature_paths, paths)}
end
```

<!-- tabs-close -->

## Style

Use data attributes to target elements:

```css
[data-signature-pad-root] {}
[data-signature-pad-label] {}
[data-signature-pad-control] {}
[data-signature-pad-segment] {}
[data-signature-pad-guide] {}
[data-signature-pad-clear-trigger] {}
[data-signature-pad-hidden-input] {}
```

If you wish to use the default Corex styling, you can use the class `signature-pad` on the component.
This requires the `corex_design` dependency and `mix corex.design.build`; import the component css file.

```css
@import "../corex/corex.css";
```

Drawing stroke color is set with the `drawing_fill` attribute (a CSS color value such as
`var(--color-ink)` or `var(--color-accent)`). It is not controlled by root modifier classes.

Trigger color, size, and corner radius use modifier classes on the root:

```heex
<.signature_pad id="signature-pad"
  class="signature-pad ui-accent ui-size-lg ui-rounded-xl"
  drawing_fill="var(--color-ink)"
>
```

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

| Modifier | Applies to |
| -------- | ---------- |
| `signature-pad ui-{accent,brand,alert,success,info}` | Clear trigger palette variables |
| `signature-pad ui-solid` | Filled clear trigger |
| `signature-pad ui-size-{sm,md,lg,xl}` | Label, control height, clear trigger |
| `signature-pad ui-rounded-{none,sm,md,lg,xl,full}` | Control, pad surface, clear trigger |

Default clear trigger treatment is subtle. Add `signature-pad ui-solid` for a filled clear button.

The guide line (`data-signature-pad-guide`) is not themed by semantic modifiers.
