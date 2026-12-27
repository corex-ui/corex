# File Upload Live

LiveView uploads wrapper that shares [`Corex.FileUpload`](Corex.FileUpload.html) layout tokens (`data-file-upload-*`) and styling.

Use after [`allow_upload/3`](https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html#allow_upload/3). Pass `upload={@uploads.name}` and `upload_name` matching the atom given to `allow_upload`. Renders [`live_file_input`](https://hexdocs.pm/phoenix_live_view/Phoenix.Component.html#live_file_input/1) and `phx-drop-target`; **no** Zag `FileUpload` hook. Do not combine this component with `<.file_upload>` on the same file control.

Forms must bind [`phx-change`](https://hexdocs.pm/phoenix_live_view/uploads.html) (and typically `phx-submit`) as in the [uploads guide](https://hexdocs.pm/phoenix_live_view/uploads.html). For shared form patterns, see the [Forms](forms.html) guide.

## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<form phx-change="validate">
  <.file_upload_live upload={@uploads.document} upload_name={:document} class="file-upload">
    <:close>
      <.heroicon name="hero-x-mark" />
    </:close>
  </.file_upload_live>
</form>
```

### With label

```heex
<form phx-change="validate">
  <.file_upload_live upload={@uploads.document} upload_name={:document} class="file-upload">
    <:label>Files</:label>
    <:close>
      <.heroicon name="hero-x-mark" />
    </:close>
  </.file_upload_live>
</form>
```

### Custom slots

```heex
<form phx-change="validate">
  <.file_upload_live upload={@uploads.document} upload_name={:document} class="file-upload">
    <:dropzone>
      <span>Custom dropzone</span>
    </:dropzone>
    <:open>
      <span>Custom trigger</span>
    </:open>
    <:close>
      <.heroicon name="hero-x-mark" />
    </:close>
  </.file_upload_live>
</form>
```

### Form with submit

```heex
<form phx-change="validate" phx-submit="save"
  class="flex flex-col gap-space-lg w-full max-w-xl"
>
  <.file_upload_live upload={@uploads.attachment} upload_name={:attachment} class="file-upload">
    <:label>Attachment</:label>
    <:close>
      <.heroicon name="hero-x-mark" />
    </:close>
  </.file_upload_live>
  <.action type="submit" class="button ui-accent">Submit</.action>
</form>
```

```elixir
def mount(_params, _session, socket) do
  {:ok,
   allow_upload(socket, :attachment,
     accept: ~W(.jpg .jpeg .png .pdf .txt),
     max_entries: 3,
     max_file_size: 8_000_000
   )}
end

def handle_event("validate", _params, socket), do: {:noreply, socket}

def handle_event("save", _params, socket) do
  _results =
    consume_uploaded_entries(socket, :attachment, fn %{path: path}, entry ->
      File.rm!(path)
      {:ok, entry.client_name}
    end)

  {:noreply, socket}
end

def handle_event("file_upload_live_cancel", params, socket) do
  {:noreply, Corex.FileUploadLive.cancel_upload_from_params(socket, :attachment, params)}
end
```

<!-- tabs-close -->

### LiveView setup

```elixir
def mount(_params, _session, socket) do
  {:ok,
   allow_upload(socket, :document,
     accept: ~w(.jpg .jpeg .png .pdf),
     max_entries: 3,
     max_file_size: 8_000_000
   )}
end

def handle_event("file_upload_live_cancel", params, socket) do
  {:noreply, Corex.FileUploadLive.cancel_upload_from_params(socket, :document, params)}
end
```

The `upload_name` atom must match the name passed to `allow_upload/3`. Implement `file_upload_live_cancel` so remove-entry works; optional `cancel_event` on the component overrides the event name.
