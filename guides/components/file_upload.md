# File Upload

File upload for Phoenix LiveView. Behavior follows [Zag.js File Upload](https://zagjs.com/components/react/file-upload).
Use `multipart` on the parent form and read `%Plug.Upload{}` from params in a **controller** action, as in [Phoenix file uploads](https://hexdocs.pm/phoenix/file_uploads.html).

LiveView `phx-submit` cannot transport raw multipart file bytes over the WebSocket; use a controller route for classic `Plug.Upload`, or [`allow_upload/3`](https://hexdocs.pm/phoenix_live_view/uploads.html) for LiveView-native uploads with [`Corex.FileUploadLive`](Corex.FileUploadLive.html) (`<.file_upload_live>`). Do not combine this Zag component with [`live_file_input`](https://hexdocs.pm/phoenix_live_view/Phoenix.Component.html#live_file_input/1) on the same file control.

## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.file_upload id="file-upload" name="document" class="file-upload">
  <:close>
    <.heroicon name="hero-x-mark" />
  </:close>
</.file_upload>
```

### With label

```heex
<.file_upload id="file-upload-2" name="document" class="file-upload">
  <:label>Files</:label>
  <:close>
    <.heroicon name="hero-x-mark" />
  </:close>
</.file_upload>
```

### Custom slots

```heex
<.file_upload id="file-upload-3" name="document" class="file-upload">
  <:dropzone>
    <span>Custom dropzone</span>
  </:dropzone>
  <:open>
    <span>Custom trigger</span>
  </:open>
  <:close>
    <.heroicon name="hero-x-mark" />
  </:close>
</.file_upload>
```

### Multipart form (controller)

```heex
<.form for={@form} action={~p"/file-upload/form"} method="post" multipart>
  <input type="hidden" name="file_upload_changeset[_sent]" value="1" />
  <.file_upload field={@form[:attachment]} class="file-upload">
    <:label>Attachment</:label>
    <:close>
      <.heroicon name="hero-x-mark" />
    </:close>
    <:error :let={msg}>
      <.heroicon name="hero-exclamation-circle" class="icon" />
      {msg}
    </:error>
  </.file_upload>
  <.action type="submit" class="button ui-accent w-full">Submit</.action>
</.form>
```

<!-- tabs-close -->

Use `multipart` on the parent form so `%Plug.Upload{}` is available on the server for classic uploads. Optional hidden `_sent` supports `used_input?` when validating empty submits.

## API

Requires a stable `id` on `<.file_upload>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`clear_files/1`](#clear_files/1) | Clear accepted files (client) | `%Phoenix.LiveView.JS{}` |
| [`clear_files/2`](#clear_files/2) | Clear accepted files (server) | `socket` |
| [`clear_rejected_files/1`](#clear_rejected_files/1) | Clear rejected list (client) | `%Phoenix.LiveView.JS{}` |
| [`clear_rejected_files/2`](#clear_rejected_files/2) | Clear rejected list (server) | `socket` |
| [`open_file_picker/1`](#open_file_picker/1) | Open native picker (client) | `%Phoenix.LiveView.JS{}` |
| [`open_file_picker/2`](#open_file_picker/2) | Open native picker (server) | `socket` |

## Events

Pick an event name and pass it to `on_*` on `<.file_upload>`. Rejected files are not listed in the DOM; use `on_file_reject` to react to validation failures.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_file_change="files_changed"` | Accepted file list changes | `%{"id" => id, ...}` |
| `on_file_accept="file_accepted"` | File passes validation | `%{"id" => id, ...}` |
| `on_file_reject="file_rejected"` | File fails validation | `%{"id" => id, ...}` |

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_file_change_client="files-changed"` | Accepted list changes | `id`, file metadata |
| `on_file_accept_client="file-accepted"` | File accepted | `id`, file metadata |
| `on_file_reject_client="file-rejected"` | File rejected | `id`, reason |

## Form

See **Multipart form** under Anatomy. Use `field={f[:attachment]}` inside `<.form multipart>`.

For cross-cutting invalid styling and error presentation, see the [Forms](forms.html) guide.

## Style

Target parts with `data-{scope}-{part}`, or use Corex Design: import tokens and `file-upload.css`, then set `class="file-upload"` on `<.file_upload>`.

```css
[data-file-upload-root] {}
[data-file-upload-trigger] {}
[data-file-upload-dropzone] {}
[data-file-upload-item-remove-trigger] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on the host (`class` on `<.file_upload>`). Combine axes, for example `file-upload ui-accent ui-size-lg` or `file-upload ui-info ui-solid`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Variant** (`ui-solid`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on the trigger and dropzone chrome. Variant modifiers control trigger surface treatment. Default is subtle; add `file-upload ui-solid` for a filled trigger.

<!-- tabs-open -->

### Semantic

Palette variables for trigger and dropzone ink and fill. Does not change surface treatment by itself.

| Modifier | Classes |
| -------- | ------- |
| Default | `file-upload` |
| Accent | `file-upload ui-accent` |
| Brand | `file-upload ui-brand` |
| Alert | `file-upload ui-alert` |
| Info | `file-upload ui-info` |
| Success | `file-upload ui-success` |

### Variant

Visual treatment of the open/trigger control. Combine with a semantic modifier for palette-driven ink and fill.

| Modifier | Classes |
| -------- | ------- |
| Subtle (default) | `file-upload` or `file-upload ui-accent` |
| Solid | `file-upload ui-accent ui-solid` |

### Size

| Modifier | Classes |
| -------- | ------- |
| SM | `file-upload ui-size-sm` |
| MD | `file-upload ui-size-md` |
| LG | `file-upload ui-size-lg` |
| XL | `file-upload ui-size-xl` |

<!-- tabs-close -->
