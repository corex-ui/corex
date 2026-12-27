defmodule Corex.Combobox do
  @moduledoc ~S'''
  Searchable combobox for Phoenix LiveView forms. Behavior follows [Zag.js Combobox](https://zagjs.com/components/react/combobox).
  Pass options with `Corex.List.new/1`. With `redirect`, use per-item `:to`, `:redirect` (`:href` | `:patch` | `:navigate` | `false`), and `:new_tab`; Zag runs single-select when `redirect` is true.

  ## Anatomy

  ```heex
  <.combobox
        class="combobox"
        translation={%Corex.Combobox.Translation{placeholder: "Select a country", empty: "No results"}}
        items={Corex.List.new([
          %{label: "France", value: "fra"},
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
      </.combobox>
  ```

  Events, forms, API, and styling live in the [combobox guide](components/combobox.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Api.Imports, to: Corex.Combobox.Api

  use Corex.Component, [:list, :form]

  import Corex.Api.Doc

  alias Phoenix.LiveView.JS

  alias Corex.Combobox.Connect
  alias Corex.Combobox.Translation
  alias Corex.Selectors

  @doc """
  Renders a combobox component.
  """

  form_control_attrs(
    except: [:controlled],
    docs: [
      id: "The id of the combobox, useful for API to identify the combobox",
      field:
        "A form field struct retrieved from the form, for example: @form[:country]. Automatically sets id, name, value, and errors from the form field",
      name: "The name of the combobox",
      form: "The id of the form of the combobox",
      read_only: "Whether the combobox is read only"
    ]
  )

  attr(:items, :list,
    default: [],
    doc:
      "Items from `Corex.List.new/1`, or plain maps with `:label` (see `Corex.List` for the full contract)"
  )

  attr(:value, :any,
    default: nil,
    doc:
      "Initial selected item values (list of strings or a single string); not updated by LiveView after mount"
  )

  attr(:on_open_change, :string,
    default: nil,
    doc: "The server event name to trigger on open change"
  )

  attr(:on_open_change_client, :string,
    default: nil,
    doc: "The client event name to trigger on open change"
  )

  attr(:translation, Corex.Combobox.Translation,
    default: nil,
    doc: "Override translatable strings"
  )

  attr(:always_submit_on_enter, :boolean,
    default: false,
    doc: "Whether to always submit on enter"
  )

  attr(:auto_focus, :boolean, default: false, doc: "Whether to auto focus the combobox")
  attr(:close_on_select, :boolean, default: true, doc: "Whether to close the combobox on select")

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc:
      "The direction of the combobox. When nil, derived from document (html lang + config :rtl_locales)"
  )

  attr(:orientation, :string,
    default: "vertical",
    values: ["horizontal", "vertical"],
    doc: "Layout orientation for the combobox"
  )

  attr(:input_behavior, :string,
    default: "autohighlight",
    doc: "The input behavior of the combobox"
  )

  attr(:loop_focus, :boolean, default: false, doc: "Whether to loop focus the combobox")
  attr(:multiple, :boolean, default: false, doc: "Whether to allow multiple selection")

  attr(:filter, :boolean,
    default: true,
    doc:
      "When true, filter options client-side by input value. Set to false when using on_input_value_change for server-side filtering"
  )

  attr(:allow_custom_value, :boolean,
    default: false,
    doc: "Whether the combobox accepts values not in the collection"
  )

  attr(:selection_behavior, :string,
    default: "replace",
    values: ["clear", "replace", "preserve"],
    doc: "How selection behaves when picking items"
  )

  attr(:clear_on_empty, :boolean,
    default: false,
    doc: "When true, clearing the input text clears the current selection"
  )

  attr(:open_on_click, :boolean,
    default: nil,
    doc: "Whether clicking the input opens the menu. Omit to use the Zag default (false)"
  )

  attr(:open_on_change, :boolean,
    default: nil,
    doc: "Whether typing opens the menu. Omit to use the Zag default (true)"
  )

  attr(:open_on_key_press, :boolean,
    default: nil,
    doc: "Whether key presses open the menu. Omit to use the Zag default (true)"
  )

  attr(:composite, :boolean,
    default: nil,
    doc: "Whether the combobox is composite. Omit to use the Zag default (true)"
  )

  attr(:disable_layer, :boolean,
    default: nil,
    doc: "Whether to disable the popover layer. Omit to use the Zag default (false)"
  )

  attr(:on_input_value_change, :string,
    default: nil,
    doc: "The server event name to trigger on input value change"
  )

  attr(:on_input_value_change_client, :string,
    default: nil,
    doc: "The client event name to trigger on input value change"
  )

  attr(:on_value_change, :string,
    default: nil,
    doc: "The server event name to trigger on value change"
  )

  attr(:on_value_change_client, :any,
    default: nil,
    doc: "The client event name to trigger on value change"
  )

  attr(:on_highlight_change, :string,
    default: nil,
    doc: "The server event name to trigger on highlight change"
  )

  attr(:on_highlight_change_client, :string,
    default: nil,
    doc: "The client event name to trigger on highlight change"
  )

  attr(:on_select, :string,
    default: nil,
    doc: "The server event name to trigger when an item is selected"
  )

  attr(:on_select_client, :string,
    default: nil,
    doc: "The client event name to trigger when an item is selected"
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
    doc: "The positioning of the combobox"
  )

  attr(:rest, :global)

  slot :label, required: false, doc: "The label content" do
    attr(:class, :string, required: false)
  end

  slot :empty,
    required: false,
    doc: "Content when there are no results. When omitted, translation.empty is used" do
    attr(:class, :string, required: false)
  end

  slot :trigger, required: true, doc: "The trigger button content" do
    attr(:class, :string, required: false)
  end

  slot :clear_trigger, required: false, doc: "The clear button content" do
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

  attr(:form_field, :boolean, default: false, doc: false)

  attr(:errors, :list,
    default: [],
    doc: "List of error messages to display"
  )

  def combobox(%{field: %Phoenix.HTML.FormField{} = field} = assigns) do
    items = normalize_items(assigns.items)
    raw_value = field_value_list(field.value)
    value = normalize_value_to_ids(items, raw_value)
    selected_label = selected_label(items, value)

    assigns
    |> assign(:items, items)
    |> Corex.FormField.assign_form_field(field)
    |> assign(:value, value)
    |> assign(:selected_label, selected_label)
    |> combobox_render(Phoenix.Component.used_input?(field))
  end

  def combobox(assigns), do: combobox_render(assigns, false)

  defp prepare_combobox(assigns, field_used) do
    translation = Translation.resolve(assigns[:translation])

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (combobox)")
      |> assign_new(:form_field, fn -> false end)
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign(:translation, translation)
      |> assign(:placeholder, translation.placeholder)
      |> assign(:empty_text, translation.empty)
      |> assign(:field_used, field_used)

    items = normalize_items(assigns.items)
    raw_value = Map.get(assigns, :value)
    value_list = normalize_value_to_ids(items, field_value_list(raw_value))

    assigns =
      assigns
      |> assign(:items, items)
      |> assign(:items_json, Corex.Dataset.encode_json(items))
      |> assign(:has_groups, has_groups?(items))
      |> assign(:grouped_items, named_groups(items))
      |> assign(:value, value_list)
      |> assign(:raw_value, raw_value)
      |> assign(:selected_label, selected_label(items, value_list))
      |> assign(:value_for_hidden_input, value_for_hidden_input(value_list, assigns.multiple))
      |> assign_array_submit(field_used)

    assign(assigns, :hook_attrs, combobox_connect_props(assigns))
  end

  defp named_groups(items) do
    items
    |> group_by_group()
    |> Enum.reject(fn {group, _entries} -> is_nil(group) end)
  end

  defp assign_array_submit(%{multiple: true, name: name} = assigns, field_used)
       when is_binary(name) do
    assigns = Corex.FormField.assign_list_submit(assigns)
    assign(assigns, :empty_array_name, empty_array_name(field_used, assigns.submit_name))
  end

  defp assign_array_submit(assigns, _field_used) do
    assigns
    |> assign(:submit_name, nil)
    |> assign(:empty_array_name, nil)
  end

  defp empty_array_name(_field_used, submit_name), do: submit_name

  defp combobox_render(assigns, field_used) do
    assigns = prepare_combobox(assigns, field_used)

    ~H"""
    <div id={@id} 
    phx-hook="Combobox" 
    {Corex.Hook.loading()}
    {@rest}
    {@hook_attrs}>
      <div {Connect.root(%{id: @id, invalid: @invalid, read_only: @read_only, orientation: @orientation, dir: @dir})}>
        <div
          :if={@submit_name}
          data-combobox-array-inputs
          id={"#{@id}:array-inputs"}
        >
          <input
            :for={{v, index} <- Enum.with_index(@value)}
            type="hidden"
            id={"#{@id}:array-input-#{index}"}
            data-combobox-array-input
            name={@submit_name}
            value={v}
            phx-mounted={
              JS.ignore_attributes(["value", "name"],
                to: Selectors.css_id("#{@id}:array-input-#{index}")
              )
            }
          />
          <input
            :if={@value == []}
            type="hidden"
            id={"#{@id}:array-input-empty"}
            data-combobox-array-input
            data-empty
            name={@empty_array_name}
            value=""
            phx-mounted={
              JS.ignore_attributes(["value", "name"],
                to: Selectors.css_id("#{@id}:array-input-empty")
              )
            }
          />
        </div>
      <input
        type="text"
        hidden
        aria-hidden="true"
        autocomplete="off"
        tabindex="-1"
        id={"#{@id}:hidden-input"}
        name={if(@submit_name, do: nil, else: @name)}
        data-combobox-hidden-input={@id}
        value={@value_for_hidden_input}
        phx-mounted={JS.ignore_attributes(["value"], to: Selectors.css_id("#{@id}:hidden-input"))}
      />

        <div :if={!Enum.empty?(@label)} {Connect.label(%{id: @id, invalid: @invalid, read_only: @read_only, required: @required, disabled: @disabled, dir: @dir, orientation: @orientation})}>
          {render_slot(@label)}
        </div>
        <div {Connect.control(%{id: @id, invalid: @invalid, dir: @dir, disabled: @disabled, orientation: @orientation})}>
          <input value={@selected_label || ""} {Connect.input(%{id: @id, value: @value, selected_label: @selected_label, form: nil, invalid: @invalid, dir: @dir, disabled: @disabled, required: @required, placeholder: @placeholder, name: nil, auto_focus: @auto_focus, orientation: @orientation})} />
          <button :if={!Enum.empty?(@clear_trigger)} hidden={Enum.empty?(@value)} {Connect.clear_trigger(%{id: @id, dir: @dir, disabled: @disabled, invalid: @invalid, orientation: @orientation})} aria-label={@translation.clear_selection}>
            {render_slot(@clear_trigger)}
          </button>
          <button {Connect.trigger(%{id: @id, dir: @dir, disabled: @disabled, invalid: @invalid, orientation: @orientation})} aria-label={@translation.trigger}>
            {render_slot(@trigger)}
          </button>
        </div>

        <div {Connect.positioner(%{id: @id, dir: @dir, orientation: @orientation})}>
          <div {Connect.content(%{id: @id, dir: @dir, orientation: @orientation})}>
            <ul {Connect.list(%{id: @id, dir: @dir, orientation: @orientation})}>
              <li :if={@items == []} {Connect.empty(%{id: @id, dir: @dir, orientation: @orientation})}>
                {if Enum.empty?(@empty), do: @empty_text, else: render_slot(@empty)}
              </li>

              <li :if={@has_groups} :for={{group_id, group_items} <- @grouped_items} {Connect.item_group(%{id: @id, group_id: group_id, dir: @dir, orientation: @orientation})}>
                <div {Connect.item_group_label(%{id: @id, group_id: group_id, html_for: group_id, dir: @dir, orientation: @orientation})}>
                  {group_id}
                </div>
                <ul>
                  <li :for={entry <- group_items} {item_attrs(@id, entry, @dir, @orientation)}>
                    <span :if={Enum.empty?(@item)} {Connect.item_text(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
                      {entry.label}
                    </span>
                    <span :if={!Enum.empty?(@item)} {Connect.item_text(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
                      {render_slot(@item, entry)}
                    </span>
                    <span :if={!Enum.empty?(@item_indicator)} {Connect.item_indicator(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
                      {render_slot(@item_indicator)}
                    </span>
                  </li>
                </ul>
              </li>

              <li :for={entry <- if(@has_groups, do: [], else: @items)} {item_attrs(@id, entry, @dir, @orientation)}>
                <span :if={Enum.empty?(@item)} {Connect.item_text(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
                  {entry.label}
                </span>
                <span :if={!Enum.empty?(@item)} {Connect.item_text(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
                  {render_slot(@item, entry)}
                </span>
                <span :if={!Enum.empty?(@item_indicator)} {Connect.item_indicator(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
                  {render_slot(@item_indicator)}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Corex.Component.Errors.field_errors scope="combobox" errors={@errors} error={@error} />
      <div style="display: none;" data-templates="combobox">
        <li data-combobox-empty data-template="true">
          {if Enum.empty?(@empty), do: @empty_text, else: render_slot(@empty)}
        </li>

        <li :if={@has_groups} :for={{group_id, group_items} <- @grouped_items} {Connect.item_group_template(%{id: @id, group_id: group_id, dir: @dir, orientation: @orientation})} data-template="true">
          <div {Connect.item_group_label_template(%{id: @id, group_id: group_id, html_for: group_id, dir: @dir, orientation: @orientation})}>
            {group_id}
          </div>
          <ul>
            <li :for={entry <- group_items} {item_attrs_template(@id, entry, @dir, @orientation)} data-template="true">
              <span :if={Enum.empty?(@item)} {Connect.item_text_template(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
                {entry.label}
              </span>
              <span :if={!Enum.empty?(@item)} {Connect.item_text_template(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
                {render_slot(@item, entry)}
              </span>
              <span :if={!Enum.empty?(@item_indicator)} {Connect.item_indicator_template(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
                {render_slot(@item_indicator)}
              </span>
            </li>
          </ul>
        </li>

        <li :for={entry <- if(@has_groups, do: [], else: @items)} {item_attrs_template(@id, entry, @dir, @orientation)} data-template="true">
          <span :if={Enum.empty?(@item)} {Connect.item_text_template(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
            {entry.label}
          </span>
          <span :if={!Enum.empty?(@item)} {Connect.item_text_template(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
            {render_slot(@item, entry)}
          </span>
          <span :if={!Enum.empty?(@item_indicator)} {Connect.item_indicator_template(%{id: @id, item: entry, dir: @dir, orientation: @orientation})}>
            {render_slot(@item_indicator)}
          </span>
        </li>
      </div>
    </div>
    """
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

  defp item_attrs_template(id, entry, dir, orientation) do
    base =
      Connect.item_template(%{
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

  defp normalize_value_to_ids(items, value_list) do
    Enum.map(value_list, &resolve_value_id(items, &1))
  end

  defp resolve_value_id(items, val) do
    by_value = Enum.find(items, &(to_string(&1.value) == val))
    by_label = Enum.find(items, &(&1.label == val))

    cond do
      by_value != nil -> val
      by_label != nil -> to_string(by_label.value)
      true -> val
    end
  end

  api_doc(
    "Set selected value(s) from a control (`phx-click`). Pass a list, comma-separated string, or single value (normalized like the component)."
  )

  @spec set_value(String.t(), term()) :: Phoenix.LiveView.JS.t()
  @spec set_value(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  defdelegate set_value(combobox_id, value), to: Api

  api_doc("Set selection from `handle_event`. Pushes `combobox_set_value`.")

  defdelegate set_value(socket, combobox_id, value), to: Api

  api_doc("Open or close the menu from a control (`phx-click`).")

  @spec set_open(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec set_open(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  defdelegate set_open(combobox_id, open), to: Api

  api_doc("Open or close the menu from `handle_event`. Pushes `combobox_set_open`.")

  defdelegate set_open(socket, combobox_id, open), to: Api

  defp combobox_connect_props(assigns) do
    props = %{
      id: assigns.id,
      items: assigns.items,
      items_json: Map.get(assigns, :items_json),
      form_field: assigns[:form_field] == true,
      placeholder: assigns.placeholder,
      value: Map.get(assigns, :raw_value, assigns.value),
      name: assigns.name,
      form: assigns.form,
      translation: assigns.translation,
      always_submit_on_enter: assigns.always_submit_on_enter,
      auto_focus: assigns.auto_focus,
      close_on_select: assigns.close_on_select,
      dir: assigns.dir,
      orientation: assigns.orientation,
      input_behavior: assigns.input_behavior,
      loop_focus: assigns.loop_focus,
      multiple: assigns.multiple,
      invalid: assigns.invalid,
      read_only: assigns.read_only,
      required: assigns.required,
      on_open_change: assigns.on_open_change,
      on_open_change_client: assigns.on_open_change_client,
      on_input_value_change: assigns.on_input_value_change,
      on_input_value_change_client: assigns.on_input_value_change_client,
      on_value_change: assigns.on_value_change,
      on_value_change_client: assigns.on_value_change_client,
      on_highlight_change: assigns.on_highlight_change,
      on_highlight_change_client: assigns.on_highlight_change_client,
      on_select: assigns.on_select,
      on_select_client: assigns.on_select_client,
      positioning: assigns.positioning,
      redirect: assigns.redirect,
      disabled: assigns.disabled,
      filter: assigns.filter,
      allow_custom_value: Map.get(assigns, :allow_custom_value, false),
      selection_behavior: Map.get(assigns, :selection_behavior, "replace"),
      clear_on_empty: Map.get(assigns, :clear_on_empty, false),
      open_on_click: Map.get(assigns, :open_on_click),
      open_on_change: Map.get(assigns, :open_on_change),
      open_on_key_press: Map.get(assigns, :open_on_key_press),
      composite: Map.get(assigns, :composite),
      disable_layer: Map.get(assigns, :disable_layer),
      submit_name: Map.get(assigns, :submit_name)
    }

    props
    |> Connect.props()
    |> Corex.FormField.put_form_field_attrs(assigns)
  end
end
