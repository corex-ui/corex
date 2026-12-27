defmodule Corex.ToggleGroup do
  @moduledoc ~S'''
  Toggle group for Phoenix LiveView. Behavior follows [Zag.js Toggle Group](https://zagjs.com/components/react/toggle-group).

  ## Anatomy

  ```heex
  <.toggle_group id="toggle-group-1" class="toggle-group">
    <:item value="lorem">Lorem</:item>
    <:item value="duis">Duis</:item>
    <:item value="donec">Donec</:item>
  </.toggle_group>
  ```

  Events, forms, API, and styling live in the [toggle_group guide](components/toggle_group.html).
  '''
  @doc type: :component
  use Phoenix.Component

  import Corex.Api.Doc

  alias Corex.Spec.Commands
  alias Corex.ToggleGroup.Connect

  @doc """
  Renders a toggle group component.
  """

  attr(:id, :string,
    required: false,
    doc: "The id of the toggle group, useful for API to identify the toggle group"
  )

  attr(:value, :list,
    default: nil,
    doc: "The initial value or the value of the toggle group, must be a list of strings"
  )

  attr(:deselectable, :boolean, default: false, doc: "Whether the toggle group is deselectable")
  attr(:loopFocus, :boolean, default: true, doc: "Whether the toggle group is loopFocus")
  attr(:rovingFocus, :boolean, default: true, doc: "Whether the toggle group is rovingFocus")
  attr(:disabled, :boolean, default: false, doc: "Whether the toggle group is disabled")

  attr(:multiple, :boolean,
    default: true,
    doc: "Whether the toggle group allows multiple items to be selected"
  )

  attr(:orientation, :string,
    default: "horizontal",
    values: ["horizontal", "vertical"],
    doc: "The orientation of the toggle group"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc:
      "The direction of the toggle group. When nil, derived from document (html lang + config :rtl_locales)"
  )

  attr(:on_value_change, :string,
    default: nil,
    doc: "The server event name when the value change"
  )

  attr(:on_value_change_client, :string,
    default: nil,
    doc: "The client event name when the value change"
  )

  attr(:rest, :global)

  slot :label, required: false, doc: "Optional visible or screen-reader label for the group" do
    attr(:class, :string, required: false)
  end

  slot :item, required: true do
    attr(:value, :string,
      doc: "The value of the item, useful in mode and for API to identify the item"
    )

    attr(:disabled, :boolean, doc: "Whether the item is disabled")
    attr(:class, :string, doc: "The class of the item")

    attr(:aria_label, :string,
      doc:
        "Accessibility label for the item button. If not provided, the value will be used as a fallback."
    )
  end

  def toggle_group(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (toggle-group)")
      |> assign_new(:dir, fn -> "ltr" end)
      |> then(fn assigns -> assign(assigns, :values, assigns.value || []) end)

    label_id =
      case Map.get(assigns, :label, []) do
        [] -> nil
        _ -> "#{assigns.id}-label"
      end

    assigns = assign(assigns, :label_id, label_id)

    ~H"""
    <div id={@id} phx-hook="ToggleGroup" {Corex.Hook.loading()}{@rest}
    {Connect.props(%{
      id: @id,
      value: @value,
      deselectable: @deselectable,
      loopFocus: @loopFocus,
      rovingFocus: @rovingFocus,
      disabled: @disabled,
      multiple: @multiple,
      orientation: @orientation,
      dir: @dir,
      on_value_change: @on_value_change,
      on_value_change_client: @on_value_change_client
    })}>
      <span :if={@label != []} id={@label_id} class={Map.get(Enum.at(@label, 0), :class)}>
        {render_slot(@label)}
      </span>
      <div {Connect.root(%{id: @id, disabled: @disabled, orientation: @orientation, dir: @dir, aria_labelledby: @label_id})}>
        <button :for={{item_entry, index} <- Enum.with_index(@item)}
        {Connect.item(%{
          id: @id,
          value: Map.get(item_entry, :value, "item-#{index}"),
          disabled: Map.get(item_entry, :disabled, false),
          aria_label: Map.get(item_entry, :aria_label),
          values: @values, orientation: @orientation,
          dir: @dir,
          disabled_root: @disabled})}
          class={Map.get(item_entry, :class, nil)}>
        {render_slot(item_entry)}
        </button>
      </div>
    </div>
    """
  end

  api_doc(
    "Set selected values from a control (`phx-click`). Pass a list of item `value` strings (or compatible input validated by the component)."
  )

  @spec set_value(String.t(), term()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(toggle_group_id, value) when is_binary(toggle_group_id) do
    Commands.dispatch(toggle_group_id, "toggle-group", :set_value, %{
      value: Corex.Value.coerce_string_list(value, "Corex.ToggleGroup.set_value/2")
    })
  end

  api_doc("Set selected values from `handle_event`.")

  def set_value(socket, toggle_group_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(toggle_group_id) do
    Commands.push(socket, "toggle-group", :set_value, %{
      id: toggle_group_id,
      value: Corex.Value.coerce_string_list(value, "Corex.ToggleGroup.set_value/2")
    })
  end
end
