defmodule Corex.Menu do
  @moduledoc ~S'''
  Menu for Phoenix LiveView. Behavior follows [Zag.js Menu](https://zagjs.com/components/react/menu).

  ## Anatomy

  ```heex
  <.menu id="menu-1"
    class="menu"
    items={[
      %Corex.Tree.Item{
        value: "edit",
        label: "Edit"
      },
      %Corex.Tree.Item{
        value: "duplicate",
        label: "Duplicate"
      },
      %Corex.Tree.Item{
        value: "delete",
        label: "Delete"
      }
    ]}
  >
    <:trigger>Actions</:trigger>
    <:indicator>
      <.heroicon name="hero-chevron-down" />
    </:indicator>
  </.menu>
  ```

  Events, forms, API, and styling live in the [menu guide](components/menu.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Api.Imports, to: Corex.Menu.Api

  import Corex.Api.Doc
  alias Corex.Menu.Connect
  alias Corex.Positioning

  @doc """
  Renders a menu component.

  You can use either:
  - The `:items` attribute for programmatic item generation from a list of `%Corex.Tree.Item{}` structs
  - Manual item definition with full control using slots

  When using `:items`, each item MUST be a `%Corex.Tree.Item{}` struct with:
  - `:value` - Unique value for the item (used by the client and for `value` / selection APIs)
  - `:label` (required) - label text for the item
  - `:children` (optional) - list of nested `%Corex.Tree.Item{}` structs for nested menus
  - `:disabled` (optional, default: false) - whether the item is disabled
  - `:group` (optional) - group identifier for grouping items
  - `:meta` (optional) - map containing additional metadata
  """

  attr(:id, :string,
    required: false,
    doc: "The id of the menu, useful for API to identify the menu"
  )

  attr(:items, :list,
    default: nil,
    doc: "Items from `Corex.Tree.new/1` (see `Corex.Tree` for the full contract)"
  )

  attr(:positioning, Positioning,
    default: %Positioning{slide: false},
    doc: "Floating UI positioning (placement, gutter, flip, etc.)"
  )

  attr(:close_on_select, :boolean,
    default: true,
    doc: "Whether to close the menu when an item is selected"
  )

  attr(:loop_focus, :boolean,
    default: false,
    doc: "Whether to loop focus when navigating with keyboard"
  )

  attr(:typeahead, :boolean,
    default: true,
    doc: "Whether to enable typeahead navigation"
  )

  attr(:composite, :boolean,
    default: false,
    doc: "Whether the menu is composed with other composite widgets"
  )

  attr(:value, :string,
    default: nil,
    doc: "The value of the item to highlight when the menu opens"
  )

  attr(:disabled, :boolean,
    default: false,
    doc: "Whether the menu trigger is disabled"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc:
      "The direction of the menu. When nil, derived from document (html lang + config :rtl_locales)"
  )

  attr(:orientation, :string,
    default: "vertical",
    values: ["horizontal", "vertical"],
    doc: "Layout orientation for CSS and ignored attribute lists."
  )

  attr(:aria_label, :string,
    default: nil,
    doc: "The aria-label for the menu"
  )

  attr(:on_select, :string,
    default: nil,
    doc: "The server event name when an item is selected"
  )

  attr(:on_select_client, :string,
    default: nil,
    doc: "The client event name when an item is selected"
  )

  attr(:redirect, :boolean,
    default: false,
    doc: """
    When true, selecting an item triggers redirect-on-select using the item's value (or `:to`)
    as the destination. Each item picks the navigation kind via its `:redirect` field
    (`:href` (default) | `:patch` | `:navigate` | `false`); set `:new_tab` to open in a new tab.
    """
  )

  attr(:on_open_change, :string,
    default: nil,
    doc: "The server event name when the menu opens or closes"
  )

  attr(:on_open_change_client, :string,
    default: nil,
    doc: "The client event name when the menu opens or closes"
  )

  attr(:rest, :global)

  slot :trigger, required: true, doc: "The trigger button content" do
    attr(:class, :string, required: false)
  end

  slot :indicator, required: false, doc: "Optional indicator content (e.g., icon or arrow)" do
    attr(:class, :string, required: false)
  end

  slot :nested_indicator,
    required: false,
    doc: "Optional indicator content for nested menu triggers (defaults to arrow right)" do
    attr(:class, :string, required: false)
  end

  slot :item,
    required: false,
    doc:
      "Optional. Custom content for each menu item. Use :let={item} to receive the item (Corex.Tree.Item)." do
    attr(:class, :string, required: false)
  end

  def menu(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (menu)")
      |> Corex.Tree.validate_items_assigns!(component: "menu")
      |> assign_menu_entries()

    menu_entries =
      with_item_structs(assigns.menu_entries, assigns.id, assigns.dir, assigns.orientation)

    group_entries = Enum.filter(menu_entries, &match?({:group, _, _, _}, &1))
    item_entries = Enum.filter(menu_entries, &match?({:item, _, _}, &1))

    assigns =
      assigns
      |> assign(:menu_group_entries, group_entries)
      |> assign(:menu_item_entries, item_entries)

    ~H"""
    <div
      id={@id}
      phx-hook="Menu"
      phx-mounted={Connect.ignore_hook(@id)}
      data-loading
      {@rest}
      {Connect.props(%{
        id: @id,
        close_on_select: @close_on_select,
        loop_focus: @loop_focus,
        typeahead: @typeahead,
        composite: @composite,
        value: @value,
        dir: @dir,
        orientation: @orientation,
        aria_label: @aria_label,
        on_select: @on_select,
        on_select_client: @on_select_client,
        redirect: @redirect,
        on_open_change: @on_open_change,
        on_open_change_client: @on_open_change_client,
        positioning: @positioning
      })}
    >
      <div {Connect.root(%{id: @id, dir: @dir, orientation: @orientation})}>
        <button {Connect.trigger(%{
          id: @id,
          disabled: @disabled,
          dir: @dir,
          orientation: @orientation
        })}>
          <span data-menu-item-text>
            {render_slot(@trigger)}
          </span>
          <span
            :if={@indicator != []}
            {Connect.indicator(%{id: @id, dir: @dir, orientation: @orientation})}
          >
            {render_slot(@indicator)}
          </span>
        </button>

        <div {Connect.positioner(%{id: @id, dir: @dir, orientation: @orientation})}>
          <div {Connect.content(%{id: @id, dir: @dir, orientation: @orientation})}>
            <div {Connect.list(%{id: @id, dir: @dir, orientation: @orientation})}>
            <div
              :for={{:group, group_id, group_label, group_items} <- @menu_group_entries}
              {Connect.item_group(%{id: @id, group_id: group_id, dir: @dir, orientation: @orientation})}
            >
              <div
                {Connect.item_group_label(%{id: @id, group_id: group_id, dir: @dir, orientation: @orientation})}
              >
                {group_label}
              </div>
              <div
                :for={{item, item_struct} <- group_items}
                {Connect.item(item_struct)}
              >
                <div :if={@item != []} data-menu-item-text>
                  {render_slot(@item, item)}
                </div>
                <span :if={@item == []} data-menu-item-text>
                  {item.label}
                </span>
                <span
                  :if={item.children != [] && item.children != nil && @nested_indicator != []}
                  data-menu-item-indicator
                  dir={@dir}
                >
                  {render_slot(@nested_indicator)}
                </span>
                <div :if={item.children != [] && item.children != nil}>
                  <.menu_nested_items
                    menu_id={@id}
                    item={item}
                    dir={@dir}
                    orientation={@orientation}
                    nested_indicator={@nested_indicator}
                    item_slot={@item}
                    close_on_select={@close_on_select}
                    loop_focus={@loop_focus}
                    typeahead={@typeahead}
                    composite={@composite}
                    redirect={@redirect}
                    on_select={@on_select}
                    on_select_client={@on_select_client}
                    on_open_change={@on_open_change}
                    on_open_change_client={@on_open_change_client}
                    positioning={@positioning}
                  />
                </div>
              </div>
            </div>

            <div
              :for={{:item, item, item_struct} <- @menu_item_entries}
              {Connect.item(item_struct)}
            >
              <div :if={@item != []} data-menu-item-text>
                {render_slot(@item, item)}
              </div>
              <span :if={@item == []} data-menu-item-text>
                {item.label}
              </span>
              <span
                :if={item.children != [] && item.children != nil && @nested_indicator != []}
                data-menu-item-indicator
                dir={@dir}
              >
                {render_slot(@nested_indicator)}
              </span>
              <div :if={item.children != [] && item.children != nil}>
                <.menu_nested_items
                  menu_id={@id}
                  item={item}
                  dir={@dir}
                  orientation={@orientation}
                  nested_indicator={@nested_indicator}
                  item_slot={@item}
                  close_on_select={@close_on_select}
                  loop_focus={@loop_focus}
                  typeahead={@typeahead}
                  composite={@composite}
                  redirect={@redirect}
                  on_select={@on_select}
                  on_select_client={@on_select_client}
                  on_open_change={@on_open_change}
                  on_open_change_client={@on_open_change_client}
                  positioning={@positioning}
                />
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    """
  end

  attr(:menu_id, :string, required: true)
  attr(:item, Corex.Tree.Item, required: true)
  attr(:dir, :string, required: true)
  attr(:orientation, :string, required: true)
  attr(:nested_indicator, :list, required: true)
  attr(:item_slot, :list, required: true)
  attr(:close_on_select, :boolean, required: true)
  attr(:loop_focus, :boolean, required: true)
  attr(:typeahead, :boolean, required: true)
  attr(:composite, :boolean, required: true)
  attr(:redirect, :boolean, required: true)
  attr(:on_select, :string, default: nil)
  attr(:on_select_client, :string, default: nil)
  attr(:on_open_change, :string, default: nil)
  attr(:on_open_change_client, :string, default: nil)
  attr(:positioning, Positioning, required: true)

  defp menu_nested_items(assigns) do
    nested_id = "#{assigns.menu_id}:#{assigns.item.value}"
    children = List.wrap(assigns.item.children)

    entries =
      children
      |> build_menu_entries()
      |> with_item_structs(nested_id, assigns.dir, assigns.orientation)

    group_entries = Enum.filter(entries, &match?({:group, _, _, _}, &1))
    item_entries = Enum.filter(entries, &match?({:item, _, _}, &1))

    assigns =
      assigns
      |> assign(:nested_id, nested_id)
      |> assign(:nested_group_entries, group_entries)
      |> assign(:nested_item_entries, item_entries)

    ~H"""
    <div
      phx-hook="Menu"
      phx-mounted={Connect.ignore_hook(@nested_id)}
      data-loading
      {Connect.nested_menu(%{id: @nested_id, dir: @dir, orientation: @orientation})}
      {Connect.props(%{
        id: @nested_id,
        close_on_select: @close_on_select,
        loop_focus: @loop_focus,
        typeahead: @typeahead,
        composite: @composite,
        value: nil,
        dir: @dir,
        orientation: @orientation,
        aria_label: nil,
        on_select: @on_select,
        on_select_client: @on_select_client,
        redirect: @redirect,
        on_open_change: @on_open_change,
        on_open_change_client: @on_open_change_client,
        positioning: @positioning
      })}
    >
      <div {Connect.root(%{id: @nested_id, dir: @dir, orientation: @orientation})}>
        <div {Connect.positioner(%{id: @nested_id, dir: @dir, orientation: @orientation})}>
          <div {Connect.content(%{id: @nested_id, dir: @dir, orientation: @orientation})}>
            <div {Connect.list(%{id: @nested_id, dir: @dir, orientation: @orientation})}>
            <div
              :for={{:group, group_id, group_label, group_items} <- @nested_group_entries}
              {Connect.item_group(%{id: @nested_id, group_id: group_id, dir: @dir, orientation: @orientation})}
            >
              <div
                {Connect.item_group_label(%{id: @nested_id, group_id: group_id, dir: @dir, orientation: @orientation})}
              >
                {group_label}
              </div>
              <div
                :for={{nitem, item_struct} <- group_items}
                {Connect.item(item_struct)}
              >
                <div :if={@item_slot != []} data-menu-item-text>
                  {render_slot(@item_slot, nitem)}
                </div>
                <span :if={@item_slot == []} data-menu-item-text>
                  {nitem.label}
                </span>
                <span
                  :if={nitem.children != [] && nitem.children != nil && @nested_indicator != []}
                  data-menu-item-indicator
                  dir={@dir}
                >
                  {render_slot(@nested_indicator)}
                </span>
                <div :if={nitem.children != [] && nitem.children != nil}>
                  <.menu_nested_items
                    menu_id={@nested_id}
                    item={nitem}
                    dir={@dir}
                    orientation={@orientation}
                    nested_indicator={@nested_indicator}
                    item_slot={@item_slot}
                    close_on_select={@close_on_select}
                    loop_focus={@loop_focus}
                    typeahead={@typeahead}
                    composite={@composite}
                    redirect={@redirect}
                    on_select={@on_select}
                    on_select_client={@on_select_client}
                    on_open_change={@on_open_change}
                    on_open_change_client={@on_open_change_client}
                    positioning={@positioning}
                  />
                </div>
              </div>
            </div>

            <div
              :for={{:item, nitem, item_struct} <- @nested_item_entries}
              {Connect.item(item_struct)}
            >
              <div :if={@item_slot != []} data-menu-item-text>
                {render_slot(@item_slot, nitem)}
              </div>
              <span :if={@item_slot == []} data-menu-item-text>
                {nitem.label}
              </span>
              <span
                :if={nitem.children != [] && nitem.children != nil && @nested_indicator != []}
                data-menu-item-indicator
                dir={@dir}
              >
                {render_slot(@nested_indicator)}
              </span>
              <div :if={nitem.children != [] && nitem.children != nil}>
                <.menu_nested_items
                  menu_id={@nested_id}
                  item={nitem}
                  dir={@dir}
                  orientation={@orientation}
                  nested_indicator={@nested_indicator}
                  item_slot={@item_slot}
                  close_on_select={@close_on_select}
                  loop_focus={@loop_focus}
                  typeahead={@typeahead}
                  composite={@composite}
                  redirect={@redirect}
                  on_select={@on_select}
                  on_select_client={@on_select_client}
                  on_open_change={@on_open_change}
                  on_open_change_client={@on_open_change_client}
                  positioning={@positioning}
                />
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    """
  end

  defp menu_item_struct(menu_id, dir, orientation, item) do
    %{
      id: menu_id,
      value: item.value,
      to: Map.get(item, :to),
      disabled: item.disabled,
      dir: dir,
      orientation: orientation,
      has_nested: item.children != [] && item.children != nil,
      nested_menu_id:
        if(item.children != [] && item.children != nil,
          do: "#{menu_id}:#{item.value}",
          else: nil
        ),
      redirect: Map.get(item, :redirect),
      new_tab: Map.get(item, :new_tab, false)
    }
  end

  defp with_item_structs(entries, menu_id, dir, orientation) when is_list(entries) do
    Enum.map(entries, fn
      {:group, group_id, group_label, group_items} ->
        structs =
          Enum.map(group_items, fn item ->
            {item, menu_item_struct(menu_id, dir, orientation, item)}
          end)

        {:group, group_id, group_label, structs}

      {:item, item} ->
        {:item, item, menu_item_struct(menu_id, dir, orientation, item)}
    end)
  end

  defp assign_menu_entries(%{items: nil} = assigns) do
    assign(assigns, :menu_entries, [])
  end

  defp assign_menu_entries(%{items: items} = assigns) when is_list(items) do
    assign(assigns, :menu_entries, build_menu_entries(items))
  end

  defp build_menu_entries(items) when is_list(items) do
    items_by_group = Enum.group_by(items, fn item -> item.group end)

    entries =
      items_by_group
      |> Enum.reject(fn {group, _} -> group == nil end)
      |> Enum.sort_by(fn {group, _} -> group end)
      |> Enum.flat_map(fn {group, group_items} ->
        [{:group, group, group, group_items}]
      end)

    ungrouped = Map.get(items_by_group, nil, []) |> Enum.map(&{:item, &1})
    entries ++ ungrouped
  end

  api_doc("Set menu open state from a control (`phx-click`). Targets the root with id `<id>`.")

  @spec set_open(String.t(), term()) :: Phoenix.LiveView.JS.t()
  @spec set_open(Phoenix.LiveView.Socket.t(), String.t(), term()) ::
          Phoenix.LiveView.Socket.t()
  defdelegate set_open(menu_id, open), to: Api

  api_doc("Set open state from `handle_event`. Pushes `menu_set_open`.")

  defdelegate set_open(socket, menu_id, open), to: Api
end
