# Avatar

Avatar image with fallback for Phoenix LiveView. Behavior follows [Zag.js Avatar](https://zagjs.com/components/react/avatar).
## Anatomy

<!-- tabs-open -->

### Fallback

```heex
<.avatar id="avatar-1" src="" class="avatar">
  <:fallback>
    <span class="font-semibold">AB</span>
  </:fallback>
</.avatar>
```

### Value slot

Override fallback body and receive the current `src` as `value`. When `:value` is omitted, `<:fallback>` is used.

```heex
<.avatar id="avatar-2" src="https://corex-ui.com/images/avatar.png" alt="" class="avatar">
  <:value :let={src}>
    {if src, do: "IMG", else: " - "}
  </:value>
</.avatar>
```

### Pending

With `pending={true}`, the hook and `<img>` are not mounted until `pending={false}`. Use `:loading` or `avatar_skeleton/1`.

```heex
<.avatar id="avatar-3" pending class="avatar">
  <:loading><span class="text-sm">Loading</span></:loading>
</.avatar>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.avatar>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_src/2`](#set_src/2) | Set image URL (client) | `%Phoenix.LiveView.JS{}` |
| [`set_src/3`](#set_src/3) | Set image URL (server) | `socket` |
| [`loaded/1`](#loaded/1) | Read loaded state (client) | `%Phoenix.LiveView.JS{}` |
| [`loaded/2`](#loaded/2) | Read loaded state with `respond_to` (client) | `%Phoenix.LiveView.JS{}` |
| [`loaded/3`](#loaded/3) | Read loaded state (server) | `socket` |

For `loaded`, use `respond_to: :server | :client | :both`. LiveView receives `corex:avatar:loaded-response`; the DOM receives `corex:avatar:loaded`.

## Events

Pick an event name and pass it to `on_*` on `<.avatar>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_status_change="avatar_status_changed"` | Image load status changes | `%{"id" => id, "status" => "loaded" \| "error"}` |

<!-- tabs-open -->

### on_status_change

```heex
<.avatar id="avatar-6"
  class="avatar"
  src="https://corex-ui.com/images/avatar.png"
  alt="Avatar"
  on_status_change="avatar_status_changed"
>
  <:fallback>JD</:fallback>
</.avatar>
```

```elixir
def handle_event("avatar_status_changed", %{"id" => _id, "status" => status}, socket) do
  {:noreply, assign(socket, :avatar_status, status)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_status_change_client="avatar-status-changed"` | Image load status changes | `id`, `status` |

<!-- tabs-open -->

### on_status_change_client

```heex
<.avatar
  id="avatar-events-client"
  class="avatar"
  src="https://corex-ui.com/images/avatar.png"
  on_status_change_client="avatar-status-changed"
>
  <:fallback>JD</:fallback>
</.avatar>
```

```javascript
const el = document.getElementById("avatar-events-client");
el?.addEventListener("avatar-status-changed", (e) => console.log(e.detail));
```

<!-- tabs-close -->

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `avatar.css`, then set `class="avatar"` on `<.avatar>`.

```css
[data-avatar-root] {}
[data-avatar-image] {}
[data-avatar-fallback] {}
[data-avatar-skeleton] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.avatar>`).

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the fallback surface. Variant modifiers control fallback surface treatment. Default is subtle; add `ui-solid` for a filled fallback chip.

<!-- tabs-open -->

### Semantic

| Modifier | Classes |
| -------- | ------- |
| Default | `avatar` |
| Accent | `avatar ui-accent` |
| Brand | `avatar ui-brand` |
| Alert | `avatar ui-alert` |
| Info | `avatar ui-info` |
| Success | `avatar ui-success` |

### Variant

Visual treatment of `[data-avatar-fallback]`.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `avatar` or `avatar ui-accent` |
| Solid | `avatar ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `avatar ui-size-sm` |
| MD | `avatar ui-size-md` |
| LG | `avatar ui-size-lg` |
| XL | `avatar ui-size-xl` |

### Radius

Default is a circle (`rounded-full`). Override with `ui-rounded-*`.

| Modifier | Classes |
| -------- | ------- |
| Default | `avatar` |
| None | `avatar ui-rounded-none` |
| SM | `avatar ui-rounded-sm` |
| MD | `avatar ui-rounded-md` |
| LG | `avatar ui-rounded-lg` |
| XL | `avatar ui-rounded-xl` |
| Full | `avatar ui-rounded-full` |

<!-- tabs-close -->
