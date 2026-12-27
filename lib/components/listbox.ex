defmodule Corex.Listbox do
  @moduledoc ~S'''
  Listbox for Phoenix LiveView forms. Behavior follows [Zag.js Listbox](https://zagjs.com/components/react/listbox).
  Pass `items={Corex.List.new([...])}`. With `redirect`, use per-item `:to` and `:redirect` (`:href` | `:patch` | `:navigate` | `false`); Zag runs single-select when `redirect` is true.

  ## Anatomy

  ```heex
  <.listbox id="listbox-1" class="listbox" items={
    Corex.List.new([
      %{label: "France", value: "fra"},
      %{label: "Belgium", value: "bel"},
      %{label: "Germany", value: "deu"},
      %{label: "Netherlands", value: "nld"},
      %{label: "Switzerland", value: "che"},
      %{label: "Austria", value: "aut"}
    ])
  }>
    <:label>Choose a country</:label>
  </.listbox>
  ```

  Events, forms, API, and styling live in the [listbox guide](components/listbox.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, [:list, :api]

  import Corex.Api.Doc

  import Corex.Component, only: [form_control_attrs: 1]

  alias Corex.Listbox.Connect
  alias Corex.Spec.Commands

  form_control_attrs(
    except: [:controlled, :disabled],
    docs: [
      id: "The id of the listbox",
      name: "The name of the listbox input for form submission",
      form: "The form id to associate the listbox with",
      field:
        "A form field struct retrieved from the form, for example: @form[:country]. Automatically sets id, name, value, and errors from the form field"
    ]
  )

  attr(:items, :list,
    required: true,
    doc:
      "Items from `Corex.List.new/1`, or plain maps with `:label` (see `Corex.List` for the full contract)"
  )

  attr(:value, :list, default: nil, doc: "Selected value(s)")
  attr(:disabled, :boolean, default: false, doc: "Whether the listbox is disabled")
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"], doc: "Text direction")

  attr(:orientation, :string,
    default: "vertical",
    values: ["horizontal", "vertical"],
    doc: "Layout orientation of items"
  )

  attr(:loop_focus, :boolean, default: false, doc: "Whether to loop focus within the listbox")

  attr(:selection_mode, :string,
    default: "single",
    values: ["single", "multiple", "extended"],
    doc: "How items can be selected"
  )

  attr(:select_on_highlight, :boolean,
    default: false,
    doc: "Select item when highlighted via keyboard"
  )

  attr(:deselectable, :boolean, default: false, doc: "Whether selection can be cleared")
  attr(:typeahead, :boolean, default: false, doc: "Enable typeahead search")
  attr(:on_value_change, :string, default: nil, doc: "Server event name on value change")
  attr(:on_value_change_client, :string, default: nil, doc: "Client event name on value change")

  attr(:redirect, :boolean,
    default: false,
    doc: """
    When true, selecting a value triggers redirect-on-select. Each item picks
    the navigation kind via `:redirect` (`:href` (default) | `:patch` | `:navigate` | `false`).
    Items may also set `:to` (overrides the destination) and `:new_tab` (opens in a new tab).
    When true, the client runs single-select in Zag even if `selection_mode` is multiple.
    """
  )

  attr(:aria_label, :string, default: nil, doc: "Accessible name when no label slot is provided")
  attr(:rest, :global)

  slot :label, required: false do
    attr(:class, :string, required: false)
  end

  slot :item, required: false do
    attr(:class, :string, required: false)
  end

  slot :item_indicator, required: false do
    attr(:class, :string, required: false)
  end

  slot :empty, required: false do
    attr(:class, :string, required: false)
  end

  def listbox(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, listbox_field_value(field.value))
    |> listbox()
  end

  def listbox(assigns) do
    items = normalize_items(assigns.items)
    has_groups = has_groups?(items)

    grouped_items =
      items
      |> group_by_group()
      |> Enum.reject(fn {group, _} -> is_nil(group) end)

    items_json = Corex.Dataset.encode_json(items)
    raw_value = assigns[:value]
    value = coerce_string_list(raw_value || [])

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (listbox)")
      |> assign(:value, value)
      |> assign(:items, items)
      |> assign(:items_json, items_json)
      |> assign(:has_groups, has_groups)
      |> assign(:grouped_items, grouped_items)

    assigns =
      assign(
        assigns,
        :connect_props,
        Connect.props(%{
          id: assigns.id,
          items: items,
          items_json: items_json,
          value: raw_value,
          disabled: assigns.disabled,
          dir: assigns.dir,
          orientation: assigns.orientation,
          loop_focus: assigns.loop_focus,
          selection_mode: assigns.selection_mode,
          select_on_highlight: assigns.select_on_highlight,
          deselectable: assigns.deselectable,
          typeahead: assigns.typeahead,
          on_value_change: assigns.on_value_change,
          on_value_change_client: assigns.on_value_change_client,
          redirect: assigns.redirect
        })
      )

    ~H"""
    <div
      id={@id}
      phx-hook="Listbox"
      {Corex.Hook.loading()}
      {@rest}
      {@connect_props}
    >
      <div {Connect.root(%{id: @id, dir: @dir, orientation: @orientation})}>
        <input
          :if={@name && @selection_mode == "single"}
          type="hidden"
          id={"#{@id}:hidden-input"}
          name={@name}
          value={List.first(@value) || ""}
          data-listbox-hidden-input={@id}
        />
        <input
          :for={v <- @value}
          :if={@name && @selection_mode != "single"}
          type="hidden"
          name={Corex.FormField.list_submit_name(@name)}
          value={v}
          data-listbox-hidden-input={@id}
        />
         <label {Connect.label(%{id: @id, dir: @dir, orientation: @orientation})}>
          {if @label != [], do: render_slot(@label), else: @aria_label}
        </label>
        <div {content_attrs(@id, @dir, @orientation)}>
          <div {list_attrs(@id, @dir, @orientation, @label != [] || @aria_label != nil)}>
          <div :if={@items == [] && @empty != []} data-listbox-empty>
            {render_slot(@empty)}
          </div>
          <div :for={{group_id, group_entries} <- @grouped_items} {Connect.item_group(%{id: @id, group_id: group_id, dir: @dir, orientation: @orientation})}>
            <div {Connect.item_group_label(%{id: @id, group_id: group_id, html_for: group_id, dir: @dir, orientation: @orientation})}>{group_id}</div>
            <div :for={entry <- group_entries} {item_attrs(@id, entry, @dir, @orientation)}>
              <span {Connect.item_text(%{id: @id, item: entry, orientation: @orientation})}>
                <%= if @item == [] do %>
                  {entry[:label]}
                <% else %>
                  {render_slot(@item, %{item: entry, value: entry_value(entry), label: entry[:label]})}
                <% end %>
              </span>
              <span
                {Connect.item_indicator(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}
                hidden={!entry_selected?(entry, @value)}
              >
                {if @item_indicator != [], do: render_slot(@item_indicator), else: nil}
              </span>
            </div>
          </div>
          <div :for={entry <- if(@has_groups, do: [], else: @items)} {item_attrs(@id, entry, @dir, @orientation)}>
            <span {Connect.item_text(%{id: @id, item: entry, orientation: @orientation})}>
              <%= if @item == [] do %>
                {entry[:label]}
              <% else %>
                {render_slot(@item, %{item: entry, value: entry_value(entry), label: entry[:label]})}
              <% end %>
            </span>
            <span
              {Connect.item_indicator(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}
              hidden={!entry_selected?(entry, @value)}
            >
              {if @item_indicator != [], do: render_slot(@item_indicator), else: nil}
            </span>
          </div>
          </div>
        </div>
      </div>
    </div>
    """
  end

  defp content_attrs(id, dir, orientation) do
    Connect.content(%{id: id, dir: dir, orientation: orientation})
    |> Map.put("data-layout", "list")
  end

  defp list_attrs(id, dir, orientation, has_label) do
    Connect.list(%{id: id, dir: dir, orientation: orientation})
    |> then(fn attrs ->
      if has_label,
        do: Map.put(attrs, "aria-labelledby", Corex.Spec.id("listbox", :label, %{id: id})),
        else: attrs
    end)
  end

  defp item_attrs(id, entry, dir, orientation) do
    base =
      Connect.item(%{
        id: id,
        item: entry,
        value: entry_value(entry),
        dir: dir,
        orientation: orientation,
        to: Map.get(entry, :to),
        redirect: Map.get(entry, :redirect),
        new_tab: Map.get(entry, :new_tab, false)
      })

    put_disabled_attrs(base, entry)
  end

  defp listbox_field_value(value) when is_list(value), do: coerce_string_list(value)

  defp listbox_field_value(value) when is_binary(value) and value != "", do: [value]

  defp listbox_field_value(_value), do: []

  api_doc(
    "Set the listbox selection from `phx-click`. Dispatches `corex:listbox:set-value` with `detail.value` (string list, wrapped if a single scalar is passed internally)."
  )

  @spec set_value(String.t(), term()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  def set_value(listbox_id, value) when is_binary(listbox_id) do
    Commands.dispatch(listbox_id, "listbox", :set_value, %{
      value: coerce_string_list(List.wrap(value), "Corex.Listbox.set_value/2")
    })
  end

  api_doc("Set the listbox selection from `handle_event` (`listbox_set_value`).")

  def set_value(socket, listbox_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(listbox_id) do
    Commands.push(socket, "listbox", :set_value, %{
      id: listbox_id,
      value: coerce_string_list(List.wrap(value), "Corex.Listbox.set_value/2")
    })
  end

  api_doc(
    "Read selected values from `phx-click`. Dispatches `corex:listbox:value`. Optional `respond_to:` `:server`, `:client`, or `:both`."
  )

  @spec value(String.t()) :: Phoenix.LiveView.JS.t()
  @spec value(String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec value(Phoenix.LiveView.Socket.t(), String.t(), keyword()) :: Phoenix.LiveView.Socket.t()
  def value(listbox_id, opts) when is_binary(listbox_id) and is_list(opts) do
    Commands.dispatch(listbox_id, "listbox", :value, respond_to_fields(opts))
  end

  def value(socket, listbox_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(listbox_id) do
    value(socket, listbox_id, [])
  end

  api_doc("Same as [`value/2`](#value/2) with default `respond_to:`.")
  def value(listbox_id) when is_binary(listbox_id), do: value(listbox_id, [])

  api_doc(
    "Read selected values from `handle_event` (`listbox_value`). Same replies as [`value/2`](#value/2)."
  )

  def value(socket, listbox_id, opts)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(listbox_id) and is_list(opts) do
    Commands.push(
      socket,
      "listbox",
      :value,
      Map.merge(%{id: listbox_id}, respond_to_fields(opts))
    )
  end
end
