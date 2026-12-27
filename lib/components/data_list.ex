defmodule Corex.DataList do
  @moduledoc ~S'''
  Phoenix component for rendering semantic data lists.

  ## Anatomy

  ```heex
  <.data_list
    class="data-list"
    items={
      Corex.Content.new([
        %{
          label: "Lorem ipsum dolor sit amet",
          content: "Consectetur adipiscing elit. Sed sodales ullamcorper tristique."
        },
        %{
          label: "Duis dictum gravida odio ac pharetra?",
          content: "Nullam eget vestibulum ligula, at interdum tellus."
        },
        %{
          label: "Donec condimentum ex mi",
          content: "Congue molestie ipsum gravida a. Sed ac eros luctus."
        }
      ])
    }
  />
  ```

  Events, forms, API, and styling live in the [data_list guide](components/data_list.html).
  '''
  @doc type: :component

  use Phoenix.Component

  @doc """
  Renders a semantic data list.

  ## Anatomy

  <!-- tabs-open -->

  ### Minimal

  ```heex
  <.data_list
    class="data-list"
    items={
      Corex.Content.new([
        %{label: "Name", content: "Marie Curie"},
        %{label: "Field", content: "Physics"}
      ])
    }
  />
  ```

  ### Manual slots

  ```heex
  <.data_list class="data-list">
    <:label value="lorem">Lorem ipsum dolor sit amet</:label>
    <:content value="lorem">Consectetur adipiscing elit.</:content>
  </.data_list>
  ```

  ### Custom slots

  ```heex
  <.data_list class="data-list" items={Corex.Content.new([...])}>
    <:label :let={item}>{item.label}</:label>
    <:content :let={item}>{item.content}</:content>
  </.data_list>
  ```

  ### Empty

  ```heex
  <.data_list class="data-list" items={[]}>
    <:empty>No entries</:empty>
  </.data_list>
  ```

  <!-- tabs-close -->
  """

  attr(:items, :list,
    default: [],
    doc: "Items from `Corex.Content.new/1` (see `Corex.Content` for the full contract)"
  )

  attr(:rest, :global)

  attr(:orientation, :string,
    default: "vertical",
    values: ["vertical", "horizontal"],
    doc: "Layout orientation of items"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc: "Text direction"
  )

  slot :label,
    required: false,
    doc: "Manual: label slot with `value`. Custom: `:let={item}` with `items`." do
    attr(:value, :string)
    attr(:class, :string)
  end

  slot :content,
    required: false,
    doc: "Manual: content slot with `value`. Custom: `:let={item}` with `items`." do
    attr(:value, :string)
    attr(:class, :string)
  end

  slot(:empty, doc: "Optional content when the list has no rows")

  def data_list(assigns) do
    assigns =
      assigns
      |> assign(:items, assigns.items || [])
      |> data_list_assign_manual_mode!()
      |> then(fn a -> assign(a, :data_list_has_items, data_list_has_items?(a)) end)

    ~H"""
    <div {@rest}>
      <div
        :if={@empty != []}
        data-data-list-empty
      >
        {render_slot(@empty)}
      </div>
      <dl
        :if={@data_list_has_items}
        data-data-list-root
        data-orientation={@orientation}
        dir={@dir}
        tabindex="0"
      >
        <div
          :if={@data_list_manual_mode}
          :for={panel <- @data_list_manual_panels}
          class={panel_label_class(panel)}
          data-data-list-item
        >
          <dt data-data-list-label>
            {render_slot(panel.label)}
          </dt>
          <dd data-data-list-content>
            {render_slot(panel.content)}
          </dd>
        </div>

        <div
          :if={!@data_list_manual_mode}
          :for={entry <- @items}
          data-data-list-item
        >
          <dt data-data-list-label>
            {if @label != [], do: render_slot(@label, entry), else: entry.label}
          </dt>
          <dd data-data-list-content>
            {if @content != [], do: render_slot(@content, entry), else: entry.content}
          </dd>
        </div>
      </dl>
    </div>
    """
  end

  defp data_list_assign_manual_mode!(assigns) do
    manual? = manual_data_list_mode?(assigns)

    if manual? and assigns.items != [] do
      raise ArgumentError,
            "DataList: use either items={Corex.Content.new([...])} or manual :label/:content slots, not both"
    end

    if not manual? and assigns.items != [] and manual_slot_entries?(assigns) do
      raise ArgumentError,
            "DataList: manual :label/:content slots with value require an empty items list; use :let={item} with items"
    end

    if manual? do
      panels =
        Corex.Slot.resolve_panels!(
          %{label: assigns.label, content: assigns.content},
          required: [:label, :content],
          component: "DataList"
        )

      assign(assigns, :data_list_manual_mode, true)
      |> assign(:data_list_manual_panels, panels)
    else
      assign(assigns, :data_list_manual_mode, false)
      |> assign(:data_list_manual_panels, [])
    end
  end

  defp manual_data_list_mode?(assigns) do
    Enum.empty?(assigns.items) and assigns.label != [] and assigns.content != []
  end

  defp manual_slot_entries?(assigns) do
    Enum.any?(assigns.label, &Map.get(&1, :value)) or
      Enum.any?(assigns.content, &Map.get(&1, :value))
  end

  defp data_list_has_items?(assigns) do
    (assigns.data_list_manual_mode and assigns.data_list_manual_panels != []) or
      (!assigns.data_list_manual_mode and assigns.items != [])
  end

  defp panel_label_class(%{label: label}) when is_map(label) do
    Map.get(label, :class)
  end

  defp panel_label_class(_), do: nil
end
