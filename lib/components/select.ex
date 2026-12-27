defmodule Corex.Select do
  @moduledoc ~S'''
  Select for Phoenix LiveView forms and navigation. Behavior follows [Zag.js Select](https://zagjs.com/components/react/select).

  ## Anatomy

  ```heex
  <.select
    class="select"
    items={Corex.List.new([
      %{label: "France", value: "fra", disabled: true},
      %{label: "Belgium", value: "bel"},
      %{label: "Germany", value: "deu"},
      %{label: "Netherlands", value: "nld"},
      %{label: "Switzerland", value: "che"},
      %{label: "Austria", value: "aut"}
    ])}
  >
    <:trigger>
      <.heroicon name="hero-chevron-down" />
    </:trigger>
  </.select>
  ```

  Events, forms, API, and styling live in the [select guide](components/select.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Api.Imports, to: Corex.Select.Api

  use Corex.Component, :list

  import Corex.Api.Doc

  import Corex.Component, only: [form_control_attrs: 1]

  alias Corex.Select.Connect

  alias Corex.Select.Translation

  form_control_attrs(
    docs: [
      id: "The id of the select component",
      name: "The name of the select",
      form: "The id of the form of the select",
      read_only: "Whether the select is read only",
      field:
        "A form field struct retrieved from the form, for example: @form[:country]. Automatically sets id, name, value, and errors from the form field"
    ]
  )

  attr(:items, :list,
    default: [],
    doc:
      "Items from `Corex.List.new/1`, or plain maps with `:label` (see `Corex.List` for the full contract)"
  )

  attr(:form_field, :boolean, default: false, doc: false)
  attr(:field_used, :boolean, default: false, doc: false)

  attr(:value, :list, default: nil, doc: "The value of the select")
  attr(:close_on_select, :boolean, default: true, doc: "Whether to close the select on select")

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc: "The direction of the select (ltr or rtl)."
  )

  attr(:orientation, :string,
    default: "vertical",
    values: ["vertical", "horizontal"],
    doc: "Layout orientation for CSS (vertical or horizontal)"
  )

  attr(:loop_focus, :boolean, default: false, doc: "Whether to loop focus the select")

  attr(:multiple, :boolean,
    default: false,
    doc:
      "Allow multiple selection. With field and form, submits name[] list params for Ecto {:array, :string}"
  )

  attr(:deselectable, :boolean,
    default: false,
    doc: "Whether the selected items can be deselected"
  )

  attr(:update_trigger, :boolean,
    default: true,
    doc: "When false, the hook does not overwrite trigger item-text from the selected label."
  )

  attr(:on_value_change, :string,
    default: nil,
    doc:
      "Server event name to push on value change. Payload includes `value` (list), `path` (current path without locale), `id`, `items`. Use `Enum.at(value, 0)` for the first selected value."
  )

  attr(:on_value_change_client, :any,
    default: nil,
    doc: """
    Client-side only: either a string (CustomEvent name to dispatch) or a `Phoenix.LiveView.JS` command.
    For JS commands, placeholders are replaced at run time: `__VALUE__` (selected value(s) as JSON array), `__VALUE_0__` (first value).
    For redirect-on-select use `redirect` instead (no placeholders).
    """
  )

  attr(:redirect, :boolean,
    default: false,
    doc: """
    When true, selecting a value triggers redirect-on-select. Each item picks
    the navigation kind via `:redirect` (`:href` (default) | `:patch` | `:navigate` | `false`).
    Items may also set `:to` (overrides the destination) and `:new_tab` (opens in a new tab).
    When true, the client runs single-select in Zag even if `multiple` is set on this component.
    """
  )

  attr(:positioning, Corex.Positioning,
    default: %Corex.Positioning{same_width: true},
    doc: "Positioning options for the dropdown"
  )

  attr(:translation, Corex.Select.Translation,
    default: nil,
    doc: "Translatable strings for the select"
  )

  attr(:rest, :global)

  slot :label, required: false, doc: "The label content" do
    attr(:class, :string, required: false)
  end

  slot :trigger, required: true, doc: "The trigger button content" do
    attr(:class, :string, required: false)
  end

  slot :item_indicator, required: false, doc: "Optional indicator for selected items" do
    attr(:class, :string, required: false)
  end

  slot :error, required: false do
    attr(:class, :string, required: false)
  end

  slot :item,
    required: false,
    doc: "Custom content for each item. Receives the item as :let binding" do
    attr(:class, :string, required: false)
  end

  attr(:errors, :list,
    default: [],
    doc: "List of error messages to display"
  )

  def select(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    value = field_value_list(field.value)

    assigns
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, value)
    |> select()
  end

  def select(assigns) do
    assigns = prepare_select(assigns)

    ~H"""
    <div 
    id={@id} 
    phx-hook="Select"
    {Corex.Hook.loading()}
    {@rest}
    {@connect_props}>
      <div {Connect.root(%{id: @id, invalid: @invalid, read_only: @read_only, orientation: @orientation, dir: @dir})}>

      <select
        {Connect.hidden_select(%{id: @id, dir: @dir, orientation: @orientation})}
        name={@hidden_select_name}
        multiple={@multiple}
      >
        {Phoenix.HTML.Form.options_for_select(@options_with_prompt, @selected_for_options)}
      </select>

        <div :if={!Enum.empty?(@label)} class={Map.get(Enum.at(@label, 0), :class, nil)} {Connect.label(%{id: @id, invalid: @invalid, read_only: @read_only, required: @required, disabled: @disabled, dir: @dir, orientation: @orientation})}>
          {render_slot(@label)}
        </div>
        <div {Connect.control(%{id: @id, invalid: @invalid, dir: @dir, disabled: @disabled, orientation: @orientation})}>
          <button {Connect.trigger(%{id: @id, invalid: @invalid, dir: @dir, disabled: @disabled, orientation: @orientation})} :if={!Enum.empty?(@trigger)} aria-label={@selected_label}>
            <span {Connect.item_text(%{id: @id, value: "value-label", orientation: @orientation})}>
              {@selected_label}
            </span>
            {render_slot(@trigger)}
          </button>
        </div>
        <Corex.Component.Errors.field_errors scope="select" errors={@errors} error={@error} />
        <div {Connect.positioner(%{id: @id, dir: @dir, orientation: @orientation})}>
          <div {Connect.content(%{id: @id, dir: @dir, orientation: @orientation})}>
            <ul {Connect.list(%{id: @id, dir: @dir, orientation: @orientation})}>
            <li :if={@has_groups} :for={{group, group_items} <- @grouped_items} {Connect.item_group(%{id: @id, group_id: group || "default", dir: @dir, orientation: @orientation})}>
              <div :if={group} {Connect.item_group_label(%{id: @id, group_id: group, dir: @dir, orientation: @orientation})}>
                {group}
              </div>
              <ul>
                <li :for={item <- group_items} {Connect.item(%{id: @id, value: to_string(Map.fetch!(item, :value)), dir: @dir, orientation: @orientation, to: Map.get(item, :to), redirect: Map.get(item, :redirect), new_tab: Map.get(item, :new_tab, false)})}>
                  <span :if={!Enum.empty?(@item)} {Connect.item_text(%{id: @id, value: to_string(Map.fetch!(item, :value)), orientation: @orientation})}>
                    {render_slot(@item, item)}
                  </span>
                  <span :if={Enum.empty?(@item)} {Connect.item_text(%{id: @id, value: to_string(Map.fetch!(item, :value)), orientation: @orientation})}>
                    {item.label}
                  </span>
                  <span :if={!Enum.empty?(@item_indicator)} {Connect.item_indicator(%{id: @id, value: to_string(Map.fetch!(item, :value)), orientation: @orientation})}>
                    {render_slot(@item_indicator)}
                  </span>
                </li>
              </ul>
            </li>
            <li :if={!@has_groups} :for={item <- @items} {Connect.item(%{id: @id, value: to_string(Map.fetch!(item, :value)), dir: @dir, orientation: @orientation, to: Map.get(item, :to), redirect: Map.get(item, :redirect), new_tab: Map.get(item, :new_tab, false)})}>
              <span :if={!Enum.empty?(@item)} {Connect.item_text(%{id: @id, value: to_string(Map.fetch!(item, :value)), orientation: @orientation})}>
                {render_slot(@item, item)}
              </span>
              <span :if={Enum.empty?(@item)} {Connect.item_text(%{id: @id, value: to_string(Map.fetch!(item, :value)), orientation: @orientation})}>
                {item.label}
              </span>
              <span :if={!Enum.empty?(@item_indicator)} {Connect.item_indicator(%{id: @id, value: to_string(Map.fetch!(item, :value)), orientation: @orientation})}>
                {render_slot(@item_indicator)}
              </span>
            </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    """
  end

  defp prepare_select(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (select)")
      |> assign(:translation, Translation.resolve(assigns.translation))
      |> assign_new(:name, fn -> nil end)
      |> assign_new(:form, fn -> nil end)

    items = normalize_items(assigns.items)
    raw_value = assigns[:value]
    value_list = field_value_list(raw_value)
    grouped_items = grouped_items(items)
    sorted_items = Enum.flat_map(grouped_items, fn {_group, group_items} -> group_items end)

    assigns
    |> assign(:items, items)
    |> assign(:value, value_list)
    |> assign(:raw_value, raw_value)
    |> assign(:grouped_items, grouped_items)
    |> assign(:sorted_items, sorted_items)
    |> assign(:items_json, Corex.Dataset.encode_json(sorted_items))
    |> assign(:has_groups, has_groups?(items))
    |> assign(:options, transform_collection_to_options(items))
    |> assign(:options_with_prompt, [{"", ""} | transform_collection_to_options(items)])
    |> assign(:selected_for_options, selected_for_options(assigns.multiple, value_list))
    |> assign(:disabled_values, get_disabled_values(items))
    |> assign(:value_for_hidden_input, value_for_hidden_input(value_list, assigns.multiple))
    |> assign(
      :selected_label,
      selected_label(items, value_list) || assigns.translation.placeholder
    )
    |> assign_select_submit_names()
    |> then(&assign(&1, :connect_props, select_connect_props(&1)))
  end

  defp grouped_items(items) do
    items
    |> group_by_group()
    |> Enum.sort_by(fn {group, _items} -> group || "" end, :asc)
  end

  defp selected_for_options(true, value_list), do: value_list
  defp selected_for_options(_multiple, []), do: ""
  defp selected_for_options(_multiple, [selected | _rest]), do: selected

  defp assign_select_submit_names(%{multiple: true, name: name} = assigns) when is_binary(name) do
    assigns
    |> assign(:array_form_submit, true)
    |> assign(:hidden_select_name, Corex.FormField.list_submit_name(name))
  end

  defp assign_select_submit_names(assigns) do
    assigns
    |> assign(:array_form_submit, false)
    |> assign(:hidden_select_name, assigns.name)
  end

  api_doc(
    "Set selected value(s) from a control (`phx-click`). Pass one value or a list (wrapped internally)."
  )

  @spec set_value(String.t(), term()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  defdelegate set_value(select_id, value), to: Api

  api_doc("Set selected value(s) from `handle_event`. Pushes `select_set_value`.")

  defdelegate set_value(socket, select_id, value), to: Api

  api_doc("Open or close the listbox from a control (`phx-click`).")

  @spec set_open(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec set_open(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  defdelegate set_open(select_id, open), to: Api

  api_doc("Set open state from `handle_event`. Pushes `select_set_open`.")

  defdelegate set_open(socket, select_id, open), to: Api

  defp get_disabled_values(collection) do
    collection
    |> Enum.filter(&Map.get(&1, :disabled, false))
    |> Enum.map(& &1.value)
  end

  defp transform_collection_to_options(items) do
    grouped = group_by_group(items)

    case grouped do
      [{nil, all_items}] -> Enum.map(all_items, &{&1.label, &1.value})
      _ -> Enum.flat_map(grouped, &group_to_options/1)
    end
  end

  defp group_to_options({nil, items}), do: Enum.map(items, &{&1.label, &1.value})
  defp group_to_options({group, items}), do: [{group, Enum.map(items, &{&1.label, &1.value})}]

  defp select_connect_props(assigns) do
    props = %{
      id: assigns.id,
      items: Map.get(assigns, :sorted_items) || assigns.items,
      items_json: Map.get(assigns, :items_json),
      form_field: assigns[:form_field] == true,
      placeholder: assigns.translation.placeholder,
      value: Map.get(assigns, :raw_value, assigns.value),
      disabled: assigns.disabled,
      close_on_select: assigns.close_on_select,
      dir: assigns.dir,
      orientation: assigns.orientation,
      loop_focus: assigns.loop_focus,
      multiple: assigns.multiple,
      invalid: assigns.invalid,
      name: assigns.name,
      form: assigns.form,
      read_only: assigns.read_only,
      required: assigns.required,
      on_value_change: assigns.on_value_change,
      on_value_change_client: assigns.on_value_change_client,
      redirect: assigns.redirect,
      positioning: assigns.positioning,
      deselectable: Map.get(assigns, :deselectable, false),
      update_trigger: Map.get(assigns, :update_trigger, true),
      hidden_select_name: Map.get(assigns, :hidden_select_name)
    }

    props
    |> Connect.props()
    |> Corex.FormField.put_form_field_attrs(assigns)
  end
end
