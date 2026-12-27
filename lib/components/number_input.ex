defmodule Corex.NumberInput do
  @moduledoc ~S'''
  Number input for Phoenix LiveView forms. Behavior follows [Zag.js Number Input](https://zagjs.com/components/react/number-input).

  ## Anatomy

  ```heex
  <.number_input class="number-input">
    <:label>Quantity</:label>
    <:decrement_trigger><.heroicon name="hero-chevron-down" class="icon" /></:decrement_trigger>
    <:increment_trigger><.heroicon name="hero-chevron-up" class="icon" /></:increment_trigger>
  </.number_input>
  ```

  Events, forms, API, and styling live in the [number_input guide](components/number_input.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, [:api, :form]

  import Corex.Api.Doc

  alias Phoenix.HTML.Form

  alias Corex.NumberInput.Connect

  alias Corex.NumberInput.Format

  alias Corex.NumberInput.Translation

  alias Corex.Selectors

  alias Corex.Spec.Commands
  alias Phoenix.LiveView.JS

  form_control_attrs(
    except: [:controlled],
    docs: [
      field: "A form field struct, e.g. f[:age] or @form[:age]"
    ]
  )

  attr(:value, :string, default: nil)
  attr(:min, :float, default: nil)
  attr(:max, :float, default: nil)
  attr(:step, :float, default: 1.0)
  attr(:allow_mouse_wheel, :boolean, default: false)

  attr(:on_value_change, :string, default: nil)
  attr(:on_value_change_client, :string, default: nil)
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:orientation, :string, default: "vertical", values: ["horizontal", "vertical"])

  attr(:translation, Corex.NumberInput.Translation,
    default: nil,
    doc: "Override translatable strings"
  )

  attr(:errors, :list, default: [], doc: "List of error messages to display")
  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot :decrement_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :increment_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  def number_input(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    step = Map.get(assigns, :step, 1.0)

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, Form.normalize_value("number", field.value))
    |> assign_value_formats(step)
    |> number_input()
  end

  def number_input(assigns) do
    validate_triggers!(assigns)

    translation = Translation.resolve(assigns.translation)

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (number-input)")
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign_new(:orientation, fn -> "horizontal" end)
      |> assign_new(:form_field, fn -> false end)
      |> assign(:translation, translation)
      |> assign(:value, Form.normalize_value("number", assigns[:value]))
      |> assign_value_formats(assigns.step)

    ~H"""
    <div
      id={@id}
      phx-hook="NumberInput"
      {Corex.Hook.loading()}
      {Connect.props(%{
        id: @id,
        form_field: @form_field,
        value: @value,
        min: @min,
        max: @max,
        step: @step,
        disabled: @disabled,
        read_only: @read_only,
        invalid: @invalid,
        required: @required,
        allow_mouse_wheel: @allow_mouse_wheel,
        name: @name,
        form: @form,
        on_value_change: @on_value_change,
        on_value_change_client: @on_value_change_client,
        dir: @dir,
        orientation: @orientation
      })}
      {@rest}
    >
      <input
        :if={@name}
        id={"#{@id}:hidden-input"}
        type="number"
        hidden
        aria-hidden="true"
        tabindex="-1"
        name={@name}
        value={@submit_value || ""}
        data-number-input-hidden-input={@id}
        phx-mounted={JS.ignore_attributes(["value"], to: Selectors.css_id("#{@id}:hidden-input"))}
      />
      <div {Connect.root(%{id: @id, dir: @dir, orientation: @orientation, read_only: @read_only})}>
        <label :if={@label != []} {Connect.label(%{id: @id, dir: @dir, orientation: @orientation})}>
          {render_slot(@label)}
        </label>
        <div {Connect.control(%{id: @id, dir: @dir, orientation: @orientation})}>
          <input
            value={@display_value || ""}
            {Connect.input(%{
              id: @id,
              disabled: @disabled,
              required: @required,
              dir: @dir,
              orientation: @orientation,
              aria_label: if(@label == [], do: @translation.input, else: nil)
            })}
          />
          <div
            :if={@increment_trigger != [] and @decrement_trigger != []}
            phx-update="ignore"
            {Connect.trigger_group(%{id: @id, dir: @dir, orientation: @orientation})}
          >
            <button type="button" {Connect.increment_trigger(%{id: @id, aria_label: @translation.increase, dir: @dir, orientation: @orientation})}>
              {render_slot(@increment_trigger)}
            </button>
            <button type="button" {Connect.decrement_trigger(%{id: @id, aria_label: @translation.decrease, dir: @dir, orientation: @orientation})}>
              {render_slot(@decrement_trigger)}
            </button>
          </div>
        </div>
      </div>
      <Corex.Component.Errors.field_errors scope="number-input" errors={@errors} error={@error} />
    </div>
    """
  end

  defp validate_triggers!(assigns) do
    inc = Map.get(assigns, :increment_trigger, [])
    dec = Map.get(assigns, :decrement_trigger, [])

    cond do
      inc == [] and dec == [] ->
        :ok

      inc != [] and dec != [] ->
        :ok

      true ->
        raise ArgumentError,
              "Corex.NumberInput requires both :increment_trigger and :decrement_trigger slots, or neither"
    end
  end

  defp assign_value_formats(assigns, step) do
    raw = Map.get(assigns, :value)

    display =
      case formatted_string(raw, &Format.format_display(&1, step)) do
        "" -> nil
        s -> s
      end

    submit =
      case formatted_string(raw, &Format.format_submit(&1, step)) do
        "" -> nil
        s -> s
      end

    assigns
    |> assign(:display_value, display)
    |> assign(:submit_value, submit)
    |> assign(:value, submit)
  end

  defp formatted_string(nil, _formatter), do: ""
  defp formatted_string("", _formatter), do: ""

  defp formatted_string(raw, formatter), do: formatter.(raw)

  api_doc(
    "Replace the formatted value from `phx-click`. Dispatches `corex:number-input:set-value` with a numeric `value`."
  )

  @spec set_value(String.t(), String.t()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), String.t()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(number_input_id, value)
      when is_binary(number_input_id) and (is_number(value) or is_binary(value)) do
    Commands.dispatch(number_input_id, "number-input", :set_value, %{
      value: normalize_api_number!(value)
    })
  end

  api_doc("Replace the formatted value from `handle_event` (`number_input_set_value`).")

  def set_value(socket, number_input_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(number_input_id) and
             (is_number(value) or is_binary(value)) do
    Commands.push(socket, "number-input", :set_value, %{
      id: number_input_id,
      value: normalize_api_number!(value)
    })
  end

  api_doc("Clear the value from `phx-click`. Dispatches `corex:number-input:clear-value`.")

  @spec clear_value(String.t()) :: Phoenix.LiveView.JS.t()
  @spec clear_value(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def clear_value(number_input_id) when is_binary(number_input_id) do
    Commands.dispatch(number_input_id, "number-input", :clear_value, %{})
  end

  api_doc("Clear the value from `handle_event` (`number_input_clear_value`).")

  def clear_value(socket, number_input_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(number_input_id) do
    Commands.push(socket, "number-input", :clear_value, %{id: number_input_id})
  end

  api_doc("Increment from `phx-click`. Dispatches `corex:number-input:increment`.")

  @spec increment(String.t()) :: Phoenix.LiveView.JS.t()
  @spec increment(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def increment(number_input_id) when is_binary(number_input_id) do
    Commands.dispatch(number_input_id, "number-input", :increment, %{})
  end

  api_doc("Increment from `handle_event` (`number_input_increment`).")

  def increment(socket, number_input_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(number_input_id) do
    Commands.push(socket, "number-input", :increment, %{id: number_input_id})
  end

  api_doc("Decrement from `phx-click`. Dispatches `corex:number-input:decrement`.")

  @spec decrement(String.t()) :: Phoenix.LiveView.JS.t()
  @spec decrement(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def decrement(number_input_id) when is_binary(number_input_id) do
    Commands.dispatch(number_input_id, "number-input", :decrement, %{})
  end

  api_doc("Decrement from `handle_event` (`number_input_decrement`).")

  def decrement(socket, number_input_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(number_input_id) do
    Commands.push(socket, "number-input", :decrement, %{id: number_input_id})
  end

  api_doc("Snap to minimum from `phx-click`. Dispatches `corex:number-input:set-to-min`.")

  @spec set_to_min(String.t()) :: Phoenix.LiveView.JS.t()
  @spec set_to_min(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def set_to_min(number_input_id) when is_binary(number_input_id) do
    Commands.dispatch(number_input_id, "number-input", :set_to_min, %{})
  end

  api_doc("Snap to minimum from `handle_event` (`number_input_set_to_min`).")

  def set_to_min(socket, number_input_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(number_input_id) do
    Commands.push(socket, "number-input", :set_to_min, %{id: number_input_id})
  end

  api_doc("Snap to maximum from `phx-click`. Dispatches `corex:number-input:set-to-max`.")

  @spec set_to_max(String.t()) :: Phoenix.LiveView.JS.t()
  @spec set_to_max(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def set_to_max(number_input_id) when is_binary(number_input_id) do
    Commands.dispatch(number_input_id, "number-input", :set_to_max, %{})
  end

  api_doc("Snap to maximum from `handle_event` (`number_input_set_to_max`).")

  def set_to_max(socket, number_input_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(number_input_id) do
    Commands.push(socket, "number-input", :set_to_max, %{id: number_input_id})
  end

  api_doc("Focus the value field from `phx-click`. Dispatches `corex:number-input:focus`.")

  @spec focus(String.t()) :: Phoenix.LiveView.JS.t()
  @spec focus(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def focus(number_input_id) when is_binary(number_input_id) do
    Commands.dispatch(number_input_id, "number-input", :focus, %{})
  end

  api_doc("Focus the value field from `handle_event` (`number_input_focus`).")

  def focus(socket, number_input_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(number_input_id) do
    Commands.push(socket, "number-input", :focus, %{id: number_input_id})
  end

  api_doc(
    "Read machine state from `phx-click`. Dispatches `corex:number-input:state`. Optional `respond_to:` `:server`, `:client`, or `:both`."
  )

  @spec state(String.t()) :: Phoenix.LiveView.JS.t()
  @spec state(String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec state(Phoenix.LiveView.Socket.t(), String.t(), keyword()) :: Phoenix.LiveView.Socket.t()
  def state(number_input_id, opts) when is_binary(number_input_id) and is_list(opts) do
    Commands.dispatch(number_input_id, "number-input", :state, respond_to_fields(opts))
  end

  api_doc("Same as [`state/2`](#state/2) with default `respond_to:`.")
  def state(number_input_id) when is_binary(number_input_id), do: state(number_input_id, [])

  api_doc(
    "Read machine state from `handle_event` (`number_input_state`). Same replies as [`state/2`](#state/2); server-only unless you also use [`state/2`](#state/2) for a DOM reply."
  )

  def state(socket, number_input_id, opts \\ [])
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(number_input_id) and
             is_list(opts) do
    Commands.push(
      socket,
      "number-input",
      :state,
      Map.merge(%{id: number_input_id}, respond_to_fields(opts))
    )
  end

  defp normalize_api_number!(value) when is_integer(value), do: value * 1.0
  defp normalize_api_number!(value) when is_float(value), do: value

  defp normalize_api_number!(value) when is_binary(value) do
    trimmed = String.trim(value)

    case Float.parse(trimmed) do
      {n, _} -> n
      :error -> raise ArgumentError, "expected a number, got: #{inspect(value)}"
    end
  end
end
