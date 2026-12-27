# Select

Select for Phoenix LiveView forms and navigation. Behavior follows [Zag.js Select](https://zagjs.com/components/react/select).
## Anatomy

<!-- tabs-open -->

The placeholder text comes from the `translation` attribute (default English `"Select"` is passed through the host Phoenix gettext backend at render time when unchanged). Pass `translation={%Select.Translation{placeholder: …}}` to customize.

### Minimal

```heex
<.select id="select"
  class="select"
  items={Corex.List.new([
    %{label: "France", value: "fra", disabled: true},
    %{label: "Belgium", value: "bel"},
    %{label: "Germany", value: "deu"},
    %{label: "Netherlands", value: "nld"},
    %{label: "Switzerland", value: "che"},
    %{label: "Austria", value: "aut"}
  ])}
>
  <:trigger>
    <.heroicon name="hero-chevron-down" />
  </:trigger>
</.select>
```

### Grouped

```heex
<.select id="select-2"
  class="select"
  items={Corex.List.new([
    %{label: "France", value: "fra", group: "Europe"},
    %{label: "Belgium", value: "bel", group: "Europe"},
    %{label: "Germany", value: "deu", group: "Europe"},
    %{label: "Netherlands", value: "nld", group: "Europe"},
    %{label: "Switzerland", value: "che", group: "Europe"},
    %{label: "Austria", value: "aut", group: "Europe"},
    %{label: "Japan", value: "jpn", group: "Asia"},
    %{label: "China", value: "chn", group: "Asia"},
    %{label: "South Korea", value: "kor", group: "Asia"},
    %{label: "Thailand", value: "tha", group: "Asia"},
    %{label: "USA", value: "usa", group: "North America"},
    %{label: "Canada", value: "can", group: "North America"},
    %{label: "Mexico", value: "mex", group: "North America"}
  ])}
>
  <:trigger>
    <.heroicon name="hero-chevron-down" />
  </:trigger>
</.select>
```

### Custom

This example requires the installation of [Flagpack](https://hex.pm/packages/flagpack) to display the use of custom item rendering.
```heex
<.select id="select-3"
  class="select"
  items={Corex.List.new([
    %{label: "France", value: "fra"},
    %{label: "Belgium", value: "bel"},
    %{label: "Germany", value: "deu"},
    %{label: "Netherlands", value: "nld"},
    %{label: "Switzerland", value: "che"},
    %{label: "Austria", value: "aut"}
  ])}
>
  <:label>
    Country of residence
  </:label>
  <:item :let={item}>
    <% Code.ensure_loaded!(Flagpack) %>
    <Flagpack.flag name={String.to_existing_atom(to_string(item.value))} />
    {item.label}
  </:item>
  <:trigger>
    <.heroicon name="hero-chevron-down" />
  </:trigger>
  <:item_indicator>
    <.heroicon name="hero-check" />
  </:item_indicator>
</.select>
```

### Custom Grouped

This example requires the installation of [Flagpack](https://hex.pm/packages/flagpack) to display the use of custom item rendering.
```heex
<.select id="select-4"
  class="select"
  items={Corex.List.new([
    %{label: "France", value: "fra", group: "Europe"},
    %{label: "Belgium", value: "bel", group: "Europe"},
    %{label: "Germany", value: "deu", group: "Europe"},
    %{label: "Japan", value: "jpn", group: "Asia"},
    %{label: "China", value: "chn", group: "Asia"},
    %{label: "South Korea", value: "kor", group: "Asia"}
  ])}
>
  <:item :let={item}>
    <% Code.ensure_loaded!(Flagpack) %>
    <Flagpack.flag name={String.to_existing_atom(to_string(item.value))} />
    {item.label}
  </:item>
  <:trigger>
    <.heroicon name="hero-chevron-down" />
  </:trigger>
  <:item_indicator>
    <.heroicon name="hero-check" />
  </:item_indicator>
</.select>
```

<!-- tabs-close -->

## Patterns

<!-- tabs-open -->

### Navigation

Set `redirect` on the component so the first selected value is used as the destination URL.
Per item, choose the navigation kind explicitly via the item's `:redirect` field:

  * `:href` (default) - full page redirect via `window.location` (safe everywhere)
  * `:patch` - LiveView `js().patch(url)` (caller asserts: same LV mount + matching live route)
  * `:navigate` - LiveView `js().navigate(url)` (caller asserts: another LV in the same `live_session`)
  * `false` - disable redirect for this item (e.g. let your `on_value_change` server handler decide)

Set `new_tab: true` on an item to open its destination in a new tab via `window.open`.
An item may also set `:to` to override the destination (defaults to the item id).

Build items with `Corex.List.new/1`. When `redirect` is true, the client runs **single-select in Zag** even if `multiple` is set on the component.

### Controller

When not connected to LiveView, the hook always performs a full page redirect via `window.location`.

```heex
<.select id="select-5"
  class="select"
  redirect
  translation={%Corex.Select.Translation{placeholder: "Go to"}}
  items={Corex.List.new([
    %{label: "Account", id: ~p"/account"},
    %{label: "Settings", id: ~p"/settings"}
  ])}
>
  <:trigger>
    <.heroicon name="hero-chevron-down" />
  </:trigger>
</.select>
```

### LiveView

When connected to LiveView, use `on_value_change` and redirect in the callback. The payload includes `value` (list); use `Enum.at(value, 0)` for the destination.

```elixir
defmodule MyAppWeb.NavLive do
  use MyAppWeb, :live_view

  def handle_event("nav_change", %{"value" => value}, socket) do
    path = Enum.at(value, 0) || ~p"/"
    {:noreply, push_navigate(socket, to: path)}
  end

  def render(assigns) do
    ~H"""
    <.select
      id="nav-select"
      class="select"
      redirect
      on_value_change="nav_change"
      translation={%Corex.Select.Translation{placeholder: "Go to"}}
      items={Corex.List.new([
        %{label: "Account", id: ~p"/account"},
        %{label: "Settings", id: ~p"/settings"}
      ])}
    >
      <:trigger>
        <.heroicon name="hero-chevron-down" />
      </:trigger>
    </.select>
    """
  end
end
```

### Dynamic items

Grow or shrink options at runtime by updating a list assign and passing `Corex.List.new(@items)` as `items`. Select options are rebuilt from props after morph (not a LiveView stream consumer); use `Phoenix.LiveView.stream/3` only with components that render `@streams.*` (for example `data_table`).

```heex
<.select id="select-6" class="select" items={Corex.List.new(@items)}>
  <:label>Country</:label>
  <:trigger>
    <.heroicon name="hero-chevron-down" class="icon" />
  </:trigger>
</.select>
```

<!-- tabs-close -->

## Form

When using with Phoenix forms, set the form `id` in `to_form/2` (for example `to_form(changeset, as: :name, id: "my-form")`) and use `<.form for={@form}>`.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

### Multiple selection and `{:array, :string}` fields

With `multiple` and `field={f[:tags]}`, the hidden native `<select>` submits list params (`post[tags][]`), matching Phoenix's multi-select convention:

```elixir
%{"post" => %{"tags" => ["option1", "option2"]}}
```

Pair with `field :tags, {:array, :string}` in your schema. Single-select forms still submit one scalar through Zag's hidden select.

```heex
<.select
  field={@form[:tags]}
  class="select"
  multiple
  items={Corex.List.new([
    %{label: "Option 1", value: "option1"},
    %{label: "Option 2", value: "option2"}
  ])}
  translation={%Corex.Select.Translation{placeholder: "Choose tags"}}
>
  <:label>Tags</:label>
  <:trigger><.heroicon name="hero-chevron-down" /></:trigger>
  <:error :let={msg}>
    <.heroicon name="hero-exclamation-circle" class="icon" />
    {msg}
  </:error>
</.select>
```

For **free-form** tags (not limited to `items`), use [`Corex.TagsInput`](Corex.TagsInput.html) with the same `{:array, :string}` field type.

### Controller

Build the form from an Ecto changeset:

```elixir
def form_page(conn, _params) do
  form =
    %MyApp.Form.SelectForm{}
    |> MyApp.Form.SelectForm.changeset(%{})
    |> Phoenix.Component.to_form(as: :select_form, id: "select-form")
  render(conn, :form_page, form: form)
end
```

```heex
<.form :let={f} for={@form} action={@action} method="post">
  <.select
    field={f[:country]}
    class="select"
    translation={%Corex.Select.Translation{placeholder: "Select a country"}}
    items={Corex.List.new([
      %{label: "France", value: "fra", disabled: true},
      %{label: "Belgium", value: "bel"},
      %{label: "Germany", value: "deu"},
      %{label: "Netherlands", value: "nld"},
      %{label: "Switzerland", value: "che"},
      %{label: "Austria", value: "aut"}
    ])}
  >
    <:label>Your country of residence</:label>
    <:trigger>
      <.heroicon name="hero-chevron-down" />
    </:trigger>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.select>
  <button type="submit">Submit</button>
</.form>
```

### Live View

When using in a Live view you must add mode. Prefer building the form from an Ecto changeset (see "With Ecto changeset" below).

### With Ecto changeset

When using Ecto changeset for validation and inside a Live view you must enable the mode.

This allows the Live View to be the source of truth and the component to be in sync accordingly.

First create your schema and changeset:

```elixir
defmodule MyApp.Accounts.User do
  use Ecto.Schema
  import Ecto.Changeset

  schema "users" do
    field :name, :string
    field :country, :string
    timestamps(type: :utc_datetime)
  end

  def changeset(user, attrs) do
    user
    |> cast(attrs, [:name, :country])
    |> validate_required([:name, :country])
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
      <.select
        field={@form[:country]}
        class="select"
        translation={%Corex.Select.Translation{placeholder: "Select a country"}}
        items={Corex.List.new([
          %{label: "France", value: "fra"},
          %{label: "Belgium", value: "bel"},
          %{label: "Germany", value: "deu"}
        ])}
      >
        <:label>Your country of residence</:label>
        <:trigger>
          <.heroicon name="hero-chevron-down" />
        </:trigger>
        <:error :let={msg}>
          <.heroicon name="hero-exclamation-circle" class="icon" />
          {msg}
        </:error>
      </.select>
    </.form>
    """
  end
end
```

## API

Requires a stable `id` on `<.select>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set selection (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set selection (server) | `socket` |
| [`set_open/2`](#set_open/2) | Open or close menu (client) | `%Phoenix.LiveView.JS{}` |
| [`set_open/3`](#set_open/3) | Open or close menu (server) | `socket` |

<!-- tabs-open -->

### set_value

```heex
<.action phx-click={Corex.Select.set_value("select-api-bind", ["fra"])} class="button ui-size-sm">France</.action>
<.select id="select-api-bind" class="select" items={
  Corex.List.new([
    %{label: "France", value: "fra"},
    %{label: "Belgium", value: "bel"},
    %{label: "Germany", value: "deu"}
  ])
}>
  <:trigger><.heroicon name="hero-chevron-down" /></:trigger>
</.select>
```

```elixir
def handle_event("set_value", _, socket) do
  {:noreply, Corex.Select.set_value(socket, "select-api-srv", ["fra"])}
end
```

<!-- tabs-close -->

## Events

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="select_value_changed"` | Selection changes | `%{"id" => id, "value" => values, "path" => path, "items" => items}` |

<!-- tabs-open -->

### on_value_change

```heex
<.select id="select-8"
  class="select"
  items={Corex.List.new([
    %{label: "France", value: "fra"},
    %{label: "Belgium", value: "bel"},
    %{label: "Germany", value: "deu"}
  ])}
  on_value_change="select_value_changed"
>
  <:trigger><.heroicon name="hero-chevron-down" /></:trigger>
</.select>
```

```elixir
def handle_event("select_value_changed", %{"value" => value}, socket) do
  {:noreply, assign(socket, :selected, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="select-value-changed"` | Selection changes | `id`, `value`, `items` |

<!-- tabs-open -->

### on_value_change_client

```heex
<.select
  id="select-events-client"
  class="select"
  items={Corex.List.new([
    %{label: "France", value: "fra"},
    %{label: "Belgium", value: "bel"},
    %{label: "Germany", value: "deu"}
  ])}
  on_value_change_client="select-value-changed"
>
  <:trigger><.heroicon name="hero-chevron-down" /></:trigger>
</.select>
```

```javascript
document.getElementById("select-events-client")?.addEventListener("select-value-changed", (e) => {
  console.log(e.detail);
});
```

<!-- tabs-close -->

## Style

Target parts with `data-{scope}-{part}`:

```css
[data-select-root] {}
[data-select-control] {}
[data-select-label] {}
[data-select-input] {}
[data-select-error] {}
[data-select-trigger] {}
[data-select-item-group] {}
[data-select-item-group-label] {}
[data-select-item] {}
[data-select-item-text] {}
[data-select-item-indicator] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on `<.select class="select ...">`. Combine axes, for example `select ui-accent ui-size-lg` or `select ui-info ui-solid`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`), **Max height** (`ui-max-height-*` on the host; clamps content). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the trigger. Variant modifiers control trigger surface treatment. Default is subtle; add `ui-solid` for a filled trigger. Selected menu items still use the semantic palette.

<!-- tabs-open -->

### Semantic

Palette variables for select ink and fill. Does not change surface treatment by itself.

| Modifier | Classes |
| -------- | ------- |
| Default | `select` |
| Accent | `select ui-accent` |
| Brand | `select ui-brand` |
| Alert | `select ui-alert` |
| Success | `select ui-success` |
| Info | `select ui-info` |

### Variant

Visual treatment of the trigger surface. Combine with a semantic modifier for palette-driven ink and fill.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `select` or `select ui-accent` |
| Solid | `select ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `select ui-size-sm` |
| MD | `select ui-size-md` |
| LG | `select ui-size-lg` |
| XL | `select ui-size-xl` |

### Max height

Opt-in clamp on the dropdown content. Example: `select ui-max-height-xs`.

### Rounded

| Modifier | Classes |
| -------- | ------- |
| None | `select ui-rounded-none` |
| SM | `select ui-rounded-sm` |
| MD | `select ui-rounded-md` |
| LG | `select ui-rounded-lg` |
| XL | `select ui-rounded-xl` |
| Full | `select ui-rounded-full` |

### Max width

| Modifier | Classes |
| -------- | ------- |
| SM | `select max-w-sm` |
| MD | `select max-w-md` |
| LG | `select max-w-lg` |
| XL | `select max-w-xl` |

<!-- tabs-close -->
