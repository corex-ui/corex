defmodule Corex.PinInput do
  @moduledoc ~S'''
  PIN / OTP input for Phoenix LiveView forms. Behavior follows [Zag.js Pin Input](https://zagjs.com/components/react/pin-input).

  ## Anatomy

  ```heex
  <.pin_input count={4} class="pin-input">
    <:label>Code</:label>
  </.pin_input>
  ```

  Events, forms, API, and styling live in the [pin_input guide](components/pin_input.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, :api

  import Corex.Api.Doc

  import Corex.Component, only: [form_control_attrs: 0]

  alias Corex.PinInput.Connect

  alias Corex.PinInput.Translation
  alias Corex.Spec.Commands

  form_control_attrs()

  attr(:value, :list,
    default: nil,
    doc: "Initial value (list of single-character strings). Padded to `count` for the hook."
  )

  attr(:count, :integer, default: 4, doc: "Number of input boxes")
  attr(:mask, :boolean, default: false)
  attr(:otp, :boolean, default: false)
  attr(:blur_on_complete, :boolean, default: false)
  attr(:select_on_focus, :boolean, default: false)
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:orientation, :string, default: "vertical", values: ["horizontal", "vertical"])
  attr(:type, :string, default: "numeric", values: ["alphanumeric", "numeric", "alphabetic"])
  attr(:placeholder, :string, default: "○")
  attr(:on_value_change, :string, default: nil)
  attr(:on_value_change_client, :string, default: nil)
  attr(:on_value_complete, :string, default: nil)
  attr(:on_value_complete_client, :string, default: nil)

  attr(:translation, Corex.PinInput.Translation,
    default: nil,
    doc: "Override translatable strings"
  )

  attr(:errors, :list, default: [], doc: "Error messages to display (non-field API)")

  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  def pin_input(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    value = form_field_to_pin_list(field)
    value_str = Enum.join(value)

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, value)
    |> assign(:value_str, value_str)
    |> pin_input()
  end

  def pin_input(assigns) do
    translation = Translation.resolve(assigns.translation)

    value =
      case assigns[:value] do
        v when is_binary(v) -> String.graphemes(v)
        v -> v
      end

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (pin-input)")
      |> assign_new(:form_field, fn -> false end)
      |> assign_new(:field_used, fn -> false end)
      |> assign_new(:errors, fn -> [] end)
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign_new(:orientation, fn -> "horizontal" end)
      |> assign(:translation, translation)
      |> then(fn assigns ->
        assign(assigns, :value_present, assigns.form_field == true or not is_nil(value))
      end)
      |> assign(:value, coerce_string_list(value || []))

    assigns =
      assigns
      |> assign(:value_str, Enum.join(assigns.value))
      |> assign(
        :connect_props,
        Connect.props(%{
          id: assigns.id,
          form_field: assigns.form_field,
          field_used: assigns.field_used,
          value: if(assigns.value_present, do: assigns.value),
          count: assigns.count,
          disabled: assigns.disabled,
          invalid: assigns.invalid,
          required: assigns.required,
          read_only: assigns.read_only,
          mask: assigns.mask,
          otp: assigns.otp,
          blur_on_complete: assigns.blur_on_complete,
          select_on_focus: assigns.select_on_focus,
          name: assigns.name,
          form: assigns.form,
          dir: assigns.dir,
          orientation: assigns.orientation,
          type: assigns.type,
          placeholder: assigns.placeholder,
          on_value_change: assigns.on_value_change,
          on_value_change_client: assigns.on_value_change_client,
          on_value_complete: assigns.on_value_complete,
          on_value_complete_client: assigns.on_value_complete_client
        })
      )

    ~H"""
    <div
      id={@id}
      phx-hook="PinInput"
      {Corex.Hook.loading()}
      {@rest}
      {@connect_props}
    >
      <div {Connect.root(%{id: @id, dir: @dir, orientation: @orientation, read_only: @read_only})}>
        <label :if={@label != []} {Connect.label(%{id: @id, dir: @dir, orientation: @orientation})}>
          {render_slot(@label)}
        </label>
        <input {Connect.hidden_input(%{id: @id, name: @name, value: @value_str})} />
        <div {Connect.control(%{id: @id, dir: @dir, orientation: @orientation})}>
          <input
            :for={i <- 0..(@count - 1)}
            type="text"
            inputmode={@type}
            maxlength="1"
            autocomplete={if(@otp, do: "one-time-code", else: "off")}
            {Connect.input(%{id: @id, index: i, aria_label: Corex.Gettext.gettext(@translation.digit, digit: i + 1), dir: @dir, orientation: @orientation})}
          />
        </div>
      </div>
      <Corex.Component.Errors.field_errors scope="pin-input" errors={@errors} error={@error} />
    </div>
    """
  end

  defp form_field_to_pin_list(%Phoenix.HTML.FormField{} = field) do
    case field.value do
      nil ->
        []

      v when is_list(v) ->
        coerce_string_list(v)

      v when is_binary(v) ->
        v |> String.graphemes() |> coerce_string_list()

      v ->
        v |> to_string() |> String.graphemes() |> coerce_string_list()
    end
  end

  api_doc(
    "Replace cell values from `phx-click`. Dispatches `corex:pin-input:set-value`; `value` accepts a nonempty string list, a comma string, graphemes string, etc. (normalized like the form helper)."
  )

  @spec set_value(String.t(), term()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(pin_input_id, value) when is_binary(pin_input_id) do
    Commands.dispatch(pin_input_id, "pin-input", :set_value, %{
      value: Corex.Value.parse_string_list(value, "Corex.PinInput.set_value/2", graphemes: true)
    })
  end

  api_doc("Replace cell values from `handle_event` (`pin_input_set_value`).")

  def set_value(socket, pin_input_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(pin_input_id) do
    Commands.push(socket, "pin-input", :set_value, %{
      id: pin_input_id,
      value: Corex.Value.parse_string_list(value, "Corex.PinInput.set_value/2", graphemes: true)
    })
  end

  api_doc("Clear all cells from `phx-click`. Dispatches `corex:pin-input:clear`.")

  @spec clear(String.t()) :: Phoenix.LiveView.JS.t()
  @spec clear(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def clear(pin_input_id) when is_binary(pin_input_id) do
    Commands.dispatch(pin_input_id, "pin-input", :clear, %{})
  end

  api_doc("Clear all cells from `handle_event` (`pin_input_clear`).")

  def clear(socket, pin_input_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(pin_input_id) do
    Commands.push(socket, "pin-input", :clear, %{id: pin_input_id})
  end

  api_doc(
    "Read the current value from `phx-click`. Dispatches `corex:pin-input:value`. Optional `respond_to:` `:server`, `:client`, or `:both`."
  )

  @spec value(String.t()) :: Phoenix.LiveView.JS.t()
  @spec value(String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec value(Phoenix.LiveView.Socket.t(), String.t(), keyword()) :: Phoenix.LiveView.Socket.t()
  def value(pin_input_id, opts) when is_binary(pin_input_id) and is_list(opts) do
    Commands.dispatch(pin_input_id, "pin-input", :value, respond_to_fields(opts))
  end

  api_doc("Same as [`value/2`](#value/2) with default `respond_to:`.")
  def value(pin_input_id) when is_binary(pin_input_id), do: value(pin_input_id, [])

  api_doc(
    "Read the current value from `handle_event` (`pin_input_value`). Same replies as [`value/2`](#value/2)."
  )

  def value(socket, pin_input_id, opts \\ [])
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(pin_input_id) and
             is_list(opts) do
    Commands.push(
      socket,
      "pin-input",
      :value,
      Map.merge(%{id: pin_input_id}, respond_to_fields(opts))
    )
  end
end
