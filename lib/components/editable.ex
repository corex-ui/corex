defmodule Corex.Editable do
  @moduledoc ~S'''
  Inline editable text for Phoenix LiveView forms. Behavior follows [Zag.js Editable](https://zagjs.com/components/react/editable).

  ## Anatomy

  ```heex
  <.editable value="Click to edit" class="editable">
  </.editable>
  ```

  Events, forms, API, and styling live in the [editable guide](components/editable.html).
  '''
  @doc type: :component
  use Phoenix.Component
  use Corex.Component, :form

  import Corex.Api.Doc

  alias Phoenix.HTML.Form

  alias Corex.Editable.Connect
  alias Corex.Editable.Translation
  alias Corex.Spec.Commands

  form_control_attrs(
    except: [:controlled],
    docs: [
      id: "The id of the editable component",
      field: "A form field struct, e.g. f[:text] or @form[:text]",
      name: "The name attribute for form submission",
      form: "The id of the form this input belongs to",
      read_only: "Whether the editable is read-only"
    ]
  )

  attr(:value, :string, default: "", doc: "Initial preview text (Zag defaultValue)")

  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"], doc: "Text direction")
  attr(:orientation, :string, default: "vertical", values: ["horizontal", "vertical"])
  attr(:default_edit, :boolean, default: false, doc: "Initial edit state")
  attr(:placeholder, :string, default: nil, doc: "Placeholder text when value is empty")

  attr(:activation_mode, :string,
    default: nil,
    values: [nil, "dblclick", "focus"],
    doc: "How to activate edit mode"
  )

  attr(:select_on_focus, :boolean, default: true, doc: "Whether to select all text on focus")
  attr(:on_value_change, :string, default: nil, doc: "Server event name when value changes")

  attr(:on_value_change_client, :string,
    default: nil,
    doc: "Client event name when value changes"
  )

  attr(:translation, Corex.Editable.Translation,
    default: nil,
    doc: "Override translatable strings"
  )

  attr(:errors, :list, default: [], doc: "List of error messages to display")

  attr(:rest, :global)

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  def editable(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, value_to_string(Form.normalize_value("text", field.value)))
    |> editable()
  end

  def editable(assigns) do
    translation = Translation.resolve(assigns.translation)

    value_s = value_to_string(Form.normalize_value("text", assigns[:value]))

    empty = String.trim(value_s) == ""
    editing = assigns[:default_edit] || false
    value_text = if(empty, do: assigns[:placeholder] || "", else: value_s)

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (editable)")
      |> assign_new(:form_field, fn -> false end)
      |> assign_new(:field_used, fn -> false end)
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign_new(:orientation, fn -> "horizontal" end)
      |> assign(:translation, translation)
      |> assign(:value, value_s)
      |> assign(:content_value, value_s)
      |> assign(:empty, empty)
      |> assign(:editing, editing)
      |> assign(:value_text, value_text)

    ~H"""
    <div
      id={@id}
      phx-hook="Editable"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        form_field: @form_field,
        field_used: @field_used,
        value: @value,
        disabled: @disabled,
        read_only: @read_only,
        required: @required,
        invalid: @invalid,
        name: @name,
        form: @form,
        dir: @dir,
        orientation: @orientation,
        default_edit: @default_edit,
        placeholder: @placeholder,
        activation_mode: @activation_mode,
        select_on_focus: @select_on_focus,
        on_value_change: @on_value_change,
        on_value_change_client: @on_value_change_client
      })}
    >
      <input type="text" {Connect.input(%{id: @id, disabled: @disabled, value: @content_value, placeholder: @placeholder, name: @name, form: @form, required: @required, read_only: @read_only, editing: @editing, aria_label: @translation.input, dir: @dir, orientation: @orientation})} />
      <span {Connect.preview(%{id: @id, dir: @dir, value_text: @value_text, empty: @empty, editing: @editing, aria_label: @translation.edit, orientation: @orientation})}>
        {@value_text}
      </span>
      <Corex.Component.Errors.field_errors scope="editable" errors={@errors} error={@error} />
    </div>
    """
  end

  defp value_to_string(nil), do: ""

  defp value_to_string(v), do: to_string(v)

  api_doc("Set the visible text value from a control (`phx-click`).")

  @spec set_value(String.t(), String.t()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), String.t()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(editable_id, value)
      when is_binary(editable_id) and is_binary(value) do
    Commands.dispatch(editable_id, "editable", :set_value, %{value: value})
  end

  api_doc("Set the value from `handle_event`.")

  def set_value(socket, editable_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(editable_id) and
             is_binary(value) do
    Commands.push(socket, "editable", :set_value, %{
      id: editable_id,
      value: value
    })
  end
end
