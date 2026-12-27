# Password Input

Password input for Phoenix LiveView forms. Behavior follows [Zag.js Password Input](https://zagjs.com/components/react/password-input).
## Anatomy
<!-- tabs-open -->

### Minimal

```heex
<.password_input id="password-input" class="password-input">
  <:label>Password</:label>
  <:visible_indicator><.heroicon name="hero-eye" /></:visible_indicator>
  <:hidden_indicator><.heroicon name="hero-eye-slash" /></:hidden_indicator>
</.password_input>
```

### Custom Error

```heex
<.password_input field={@form[:password]} class="password-input">
  <:label>Password</:label>
  <:error :let={msg}>
    <.heroicon name="hero-exclamation-circle" class="icon" />
    {msg}
  </:error>
  <:visible_indicator><.heroicon name="hero-eye" /></:visible_indicator>
  <:hidden_indicator><.heroicon name="hero-eye-slash" /></:hidden_indicator>
</.password_input>
```

<!-- tabs-close -->

## Form

When using with Phoenix forms, set the form `id` in `to_form/2` (for example `to_form(changeset, as: :name, id: "my-form")`) and use `<.form for={@form}>`.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

### Controller

Build the form from an Ecto changeset:

```elixir
def form_page(conn, _params) do
  form =
    %MyApp.Form.PasswordForm{}
    |> MyApp.Form.PasswordForm.changeset(%{})
    |> Phoenix.Component.to_form(as: :password_form, id: "password-form")
  render(conn, :form_page, form: form)
end
```

```heex
<.form :let={f} for={@form} action={@action} method="post">
  <.password_input field={f[:password]} class="password-input">
    <:label>Password</:label>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
    <:visible_indicator><.heroicon name="hero-eye" /></:visible_indicator>
    <:hidden_indicator><.heroicon name="hero-eye-slash" /></:hidden_indicator>
  </.password_input>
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
    field :email, :string
    field :password, :string
    timestamps(type: :utc_datetime)
  end

  def changeset(user, attrs) do
    user
    |> cast(attrs, [:email, :password])
    |> validate_required([:email, :password])
    |> validate_length(:password, min: 8)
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
      <.password_input field={@form[:password]} class="password-input">
        <:label>Password</:label>
        <:error :let={msg}>
          <.heroicon name="hero-exclamation-circle" class="icon" />
          {msg}
        </:error>
        <:visible_indicator><.heroicon name="hero-eye" /></:visible_indicator>
        <:hidden_indicator><.heroicon name="hero-eye-slash" /></:hidden_indicator>
      </.password_input>
    </.form>
    """
  end
end
```

## API

Requires a stable `id` on `<.password_input>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_visible/2`](#set_visible/2) | Set visibility (client) | `%Phoenix.LiveView.JS{}` |
| [`set_visible/3`](#set_visible/3) | Set visibility (server) | `socket` |
| [`toggle_visible/1`](#toggle_visible/1) | Toggle visibility (client) | `%Phoenix.LiveView.JS{}` |
| [`toggle_visible/2`](#toggle_visible/2) | Toggle visibility (server) | `socket` |
| [`focus/1`](#focus/1) | Focus input (client) | `%Phoenix.LiveView.JS{}` |
| [`focus/2`](#focus/2) | Focus input (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.password_input>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_visibility_change="password_visibility_changed"` | Visibility toggles | `%{"id" => id, "visible" => boolean}` |

<!-- tabs-open -->

### on_visibility_change

```heex
<.password_input id="password-input-4"
  class="password-input"
  on_visibility_change="password_visibility_changed"
>
  <:label>Password</:label>
  <:visible_indicator><.heroicon name="hero-eye" /></:visible_indicator>
  <:hidden_indicator><.heroicon name="hero-eye-slash" /></:hidden_indicator>
</.password_input>
```

```elixir
def handle_event("password_visibility_changed", %{"id" => _id, "visible" => visible}, socket) do
  {:noreply, assign(socket, :password_visible, visible)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_visibility_change_client="password-visibility-changed"` | Visibility toggles | `id`, `visible` |

## Style

Use data attributes to target elements:

```css
[data-password-input-root] {}
[data-password-input-label] {}
[data-password-input-control] {}
[data-password-input-input] {}
[data-password-input-visibility-trigger] {}
[data-password-input-indicator] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.password_input>`). Combine axes, for example `password-input ui-accent ui-size-lg`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables for focus and accent ink on the field and visibility trigger. The input surface stays the shared `ui-input` treatment. Password input has no variant axis.

<!-- tabs-open -->

### Semantic

Palette for focus and accent ink on the field and visibility trigger.

| Modifier | Classes |
| -------- | ------- |
| Default | `password-input` |
| Accent | `password-input ui-accent` |
| Brand | `password-input ui-brand` |
| Alert | `password-input ui-alert` |
| Info | `password-input ui-info` |
| Success | `password-input ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `password-input ui-size-sm` |
| MD | `password-input ui-size-md` |
| LG | `password-input ui-size-lg` |
| XL | `password-input ui-size-xl` |

<!-- tabs-close -->
