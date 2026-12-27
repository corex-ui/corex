# Native Input

Unified native input component based on  [Phoenix Core Components](https://hexdocs.pm/phoenix/components.html#corecomponents)
Used for text, textarea, date, datetime-local, time, month, week, email, url, tel, search, color, number, password, checkbox, radio, and select.
Optional icon slot and shared styling via `data-native-input-*`.
Uses the same part attributes as Corex components (`data-native-input-root`, label, control, input, error).

The icon slot is ignored for textarea, date/time types, color, number, checkbox, radio, and select.

For text, email, url, tel, search, and password the icon slot is shown when provided.

## Anatomy

### Basic

```heex
<.native_input id="native-input" type="text" name="user[name]" class="native-input">
  <:label>Name</:label>
</.native_input>
```

### With icon

```heex
<.native_input id="native-input-2" type="email" name="user[email]" class="native-input">
  <:label>Email</:label>
  <:icon><.heroicon name="hero-envelope" class="icon" /></:icon>
</.native_input>
```

### Textarea (icon slot ignored)

```heex
<.native_input id="native-input-3" type="textarea" name="user[bio]" class="native-input">
  <:label>Bio</:label>
</.native_input>
```

### Checkbox, select, radio

```heex
<.native_input id="native-input-4" type="checkbox" name="user[agree]" class="native-input">
  <:label>I agree</:label>
</.native_input>
<.native_input id="native-input-5" type="select" name="user[role]" options={["Admin": "admin", "User": "user"]} prompt="Choose role" class="native-input">
  <:label>Role</:label>
</.native_input>
<.native_input id="native-input-6" type="radio" name="user[size]" options={["Small": "s", "Medium": "m", "Large": "l"]} value="m" class="native-input">
  <:label>Size</:label>
</.native_input>
```

### With form field

Use `field={f[:key]}` or `field={@form[:key]}` with a form built from an Ecto changeset. Set the form `id` in `to_form/2` and use `<.form for={@form}>`. See the Checkbox or NumberInput component docs for the full Controller and Live View pattern.

```heex
<.form for={@form}
  class="flex flex-col gap-space-lg w-full max-w-xl"
>
  <.native_input type="email" field={@form[:email]} class="native-input">
    <:label>Email</:label>
    <:error :let={msg}>{msg}</:error>
  </.native_input>
</.form>
```

## Read-only

Pass `read_only={true}` or `readonly` in global attributes. Both set `data-readonly` on the root for Corex CSS and the HTML `readonly` attribute on the input.

```heex
<.native_input id="native-input-7" type="text" name="user[code]" read_only class="native-input">
  <:label>Code</:label>
</.native_input>
```

## Form

Use `field={f[:email]}` inside `<.form>` with a changeset-backed form.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide. With `field={@form[:…]}`, pass `auto_invalid` for alert borders from visible errors, or `invalid={true}` to force the alert state.

For `type="select"` with `multiple`, the field name is suffixed with `[]` so Ecto `{:array, :string}` receives a list (same Phoenix convention as [`Corex.Select`](Corex.Select.html) `multiple`).

```heex
<.form for={@form} phx-change="validate">
  <.native_input type="email" field={@form[:email]} class="native-input">
    <:label>Email</:label>
    <:error :let={msg}>{msg}</:error>
  </.native_input>
</.form>
```

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `native-input.css`, then set `class="native-input"` on `<.native_input>`.

```css
[data-native-input-root] {}
[data-native-input-label] {}
[data-native-input-control] {}
[data-native-input-icon] {}
[data-native-input-input] {}
[data-native-input-error] {}
```

The root has `data-no-icon` when no icon is shown (icon slot empty or type is textarea/date/time), so the input uses full-width padding. Use the class `native-input` for default Corex styling.

If you wish to use the default Corex styling, you can use the class `native-input` on the component.
This requires the `corex_design` dependency and `mix corex.design.build`; import the component css file.

```css
@import "../corex/corex.css";
```

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables for focus and accent ink on the field. The input surface stays the shared `ui-input` treatment. Native input has no variant axis. Checkbox and radio inputs keep their dedicated styling.

<!-- tabs-open -->

### Semantic

Palette for focus and accent ink on the field.

| Modifier | Classes |
| -------- | ------- |
| Default | `native-input` |
| Accent | `native-input ui-accent` |
| Brand | `native-input ui-brand` |
| Alert | `native-input ui-alert` |
| Info | `native-input ui-info` |
| Success | `native-input ui-success` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `native-input ui-size-sm` |
| MD | `native-input ui-size-md` |
| LG | `native-input ui-size-lg` |
| XL | `native-input ui-size-xl` |

<!-- tabs-close -->
