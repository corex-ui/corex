# Dialog

Modal dialog for Phoenix LiveView. Behavior follows [Zag.js Dialog](https://zagjs.com/components/react/dialog).
## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.dialog id="dialog-1" class="dialog">
  <:trigger>Open</:trigger>
  <:content>
    <p>Minimal content.</p>
  </:content>
  <:close_trigger>
    <.heroicon name="hero-x-mark" class="icon" />
  </:close_trigger>
</.dialog>
```

### Title and description

```heex
<.dialog id="dialog-2" class="dialog">
  <:trigger>Open Dialog</:trigger>
  <:title>Dialog Title</:title>
  <:description>
    Short description of what this dialog is for.
  </:description>
  <:content>
    <p>Body content.</p>
  </:content>
  <:close_trigger>
    <.heroicon name="hero-x-mark" class="icon" />
  </:close_trigger>
</.dialog>
```

### Actions in content

```heex
<.dialog id="dialog-anatomy-actions" class="dialog">
  <:trigger>Open Dialog</:trigger>
  <:title>Confirm</:title>
  <:description>Choose an action to continue.</:description>
  <:content>
    <p>Are you sure you want to continue?</p>
    <div class="flex flex-wrap justify-end gap-space-sm mt-space-lg">
      <.action phx-click={Corex.Dialog.set_open("dialog-anatomy-actions", false)} class="button ui-size-sm">
        Cancel
      </.action>
      <.action phx-click={Corex.Dialog.set_open("dialog-anatomy-actions", false)} class="button ui-size-sm ui-solid">
        Continue
      </.action>
    </div>
  </:content>
  <:close_trigger>
    <.heroicon name="hero-x-mark" class="icon" />
  </:close_trigger>
</.dialog>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.dialog>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_open/2`](#set_open/2) | Set open state (client) | `%Phoenix.LiveView.JS{}` |
| [`set_open/3`](#set_open/3) | Set open state (server) | `socket` |

<!-- tabs-open -->

### set_open

```heex
<.action phx-click={Corex.Dialog.set_open("dialog-api", true)} class="button ui-size-sm">
  Open Dialog
</.action>
<.dialog id="dialog-api" class="dialog">
  <:trigger>Open Dialog</:trigger>
  <:title>Dialog Title</:title>
  <:description>Dialog description.</:description>
  <:content>
    <p>Dialog content</p>
    <.action phx-click={Corex.Dialog.set_open("dialog-api", false)} class="button ui-size-sm">
      Close
    </.action>
  </:content>
  <:close_trigger>
    <.heroicon name="hero-x-mark" class="icon" />
  </:close_trigger>
</.dialog>
```

```elixir
def handle_event("open_dialog", _, socket) do
  {:noreply, Corex.Dialog.set_open(socket, "dialog-api", true)}
end
```

<!-- tabs-close -->

## Events

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_open_change="dialog_open_changed"` | Open state changes | `%{"id" => id, "open" => open, "previousOpen" => previous}` |

<!-- tabs-open -->

### on_open_change

```heex
<.dialog id="dialog-4" class="dialog" on_open_change="dialog_open_changed">
  <:trigger>Open Dialog</:trigger>
  <:title>Dialog Title</:title>
  <:content>
    <p>Dialog content</p>
  </:content>
  <:close_trigger>
    <.heroicon name="hero-x-mark" class="icon" />
  </:close_trigger>
</.dialog>
```

```elixir
def handle_event("dialog_open_changed", %{"id" => id, "open" => open}, socket) do
  {:noreply, assign(socket, :dialog_open, open)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_open_change_client="dialog-open-changed"` | Open state changes | `id`, `open`, `previousOpen` |

<!-- tabs-open -->

### on_open_change_client

```heex
<.dialog id="dialog-events-client" class="dialog" on_open_change_client="dialog-open-changed">
  <:trigger>Open</:trigger>
  <:content><p>Content</p></:content>
  <:close_trigger><.heroicon name="hero-x-mark" class="icon" /></:close_trigger>
</.dialog>
```

```javascript
document.getElementById("dialog-events-client")?.addEventListener("dialog-open-changed", (e) => {
  console.log(e.detail);
});
```

<!-- tabs-close -->

## Animation

Set `animation` on `<.dialog>` (`instant`, `js`, or `custom`).

<!-- tabs-open -->

### Instant

```heex
<.dialog id="dialog" class="dialog" modal animation="instant">
  <:trigger>Open</:trigger>
  <:title>Instant</:title>
  <:content>
    <p>Native show and hide without JS transitions.</p>
  </:content>
  <:close_trigger>
    <.heroicon name="hero-x-mark" class="icon" />
  </:close_trigger>
</.dialog>
```

### JS

Web Animations API via `animation_options` (`Corex.Animation.Scale`).

```heex
<.dialog id="dialog-2"
  class="dialog"
  modal
  animation="js"
  animation_options={%Corex.Animation.Scale{duration: 0.3, easing: "ease-out"}}
>
  <:trigger>Open</:trigger>
  <:title>JS</:title>
  <:content><p>Scaled open and close.</p></:content>
  <:close_trigger><.heroicon name="hero-x-mark" class="icon" /></:close_trigger>
</.dialog>
```

### Custom

Set `animation="custom"` and `on_open_change_client`. The hook does not toggle `hidden`; listen for:

    // event.detail — DialogOpenChangedDetail
    { id, open, previousOpen }

```heex
<.dialog id="dialog-3"
  class="dialog"
  animation="custom"
  on_open_change_client="my-dialog-open-changed"
>
  <:trigger>Open</:trigger>
  <:title>Custom</:title>
  <:content>
    <p>Motion animates open and close.</p>
  </:content>
  <:close_trigger>
    <.heroicon name="hero-x-mark" class="icon" />
  </:close_trigger>
</.dialog>
```

```javascript
import { animate } from "motion"
import {
  findDialogBackdrop,
  findDialogContent,
  animateScaleOpen,
  animateScaleClose,
} from "corex"

document.addEventListener("my-dialog-open-changed", (e) => {
  const { id, open } = e.detail
  const root = document.getElementById(id)
  if (!root) return
  const backdrop = findDialogBackdrop(root)
  const content = findDialogContent(root)
  if (open) {
    if (backdrop) animateScaleOpen(backdrop, { animator: animate, duration: 0.5, easing: "ease-out" })
    if (content) animateScaleOpen(content, { animator: animate, duration: 0.7, easing: [0.16, 1, 0.3, 1] })
  } else {
    if (backdrop) animateScaleClose(backdrop, { animator: animate, duration: 0.4, easing: "ease-in" })
    if (content) animateScaleClose(content, { animator: animate, duration: 0.35, easing: "ease-in" })
  }
})
```

<!-- tabs-close -->

## Alert dialog

Use `role="alertdialog"` with explicit modal and dismiss behavior. Set `initial_focus` to the id of the least destructive action.

<!-- tabs-open -->

```heex
<.dialog
  id="delete-item-alert"
  class="dialog"
  role="alertdialog"
  modal
  close_on_interact_outside={false}
  initial_focus="delete-item-alert-cancel"
  final_focus="delete-item-alert:trigger"
>
  <:trigger>Delete item</:trigger>
  <:title>Delete this item?</:title>
  <:description>This action cannot be undone.</:description>
  <:content>
    <div class="flex flex-wrap justify-end gap-space-sm mt-space-lg">
      <.action id="delete-item-alert-cancel" phx-click={Corex.Dialog.set_open("delete-item-alert", false)} class="button ui-size-sm">
        Cancel
      </.action>
      <.action phx-click={Corex.Dialog.set_open("delete-item-alert", false)} class="button ui-size-sm ui-alert">
        Delete
      </.action>
    </div>
  </:content>
</.dialog>
```

<!-- tabs-close -->

## Focus

`initial_focus` is the `id` of a focusable element inside the dialog (for example a cancel `.action`). When omitted, Zag focuses the first focusable element in the content.

`final_focus` is the `id` of the element to receive focus when the dialog closes (for example the trigger: `my-dialog:trigger`). When omitted, Zag restores focus to the element that had focus before the dialog opened.

## Style

Stack modifiers on the host (`class` on `<.dialog>`).

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the trigger and title. Variant modifiers control trigger and content panel surface treatment. Default is subtle; add `ui-solid` for a filled trigger or panel.

When `prevent_scroll` is enabled, Zag sets `--scrollbar-width` on the document root. Fixed or sticky app chrome can compensate with `calc(... + var(--scrollbar-width, 0px))` at the app level; Corex does not apply this globally.

<!-- tabs-open -->

### Default

```heex
<.dialog id="dialog-4" class="dialog">
  <:trigger>Open</:trigger>
  <:title>Default</:title>
  <:content><p>Default size.</p></:content>
  <:close_trigger><.heroicon name="hero-x-mark" class="icon" /></:close_trigger>
</.dialog>
```

### Small

```heex
<.dialog id="dialog-5" class="dialog ui-size-sm">
  <:trigger>Open</:trigger>
  <:title>Small</:title>
  <:content><p>Compact dialog.</p></:content>
  <:close_trigger><.heroicon name="hero-x-mark" class="icon" /></:close_trigger>
</.dialog>
```

### Large

```heex
<.dialog id="dialog-6" class="dialog ui-size-lg">
  <:trigger>Open</:trigger>
  <:title>Large</:title>
  <:content><p>Spacious dialog.</p></:content>
  <:close_trigger><.heroicon name="hero-x-mark" class="icon" /></:close_trigger>
</.dialog>
```

### Radius

```heex
<.dialog id="dialog-7" class="dialog ui-rounded-xl">
  <:trigger>Open</:trigger>
  <:title>Rounded panel</:title>
  <:content><p>Corner radius on the content panel and close trigger.</p></:content>
  <:close_trigger><.heroicon name="hero-x-mark" class="icon" /></:close_trigger>
</.dialog>
```

### Side

```heex
<.dialog id="dialog-8" class="dialog dialog--side" modal>
  <:trigger>Open</:trigger>
  <:title>Side panel</:title>
  <:content><p>Slides in from the edge.</p></:content>
  <:close_trigger><.heroicon name="hero-x-mark" class="icon" /></:close_trigger>
</.dialog>
```

<!-- tabs-close -->
