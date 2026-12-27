defmodule Corex.FileUpload do
  @moduledoc ~S'''
  File upload for Phoenix LiveView. Behavior follows [Zag.js File Upload](https://zagjs.com/components/react/file-upload).
  Use `multipart` on the parent form and read `%Plug.Upload{}` from params in a **controller** action, as in [Phoenix file uploads](https://hexdocs.pm/phoenix/file_uploads.html).

  LiveView `phx-submit` cannot transport raw multipart file bytes over the WebSocket; use a controller route for classic `Plug.Upload`, or [`allow_upload/3`](https://hexdocs.pm/phoenix_live_view/uploads.html) for LiveView-native uploads with [`Corex.FileUploadLive`](Corex.FileUploadLive.html) (`<.file_upload_live>`). Do not combine this Zag component with [`live_file_input`](https://hexdocs.pm/phoenix_live_view/Phoenix.Component.html#live_file_input/1) on the same file control.

  ## Anatomy

  ```heex
  <.file_upload name="document" class="file-upload">
    <:close>
      <.heroicon name="hero-x-mark" />
    </:close>
  </.file_upload>
  ```

  Events, forms, API, and styling live in the [file_upload guide](components/file_upload.html).
  '''
  @doc type: :component
  use Phoenix.Component
  use Corex.Component, :form

  import Corex.Api.Doc

  alias Corex.FileUpload.Connect
  alias Corex.FileUpload.Translation
  alias Corex.Spec.Commands

  form_control_attrs(
    except: [:controlled],
    docs: [
      id: "Stable id for the file upload root; set automatically when using field",
      field: "Form field for id, name, form, invalid, and required wiring",
      name: "The name attribute of the hidden file input",
      form: "The id of the form this control belongs to",
      read_only: "Whether the file upload is read-only",
      required: "Whether at least one file is required"
    ]
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc: "Text direction (ltr or rtl)"
  )

  attr(:max_files, :integer,
    default: 1,
    doc: "Maximum number of files the user may select"
  )

  attr(:max_file_size, :integer,
    default: nil,
    doc: "Maximum file size in bytes; omit for no limit"
  )

  attr(:min_file_size, :integer,
    default: nil,
    doc: "Minimum file size in bytes; omit for no limit"
  )

  attr(:allow_drop, :boolean,
    default: true,
    doc: "Whether drag-and-drop onto the dropzone is enabled"
  )

  attr(:prevent_document_drop, :boolean,
    default: true,
    doc: "When true, prevents dropping files on the document outside the dropzone"
  )

  attr(:accept, :string,
    default: nil,
    doc: "Comma-separated MIME types or extensions (e.g. image/*,.pdf)"
  )

  attr(:directory, :boolean,
    default: false,
    doc: "When true, allow selecting a directory instead of individual files"
  )

  attr(:on_file_change, :string,
    default: nil,
    doc: "Server event when the accepted file list changes"
  )

  attr(:on_file_change_client, :string,
    default: nil,
    doc: "Client event name when the accepted file list changes"
  )

  attr(:on_file_accept, :string,
    default: nil,
    doc: "Server event when a file passes validation"
  )

  attr(:on_file_accept_client, :string,
    default: nil,
    doc: "Client event name when a file passes validation"
  )

  attr(:on_file_reject, :string,
    default: nil,
    doc: "Server event when a file fails validation"
  )

  attr(:on_file_reject_client, :string,
    default: nil,
    doc: "Client event name when a file fails validation"
  )

  attr(:translation, Corex.FileUpload.Translation,
    default: nil,
    doc: "Override translatable strings"
  )

  attr(:errors, :list,
    default: [],
    doc: "List of error messages when not using field="
  )

  attr(:rest, :global)

  slot(:label, required: false, doc: "Label above the dropzone") do
    attr(:class, :string, required: false)
  end

  slot(:dropzone,
    required: false,
    doc: "Custom dropzone content; defaults to translation dropzone text"
  )

  slot(:open,
    required: false,
    doc: "Custom open-picker trigger; defaults to translation open text"
  )

  slot(:close, required: true, doc: "Remove control for each accepted file entry") do
    attr(:class, :string, required: false)
  end

  slot(:error,
    required: false,
    doc: "Error message content; receives the message as slot argument"
  ) do
    attr(:class, :string, required: false)
  end

  def file_upload(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    assigns
    |> Corex.FormField.assign_form_field(field)
    |> file_upload()
  end

  def file_upload(assigns) do
    translation = Translation.resolve(Map.get(assigns, :translation))

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (file-upload)")
      |> assign_new(:form_field, fn -> false end)
      |> assign_new(:field_used, fn -> false end)
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign_new(:max_files, fn -> 1 end)
      |> assign_new(:max_file_size, fn -> nil end)
      |> assign_new(:min_file_size, fn -> nil end)
      |> assign_new(:allow_drop, fn -> true end)
      |> assign_new(:prevent_document_drop, fn -> true end)
      |> assign_new(:accept, fn -> nil end)
      |> assign_new(:directory, fn -> false end)
      |> assign_new(:errors, fn -> [] end)
      |> assign(:translation, translation)

    sentinel_name = file_upload_sentinel_name(assigns)

    assigns = assign(assigns, :sentinel_name, sentinel_name)

    ~H"""
    <div
      id={@id}
      phx-hook="FileUpload"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        form_field: @form_field,
        field_used: @field_used,
        disabled: @disabled,
        invalid: @invalid,
        read_only: @read_only,
        required: @required,
        name: @sentinel_name,
        submit_name: @name,
        form: @form,
        dir: @dir,
        max_files: @max_files,
        max_file_size: @max_file_size,
        min_file_size: @min_file_size,
        allow_drop: @allow_drop,
        prevent_document_drop: @prevent_document_drop,
        accept: @accept,
        directory: @directory,
        on_file_change: @on_file_change,
        on_file_change_client: @on_file_change_client,
        on_file_accept: @on_file_accept,
        on_file_accept_client: @on_file_accept_client,
        on_file_reject: @on_file_reject,
        on_file_reject_client: @on_file_reject_client,
        dropzone: @translation.dropzone
      })}
    >
      <template
        id={"#{@id}-item-close-template"}
        data-file-upload-item-close-template
      >
        {render_slot(@close)}
      </template>
      <div {Connect.root(%{id: @id, dir: @dir, read_only: @read_only})}>
        <label :if={@label != []} {Connect.label(%{id: @id, dir: @dir})}>
          {render_slot(@label)}
        </label>
        <div data-file-upload-region>
          <input
            :if={@name}
            {Connect.input_sentinel(%{id: @id, name: @sentinel_name, form: @form})}
          />
          <input
            {Connect.hidden_input(%{id: @id, disabled: @disabled, name: @name, form: @form})}
          />
          <div {Connect.dropzone(%{id: @id})}>
            <%= if @dropzone != [] do %>
              {render_slot(@dropzone)}
            <% else %>
              <span>{@translation.dropzone}</span>
            <% end %>
          </div>
          <button {Connect.trigger(%{id: @id, dir: @dir})}>
            <%= if @open != [] do %>
              {render_slot(@open)}
            <% else %>
              {@translation.open}
            <% end %>
          </button>
        </div>
        <ul
          phx-update="ignore"
          {Connect.item_group(%{id: @id, type: "accepted", dir: @dir, disabled: @disabled})}
        >
        </ul>
      </div>
      <Corex.Component.Errors.field_errors scope="file-upload" errors={@errors} error={@error} />
    </div>
    """
  end

  api_doc(
    "Drop every accepted file entry from `phx-click`. Dispatches `corex:file-upload:clear-files`."
  )

  @spec clear_files(String.t()) :: Phoenix.LiveView.JS.t()
  @spec clear_files(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def clear_files(file_upload_id) when is_binary(file_upload_id) do
    Commands.dispatch(file_upload_id, "file-upload", :clear_files, %{})
  end

  api_doc("Clear accepted files from `handle_event` (`file_upload_clear_files`).")

  def clear_files(socket, file_upload_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(file_upload_id) do
    Commands.push(socket, "file-upload", :clear_files, %{"id" => file_upload_id})
  end

  api_doc(
    "Remove rejected entries from `phx-click`. Dispatches `corex:file-upload:clear-rejected`."
  )

  @spec clear_rejected_files(String.t()) :: Phoenix.LiveView.JS.t()
  @spec clear_rejected_files(Phoenix.LiveView.Socket.t(), String.t()) ::
          Phoenix.LiveView.Socket.t()
  def clear_rejected_files(file_upload_id) when is_binary(file_upload_id) do
    Commands.dispatch(file_upload_id, "file-upload", :clear_rejected, %{})
  end

  api_doc("Clear rejected files from `handle_event` (`file_upload_clear_rejected`).")

  def clear_rejected_files(socket, file_upload_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(file_upload_id) do
    Commands.push(socket, "file-upload", :clear_rejected, %{"id" => file_upload_id})
  end

  api_doc("Open the OS file picker from `phx-click`. Dispatches `corex:file-upload:open`.")

  @spec open_file_picker(String.t()) :: Phoenix.LiveView.JS.t()
  @spec open_file_picker(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def open_file_picker(file_upload_id) when is_binary(file_upload_id) do
    Commands.dispatch(file_upload_id, "file-upload", :open, %{})
  end

  api_doc("Open the OS file picker from `handle_event` (`file_upload_open`).")

  def open_file_picker(socket, file_upload_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(file_upload_id) do
    Commands.push(socket, "file-upload", :open, %{"id" => file_upload_id})
  end

  defp file_upload_sentinel_name(assigns), do: assigns.name
end
