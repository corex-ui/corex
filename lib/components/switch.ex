defmodule Corex.Switch do
  @moduledoc ~S'''
  Switch for Phoenix LiveView forms. Behavior follows [Zag.js Switch](https://zagjs.com/components/react/switch).

  ## Anatomy

  ```heex
  <.switch class="switch" aria_label="Enable notifications" />
  ```

  Events, forms, API, and styling live in the [switch guide](components/switch.html).
  '''
  @doc type: :component
  use Phoenix.Component

  import Corex.Api.Doc

  import Corex.Component, only: [form_control_attrs: 1]

  alias Corex.Checkable.Helpers, as: CheckableHelpers

  alias Corex.Switch.Connect

  alias Phoenix.HTML.Form

  alias Corex.Spec.Commands

  @doc """
  Renders a switch component.
  """

  form_control_attrs(
    docs: [
      id: "The id of the switch, useful for API to identify the switch",
      name: "The name of the switch input for form submission",
      form: "The form id to associate the switch with",
      field:
        "A form field struct retrieved from the form, for example: @form[:email]. Automatically sets id, name, checked state, and errors from the form field"
    ]
  )

  attr(:checked, :boolean,
    default: nil,
    doc: "The initial checked state or the checked state"
  )

  attr(:aria_label, :string,
    default: "Label",
    doc: "The accessible label for the switch"
  )

  attr(:value, :string,
    default: "true",
    doc: "The value of the switch when checked"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc:
      "The direction of the switch. When nil, derived from document (html lang + config :rtl_locales)"
  )

  attr(:orientation, :string,
    default: "horizontal",
    values: ["vertical", "horizontal"],
    doc: "Layout orientation for CSS (vertical or horizontal)"
  )

  attr(:on_checked_change, :string,
    default: nil,
    doc: "The server event name when the checked state changes"
  )

  attr(:on_checked_change_client, :string,
    default: nil,
    doc: "The client event name when the checked state changes"
  )

  attr(:errors, :list,
    default: [],
    doc: "List of error messages to display"
  )

  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)

    attr(:position, :atom,
      required: false,
      values: [:pre, :post],
      doc:
        "Place the label before (:pre) or after (:post) the control. Defaults to :post when omitted."
    )
  end

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  def switch(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    assigns =
      assigns
      |> Corex.FormField.assign_form_field(field)
      |> assign(:checked, Form.normalize_value("checkbox", field.value))

    switch(assigns)
  end

  def switch(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (switch)")
      |> assign_new(:name, fn -> nil end)
      |> assign_new(:form, fn -> nil end)
      |> assign_new(:form_field, fn -> false end)
      |> then(fn assigns ->
        assign(
          assigns,
          :checked_present,
          assigns.form_field == true or not is_nil(assigns.checked)
        )
      end)
      |> assign(:checked, CheckableHelpers.normalize_checked(assigns.checked))

    ~H"""
    <div
      id={@id}
      phx-hook="Switch"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        form_field: @form_field,
        checked: if(@checked_present, do: @checked),
        name: @name,
        form: @form,
        dir: @dir,
        orientation: @orientation,
        read_only: @read_only,
        invalid: @invalid,
        required: @required,
        on_checked_change: @on_checked_change,
        on_checked_change_client: @on_checked_change_client,
        label: @aria_label,
        disabled: @disabled,
        value: @value
      })}
    >
      <input type="hidden" name={@name} value="false" disabled={@disabled} />

      <label {Connect.root(%{id: @id, dir: @dir, checked: @checked, orientation: @orientation, read_only: @read_only})}>
        <input
          {Connect.hidden_input(%{id: @id, name: @name, checked: @checked, disabled: @disabled, required: @required, invalid: @invalid, value: @value})}
        />
        <span
          :for={label <- @label}
          :if={Map.get(label, :position, :post) == :pre}
          class={Map.get(label, :class, nil)}
          {Connect.label(%{id: @id, dir: @dir, checked: @checked, orientation: @orientation})}
        >
          {render_slot(@label)}
        </span>
        <span {Connect.control(%{id: @id, dir: @dir, checked: @checked, orientation: @orientation})}>
          <span {Connect.thumb(%{id: @id, dir: @dir, checked: @checked, orientation: @orientation})}></span>
        </span>
        <span
          :for={label <- @label}
          :if={Map.get(label, :position, :post) == :post}
          class={Map.get(label, :class, nil)}
          {Connect.label(%{id: @id, dir: @dir, checked: @checked, orientation: @orientation})}
        >
          {render_slot(@label)}
        </span>
        <span
          :if={@label == [] and @aria_label}
          style={Corex.Attrs.visually_hidden_style()}
          {Connect.label(%{id: @id, dir: @dir, checked: @checked, orientation: @orientation})}
        >
          {@aria_label}
        </span>
      </label>
      <Corex.Component.Errors.field_errors scope="switch" errors={@errors} error={@error} />
    </div>
    """
  end

  api_doc("Set checked state from a control (`phx-click`).")

  @spec set_checked(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec set_checked(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  def set_checked(switch_id, checked) when is_binary(switch_id) and is_boolean(checked) do
    Commands.dispatch(switch_id, "switch", :set_checked, %{checked: checked})
  end

  api_doc("Set checked state from `handle_event`.")

  def set_checked(socket, switch_id, checked)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(switch_id) and
             is_boolean(checked) do
    Commands.push(socket, "switch", :set_checked, %{id: switch_id, checked: checked})
  end

  api_doc("Toggle checked state from a control (`phx-click`).")

  @spec toggle_checked(String.t()) :: Phoenix.LiveView.JS.t()
  @spec toggle_checked(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def toggle_checked(switch_id) when is_binary(switch_id) do
    Commands.dispatch(switch_id, "switch", :toggle_checked)
  end

  api_doc("Toggle checked state from `handle_event`.")

  def toggle_checked(socket, switch_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(switch_id) do
    Commands.push(socket, "switch", :toggle_checked, %{id: switch_id})
  end
end
