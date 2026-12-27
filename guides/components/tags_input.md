# Tags Input

Tags input for Phoenix LiveView forms. Behavior follows [Zag.js Tags Input](https://zagjs.com/components/react/tags-input).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.tags_input id="tags-input" class="tags-input" value={["alpha", "beta"]}>
  <:close><.heroicon name="hero-x-mark" /></:close>
</.tags_input>
```

### With label

```heex
<.tags_input id="tags-input-2" class="tags-input" value={["alpha", "beta"]}>
  <:label>Tags</:label>
  <:close><.heroicon name="hero-x-mark" /></:close>
</.tags_input>
```

### Translation

```heex
<.tags_input id="tags-input-3"
  class="tags-input"
  value={["lorem", "duis"]}
  translation={%Corex.TagsInput.Translation{
    placeholder: "Add lorem or duis",
    delete_tag_trigger_label: "Remove %{tag}",
    tag_edited: "Edit %{tag}. Press enter to save or escape to cancel."
  }}
>
  <:label>Keywords</:label>
  <:close><.heroicon name="hero-x-mark" /></:close>
</.tags_input>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.tags_input>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_value/2`](#set_value/2) | Set tag list (client) | `%Phoenix.LiveView.JS{}` |
| [`set_value/3`](#set_value/3) | Set tag list (server) | `socket` |
| [`add_value/2`](#add_value/2) | Add one tag (client) | `%Phoenix.LiveView.JS{}` |
| [`add_value/3`](#add_value/3) | Add one tag (server) | `socket` |
| [`remove_value/2`](#remove_value/2) | Remove one tag (client) | `%Phoenix.LiveView.JS{}` |
| [`remove_value/3`](#remove_value/3) | Remove one tag (server) | `socket` |
| [`clear_value/1`](#clear_value/1) | Clear all tags (client) | `%Phoenix.LiveView.JS{}` |
| [`clear_value/2`](#clear_value/2) | Clear all tags (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.tags_input>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_value_change="tags_value_changed"` | Tag list changes | `%{"id" => id, "value" => tags}` |
| `on_value_invalid="tags_value_invalid"` | Invalid tag or max overflow | `%{"id" => id, "reason" => reason}` |

<!-- tabs-open -->

### on_value_change

```heex
<.tags_input id="tags-input-6"
  class="tags-input"
  value={["lorem", "duis", "donec"]}
  on_value_change="tags_value_changed"
>
  <:label>Tags</:label>
  <:close><.heroicon name="hero-x-mark" /></:close>
</.tags_input>
```

```elixir
def handle_event("tags_value_changed", %{"id" => _id, "value" => value}, socket) do
  {:noreply, assign(socket, :tags, value)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_value_change_client="tags-client-changed"` | Tag list changes | `id`, `value` |
| `on_value_invalid_client="tags-client-invalid"` | Invalid tag or max | `id`, `reason` |

## Patterns

Pass `value` for the initial tag list on mount. The machine owns updates after that unless you use [`set_value/2`](#set_value/2) or form `field`.

## Form

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

With `field={f[:tags]}`, each tag is submitted as its own request param (`post[tags][]`), so Phoenix receives a **list**:

```elixir
%{"post" => %{"tags" => ["alpha", "beta"]}}
```

Use an Ecto field typed `{:array, :string}` (or cast a list in your changeset). A `:string` column with comma-splitting in the changeset is not supported by this component.

When there are no tags, the component still submits one `name[]` hidden input (empty string) so the form param is present. Phoenix decodes that as `[""]`; Ecto `cast/3` on `{:array, :string}` turns it into `[]`.

`validate_required/3` alone does not treat an empty list as blank. Pair `{:array, :string}` with `validate_length(:tags, min: 1)` (or equivalent) so cleared tags surface errors.

The `delimiter` attribute only controls how **new** tags are split when typing or pasting in the control (default `,`). It does not affect form submission.

In LiveView, rebuild the form from the changeset on `phx-change` so validation stays in sync. Use `field={@form[:tags]}` only.

```elixir
embedded_schema do
  field :tags, {:array, :string}
end

def changeset(profile, attrs) do
  profile
  |> cast(attrs, [:tags])
  |> validate_required([:tags])
  |> validate_length(:tags, min: 1)
end
```

```heex
<.form for={@form} phx-change="validate" phx-submit="save">
  <.tags_input field={@form[:tags]} class="tags-input">
    <:label>Keywords</:label>
    <:close><.heroicon name="hero-x-mark" /></:close>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" />
      {msg}
    </:error>
  </.tags_input>
  <.action type="submit" class="button ui-accent">Save</.action>
</.form>
```

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `tags-input.css`, then set `class="tags-input"` on `<.tags_input>`.

```css
[data-tags-input-root] {}
[data-tags-input-control] {}
[data-tags-input-input] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.tags_input>`). Combine axes, for example `tags-input ui-accent ui-size-lg`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables for focus and accent ink on the typing field and tag chips. The typing surface stays the shared `ui-input` treatment. Tags input has no variant axis.

<!-- tabs-open -->

### Semantic

Palette for focus and accent ink on the typing field and tag chips.

| Modifier | Classes |
| -------- | ------- |
| Default | `tags-input` |
| Accent | `tags-input ui-accent` |
| Brand | `tags-input ui-brand` |
| Alert | `tags-input ui-alert` |
| Info | `tags-input ui-info` |
| Success | `tags-input ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `tags-input ui-size-sm` |
| MD | `tags-input ui-size-md` |
| LG | `tags-input ui-size-lg` |
| XL | `tags-input ui-size-xl` |

<!-- tabs-close -->
