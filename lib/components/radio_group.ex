defmodule Corex.RadioGroup do
  @moduledoc ~S'''
  Radio group for Phoenix LiveView forms. Behavior follows [Zag.js Radio Group](https://zagjs.com/components/react/radio-group).

  ## Anatomy

  ```heex
  <.radio_group
    name="rg-minimal"
    class="radio-group"
    items={[
      %{value: "lorem", label: "Lorem ipsum dolor sit amet"},
      %{value: "duis", label: "Duis dictum gravida odio ac pharetra?"},
      %{value: "donec", label: "Donec condimentum ex mi"}
    ]}
  >
    <:label>Choose one</:label>
  </.radio_group>
  ```

  Events, forms, API, and styling live in the [radio_group guide](components/radio_group.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, [:api, :form]

  import Corex.Api.Doc

  alias Phoenix.LiveView

  alias Corex.RadioGroup.Connect
  alias Corex.Spec.Commands

  form_control_attrs(
    docs: [
      field: "A form field, e.g. f[:choice] or @form[:choice]"
    ]
  )

  attr(:value, :string, default: nil)
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:orientation, :string, default: "vertical", values: ["horizontal", "vertical"])
  attr(:on_value_change, :string, default: nil)
  attr(:on_value_change_client, :string, default: nil)

  attr(:items, :list,
    required: true,
    doc: "List of [value, label] or %{value: ..., label: ..., disabled: ..., invalid: ...}"
  )

  attr(:errors, :list, default: [], doc: "Error messages to display (non-field API)")
  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot :item_control, required: false do
    attr(:class, :string, required: false)
  end

  slot :item, required: false do
    attr(:class, :string, required: false)
  end

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  def radio_group(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, radio_field_value(field.value))
    |> assign(:form_field, true)
    |> do_radio_group()
  end

  def radio_group(assigns) do
    assigns
    |> assign_new(:form_field, fn -> false end)
    |> do_radio_group()
  end

  defp radio_field_value(value) when value in [nil, ""], do: nil
  defp radio_field_value(value), do: to_string(value)

  defp do_radio_group(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (radio-group)")
      |> assign_new(:errors, fn -> [] end)
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign(:items, normalize_radio_items(assigns.items))

    ~H"""
    <div
      id={@id}
      phx-hook="RadioGroup"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        form_field: @form_field,
        value: @value,
        name: @name,
        form: @form,
        disabled: @disabled,
        invalid: @invalid,
        required: @required,
        read_only: @read_only,
        dir: @dir,
        orientation: @orientation,
        on_value_change: @on_value_change,
        on_value_change_client: @on_value_change_client
      })}
    >
      <div {Connect.root(%{id: @id, dir: @dir, orientation: @orientation, has_label: @label != [], read_only: @read_only})}>
        <div :if={@label != []} {Connect.label(%{id: @id, dir: @dir, orientation: @orientation})}>
          {render_slot(@label)}
        </div>
        <div {Connect.indicator(%{id: @id, dir: @dir, orientation: @orientation})} />
        <label :if={@item == []} :for={entry <- @items} {Connect.item(%{
          id: @id,
          value: entry.value,
          disabled: entry.disabled,
          invalid: entry.invalid,
          checked: @value == entry.value,
          dir: @dir,
          orientation: @orientation
        })}>
          <span {Connect.item_text(%{id: @id, value: entry.value, disabled: entry.disabled, invalid: entry.invalid, dir: @dir, orientation: @orientation})}>{entry.label}</span>
          <div {Connect.item_control(%{id: @id, value: entry.value, disabled: entry.disabled, invalid: entry.invalid, checked: @value == entry.value, dir: @dir, orientation: @orientation})}>
            {render_slot(@item_control)}
          </div>
          <input {Connect.item_hidden_input(%{
            id: @id,
            value: entry.value,
            disabled: entry.disabled,
            invalid: entry.invalid,
            name: @name,
            form: @form,
            checked: @value == entry.value,
            dir: @dir,
            orientation: @orientation
          })} />
        </label>
        <label :if={@item != []} :for={{entry, item_slot} <- Enum.zip(@items, @item || [])} {Connect.item(%{
          id: @id,
          value: entry.value,
          disabled: entry.disabled,
          invalid: entry.invalid,
          checked: @value == entry.value,
          dir: @dir,
          orientation: @orientation
        })}>
          {render_slot(item_slot, %{
            value: entry.value,
            label: entry.label,
            disabled: entry.disabled,
            invalid: entry.invalid,
            checked: @value == entry.value
          })}
          <input {Connect.item_hidden_input(%{
            id: @id,
            value: entry.value,
            disabled: entry.disabled,
            invalid: entry.invalid,
            name: @name,
            form: @form,
            checked: @value == entry.value,
            dir: @dir,
            orientation: @orientation
          })} />
        </label>
      </div>
      <Corex.Component.Errors.field_errors scope="radio-group" errors={@errors} error={@error} />
    </div>
    """
  end

  defp normalize_radio_items(items) when is_list(items) do
    Enum.map(items, fn
      {value, label} ->
        %{value: to_string(value), label: to_string(label), disabled: false, invalid: false}

      [value, label] ->
        %{value: to_string(value), label: to_string(label), disabled: false, invalid: false}

      %{value: v, label: l} = m ->
        %{
          value: to_string(v),
          label: to_string(l),
          disabled: !!Map.get(m, :disabled),
          invalid: !!Map.get(m, :invalid)
        }

      other ->
        raise ArgumentError,
              "radio_group items must be {value, label}, [value, label], or %{value: ..., label: ...}, got: #{inspect(other)}"
    end)
  end

  api_doc(
    "Choose a radio option from `phx-click`. Dispatches `corex:radio-group:set-value` with `detail.value`."
  )

  @spec set_value(String.t(), String.t()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), String.t()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(radio_group_id, value) when is_binary(radio_group_id) and is_binary(value) do
    Commands.dispatch(radio_group_id, "radio-group", :set_value, %{value: value})
  end

  api_doc("Choose a radio option from `handle_event` (`radio_group_set_value`).")

  def set_value(socket, radio_group_id, value)
      when is_struct(socket, LiveView.Socket) and is_binary(radio_group_id) and is_binary(value) do
    Commands.push(socket, "radio-group", :set_value, %{
      id: radio_group_id,
      value: value
    })
  end

  api_doc("Clear selection from `phx-click`. Dispatches `corex:radio-group:clear-value`.")

  @spec clear_value(String.t()) :: Phoenix.LiveView.JS.t()
  @spec clear_value(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def clear_value(radio_group_id) when is_binary(radio_group_id) do
    Commands.dispatch(radio_group_id, "radio-group", :clear_value, %{})
  end

  api_doc("Clear selection from `handle_event` (`radio_group_clear_value`).")

  def clear_value(socket, radio_group_id)
      when is_struct(socket, LiveView.Socket) and is_binary(radio_group_id) do
    Commands.push(socket, "radio-group", :clear_value, %{id: radio_group_id})
  end

  api_doc(
    "Move focus onto the radio group from `phx-click`. Dispatches `corex:radio-group:focus`."
  )

  @spec focus(String.t()) :: Phoenix.LiveView.JS.t()
  @spec focus(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def focus(radio_group_id) when is_binary(radio_group_id) do
    Commands.dispatch(radio_group_id, "radio-group", :focus, %{})
  end

  api_doc("Focus the radio group from `handle_event` (`radio_group_focus`).")

  def focus(socket, radio_group_id)
      when is_struct(socket, LiveView.Socket) and is_binary(radio_group_id) do
    Commands.push(socket, "radio-group", :focus, %{id: radio_group_id})
  end

  api_doc(
    "Read the current value from `phx-click`. Dispatches `corex:radio-group:value`. Optional `respond_to:` `:server`, `:client`, or `:both`."
  )

  @spec value(String.t()) :: Phoenix.LiveView.JS.t()
  @spec value(String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec value(Phoenix.LiveView.Socket.t(), String.t(), keyword()) :: Phoenix.LiveView.Socket.t()
  def value(radio_group_id, opts) when is_binary(radio_group_id) and is_list(opts) do
    Commands.dispatch(radio_group_id, "radio-group", :value, respond_to_fields(opts))
  end

  def value(socket, radio_group_id)
      when is_struct(socket, LiveView.Socket) and is_binary(radio_group_id) do
    value(socket, radio_group_id, [])
  end

  api_doc("Same as [`value/2`](#value/2) with default `respond_to:`.")
  def value(radio_group_id) when is_binary(radio_group_id), do: value(radio_group_id, [])

  api_doc(
    "Read the current value from `handle_event` (`radio_group_value`). Same replies as [`value/2`](#value/2)."
  )

  def value(socket, radio_group_id, opts)
      when is_struct(socket, LiveView.Socket) and is_binary(radio_group_id) and is_list(opts) do
    Commands.push(
      socket,
      "radio-group",
      :value,
      Map.merge(%{id: radio_group_id}, respond_to_fields(opts))
    )
  end
end
