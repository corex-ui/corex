# Toast

Toast notifications for Phoenix LiveView. Behavior follows [Zag.js Toast](https://zagjs.com/components/react/toast).
Replace layout flash groups with `<.toast_group>` and drive toasts from LiveView or the client API.

## Anatomy

### Layout flash

```heex
<.toast_group id="layout-toast" flash={@flash} class="toast">
  <:loading>
    <.heroicon name="hero-arrow-path" />
  </:loading>
</.toast_group>
```

### Flash defaults

```heex
<.toast_group
  id="layout-toast"
  class="toast"
  flash={@flash}
  flash_info={%{title: "Success", type: :success, duration: 5000}}
  flash_error={%{title: "Error", type: :error, duration: :infinity}}
/>
```

## API

Target a toast group by its DOM `id` on `<.toast_group>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`create/5`](#create/5) | Create toast (client) | `%Phoenix.LiveView.JS{}` |
| [`create/6`](#create/6) | Create toast (server) | `socket` |
| [`update/3`](#update/3) | Update toast (client) | `%Phoenix.LiveView.JS{}` |
| [`update/4`](#update/4) | Update toast (server) | `socket` |
| [`remove/2`](#remove/2) | Remove toast immediately (client) | `%Phoenix.LiveView.JS{}` |
| [`remove/3`](#remove/3) | Remove toast immediately (server) | `socket` |
| [`dismiss/2`](#dismiss/2) | Dismiss with lifecycle (client) | `%Phoenix.LiveView.JS{}` |
| [`dismiss/3`](#dismiss/3) | Dismiss with lifecycle (server) | `socket` |

<!-- tabs-open -->

### create (client)

```heex
<.action
  phx-click={Corex.Toast.create("layout-toast", "Info", "Info description", :info, [])}
  class="button ui-size-sm"
>
  Info
</.action>
```

### create (server)

```elixir
def handle_event("create_info_toast", _, socket) do
  {:noreply,
   Corex.Toast.create(
     socket,
     "layout-toast",
     "Info",
     "Info description",
     :info,
     duration: 5000
   )}
end
```

<!-- tabs-close -->

`create` opts: `duration`, `loading: true`, `id: "stable-id"`, `priority:` `1`–`8`, `action:` map with `label` (string or `~H` / safe HTML), optional `event` / `value` / `to` / `dismiss`, optional `class`.

**`:action` is server-only.** Pass it on `create/6` / `update/4` (`push_event`). Client
bindings (`create/5`, `update/3`) and DOM `CustomEvent`s ignore `:action` so untrusted
scripts cannot inject HTML labels or LiveView commands.

HTML action labels (`~H` / `{:safe, _}`) are rendered with `innerHTML` in the client.
Pass **developer-controlled** markup only — never pipe untrusted user input into
safe HTML labels.

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `toast.css`, then set `class="toast"` on `<.toast_group>`.

```css
[data-toast-group] {}
[data-toast-root] {}
[data-toast-title] {}
[data-toast-description] {}
[data-toast-close-trigger] {}
[data-toast-action-trigger] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the group host (`class` on `<.toast_group>`).

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on action triggers and content panels.

<!-- tabs-open -->

### Semantic

| Modifier | Classes |
| -------- | ------- |
| Default | `toast` |
| Accent | `toast ui-accent` |
| Brand | `toast ui-brand` |
| Alert | `toast ui-alert` |
| Info | `toast ui-info` |
| Success | `toast ui-success` |


<!-- tabs-close -->
