# Date Picker

Date picker for Phoenix LiveView forms. Behavior follows [Zag.js Date Picker](https://zagjs.com/components/react/date-picker).
## Anatomy

### Basic Usage

```heex
<.date_picker id="date-picker">
  <:label>Select a date</:label>
  <:trigger>
    <.heroicon name="hero-calendar" />
  </:trigger>
         <:previous_trigger>
        <.heroicon name="hero-chevron-left" class="icon" />
      </:previous_trigger>
      <:next_trigger>
        <.heroicon name="hero-chevron-right" class="icon" />
      </:next_trigger>
</.date_picker>
```

## Form

When using with Phoenix forms, set the form `id` in `to_form/2` (for example `to_form(changeset, as: :name, id: "my-form")`) and use `<.form for={@form}>`.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

### Wire format vs domain types

The component and LiveView events use **ISO-8601 strings** (`value`, `on_value_change`, hidden inputs). Ecto schemas should use `:date` and `{:array, :date}`. After cast, work with `%Date{}` in application code.

| Layer | Format |
| ----- | ------ |
| `value`, events, HTML | ISO strings (comma-joined for multiple/range) |
| `field={@form[:date]}` | Accepts `%Date{}` or string; displayed as ISO |
| Ecto | `:date`, `{:array, :date}` |
| Flash / logs | [`format_value/2`](#format_value/2), not `inspect/1` |

Use [`cast_params/2`](#cast_params/2) in `handle_event` to normalize `on_value_change` or form params before `cast/3`:

```elixir
def handle_event("date_changed", %{"value" => value}, socket) do
  params = Corex.DatePicker.cast_params("single", %{"value" => value})

  changeset =
    MyApp.Form.DateForm.changeset_validate(%MyApp.Form.DateForm{}, params)
    |> Map.put(:action, :validate)

  {:noreply, assign(socket, :form, to_form(changeset, action: :validate))}
end
```

### Controller

Build the form from an Ecto changeset:

```elixir
def form_page(conn, _params) do
  form =
    %MyApp.Form.DateForm{}
    |> MyApp.Form.DateForm.changeset(%{})
    |> Phoenix.Component.to_form(as: :date_form, id: "date-form")
  render(conn, :form_page, form: form)
end
```

```heex
<.form :let={f} for={@form} action={@action} method="post">
  <.date_picker
    field={f[:date]}
    class="date-picker"
    translation={%Corex.DatePicker.Translation{
      open_calendar: "Select date",
      close_calendar: "Select date",
      input: "Select date"
    }}
  >
    <:label>Date</:label>
    <:trigger>
      <.heroicon name="hero-calendar" class="icon" />
    </:trigger>
    <:previous_trigger>
      <.heroicon name="hero-chevron-left" class="icon" />
    </:previous_trigger>
    <:next_trigger>
      <.heroicon name="hero-chevron-right" class="icon" />
    </:next_trigger>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.date_picker>
  <button type="submit">Submit</button>
</.form>
```

### Live View

Prefer building the form from an Ecto changeset (see "With Ecto changeset" below). Use `phx-change` on the form so params stay in sync after validation.

### With Ecto changeset

Use `field={@form[:birth_date]}` inside `<.form for={@form}>`. The component resyncs from the server value on patch.

First create your schema and changeset:

```elixir
defmodule MyApp.Accounts.User do
  use Ecto.Schema
  import Ecto.Changeset

  schema "users" do
    field :name, :string
    field :birth_date, :date
    timestamps(type: :utc_datetime)
  end

  def changeset(user, attrs) do
    user
    |> cast(attrs, [:name, :birth_date])
    |> validate_required([:name, :birth_date])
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
      <.date_picker field={@form[:birth_date]} class="date-picker">
        <:label>Birth date</:label>
        <:trigger>
          <.heroicon name="hero-calendar" class="icon" />
        </:trigger>
        <:previous_trigger>
          <.heroicon name="hero-chevron-left" class="icon" />
        </:previous_trigger>
        <:next_trigger>
          <.heroicon name="hero-chevron-right" class="icon" />
        </:next_trigger>
        <:error :let={msg}>
          <.heroicon name="hero-exclamation-circle" class="icon" />
          {msg}
        </:error>
      </.date_picker>
    </.form>
    """
  end
end
```

## API

Requires a stable `id` on `<.date_picker>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set selected date(s) (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set selected date(s) (server) | `socket` |
| [`format_value/2`](#format_value/2) | Format value for flash/logs | ISO string |
| [`cast_params/2`](#cast_params/2) | Normalize params for Ecto cast | map |

## Events

Pick an event name and pass it to `on_*` on `<.date_picker>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="date_changed"` | Selection changes | `%{"id" => id, "value" => iso}` |
| `on_open_change="open_changed"` | Popover opens/closes | `%{"id" => id, "open" => boolean}` |
| `on_focus_change="focus_changed"` | Focus moves | `%{"id" => id, "value" => value}` |
| `on_view_change="view_changed"` | Visible month changes | `%{"id" => id, ...}` |

<!-- tabs-open -->

### on_value_change

```heex
<.date_picker id="date-picker-4"
  class="date-picker"
  value={@date_value}
  on_value_change="date_changed"
>
  <:label>Select a date</:label>
  <:trigger><.heroicon name="hero-calendar" class="icon" /></:trigger>
  <:previous_trigger><.heroicon name="hero-chevron-left" class="icon" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-chevron-right" class="icon" /></:next_trigger>
</.date_picker>
```

```elixir
def handle_event("date_changed", %{"value" => value}, socket) do
  params = Corex.DatePicker.cast_params("single", %{"value" => value})
  changeset = MyApp.Form.DateForm.changeset_validate(%MyApp.Form.DateForm{}, params)
  {:noreply, assign(socket, :form, to_form(changeset, action: :validate))}
end
```

Event `value` is always an ISO string (comma-joined for multiple/range). Use [`cast_params/2`](#cast_params/2) before Ecto `cast/3`.

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="date-changed"` | Selection changes | `id`, `value` |
| `on_open_change_client="open-changed"` | Popover opens/closes | `id`, `open` |
| `on_focus_change_client="focus-changed"` | Focus moves | `id`, `value` |
| `on_view_change_client="view-changed"` | Visible month changes | `id`, ... |
| `on_visible_range_change_client="range-changed"` | Visible range changes | `id`, ... |

## Patterns

Pass `value` for the initial selection on mount (ISO-8601 strings or `Date.to_iso8601/1`). The machine owns updates after that unless you use [`set_value/2`](#set_value/2) or form `field`.

## Style

Use data attributes to target elements:

```css
[data-date-picker-root] {}
[data-date-picker-label] {}
[data-date-picker-control] {}
[data-date-picker-input] {}
[data-date-picker-trigger] {}
[data-date-picker-positioner] {}
[data-date-picker-content] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.date_picker>`). Combine axes, for example `date-picker ui-accent ui-size-lg` or `date-picker ui-info ui-solid`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the input and calendar trigger. Variant modifiers control field surface treatment. Default is subtle; add `date-picker ui-solid` for a filled control.

<!-- tabs-open -->

### Semantic

Palette variables for date picker ink and fill. Does not change surface treatment by itself.

| Modifier | Classes |
| -------- | ------- |
| Default | `date-picker` |
| Accent | `date-picker ui-accent` |
| Brand | `date-picker ui-brand` |
| Alert | `date-picker ui-alert` |
| Info | `date-picker ui-info` |
| Success | `date-picker ui-success` |

### Variant

Visual treatment of the input and calendar trigger surfaces. Combine with a semantic modifier for palette-driven ink and fill.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `date-picker` or `date-picker ui-accent` |
| Solid | `date-picker ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `date-picker ui-size-sm` |
| MD | `date-picker ui-size-md` |
| LG | `date-picker ui-size-lg` |
| XL | `date-picker ui-size-xl` |

<!-- tabs-close -->

In `selection_mode` `"range"`, the control shows two fields with side labels from `translation` (**From** / **To** by default, via gettext). In `"multiple"`, a single field shows a comma‑separated list of the formatted selected dates. Use `max_selected_dates` to cap how many days can be selected in multiple mode; omit for no cap.

## Localization and `translation`

Pass `translation={%Corex.DatePicker.Translation{}}` to override any string. Omitted fields use gettext defaults (see [`Corex.DatePicker.Translation`](`Corex.DatePicker.Translation`)).
