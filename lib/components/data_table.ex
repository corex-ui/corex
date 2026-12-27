defmodule Corex.DataTable do
  @moduledoc ~S'''
  Phoenix table component for tabular data with column slots, optional row actions, sorting, and row selection.

  Supports in-memory lists, LiveView stream rows (`phx-update="stream"`), and Ecto-backed pages paired with [`Corex.Pagination`](Corex.Pagination.html). See [`data_table/1`](#data_table/1) for anatomy and patterns (basic, actions, streaming, sortable, selectable, with database).

  Helpers: [`Corex.DataTable.Sort`](Corex.DataTable.Sort.html), [`Corex.DataTable.Selection`](Corex.DataTable.Selection.html).

  ## Anatomy

  ```heex
  <.data_table id="basic-table" class="data-table" rows={[%{id: 1, name: "Ada", role: "admin", email: "ada@example.com"}]}>
    <:col :let={row} label="ID">{row.id}</:col>
    <:col :let={row} label="Name">{row.name}</:col>
    <:col :let={row} label="Role">{row.role}</:col>
    <:col :let={row} label="Email">{row.email}</:col>
  </.data_table>
  ```

  Events, forms, API, and styling live in the [data_table guide](components/data_table.html).
  '''
  @doc type: :component
  use Phoenix.Component

  alias Corex.DataTable.Translation

  require Logger

  @doc """
  Renders a table with data. See the module anatomy example and the data_table guide.
  """

  attr(:id, :string, required: true, doc: "The id of the table, used for LiveStream updates")
  attr(:rows, :list, required: true, doc: "The list of row data to render")

  attr(:row_id, :any,
    default: nil,
    doc:
      "Function `(row -> id)` for row and checkbox ids. Required for list tables when selectable={true}; stream rows default to the stream dom id when omitted"
  )

  attr(:row_click, :any, default: nil, doc: "the function for handling phx-click on each row")

  attr(:row_item, :any,
    default: &Function.identity/1,
    doc: "the function for mapping each row before calling the :col and :action slots"
  )

  attr(:translation, Corex.DataTable.Translation,
    default: nil,
    doc: "Override translatable strings"
  )

  attr(:sort_by, :atom, default: nil, doc: "The currently sorted column name")

  attr(:sort_order, :atom,
    default: :asc,
    values: [:asc, :desc],
    doc: "The current sort direction"
  )

  attr(:on_sort, :any,
    default: nil,
    doc: "The event to trigger when a sortable header is clicked"
  )

  attr(:selectable, :boolean, default: false, doc: "Whether the rows are selectable")
  attr(:selected, :list, default: [], doc: "The list of currently selected row IDs")
  attr(:on_select, :any, default: nil, doc: "The event to trigger when a single row is selected")

  attr(:on_select_all, :any,
    default: nil,
    doc: "The event to trigger when the select all checkbox is toggled"
  )

  attr(:checkbox_class, :string,
    default: nil,
    doc: "The class applied to the internal checkboxes"
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc: "Text direction"
  )

  attr(:rest, :global)

  slot :col, required: true do
    attr(:label, :string)
    attr(:class, :string, required: false)
    attr(:name, :atom, required: false, doc: "The field name used for sorting")
  end

  slot :sort_icon, doc: "the slot for showing the sort icon" do
    attr(:direction, :atom, doc: "the current sort direction (:asc or :desc)")
  end

  slot :action, doc: "the slot for showing user actions in the last table column" do
    attr(:class, :string, required: false)
  end

  slot(:checkbox_indicator, doc: "the slot for showing the checkbox indicator icon")

  slot(:empty, doc: "Optional slot shown when the table has no rows")

  def data_table(assigns) do
    assigns =
      assigns
      |> assign(
        :translation,
        Translation.resolve(Map.get(assigns, :translation))
      )
      |> resolve_row_id()

    assigns = assign(assigns, :selected_set, MapSet.new(List.wrap(assigns.selected)))

    ~H"""
    <div tabindex="0" dir={@dir} {@rest}>
      <table data-data-table-root>
        <colgroup>
          <col :if={@selectable} {part_attr(@id, "col-selection")} />
          <col :for={{_col, index} <- Enum.with_index(@col)} {part_attr(@id, col_data_part(index, length(@col)))} />
          <col :if={@action != []} {part_attr(@id, "col-action")} />
        </colgroup>
        <thead data-data-table-thead>
          <tr>
            <th :if={@selectable} data-data-table-selection-header scope="col" aria-label={@translation.select_all}>
              <Corex.Checkbox.checkbox
                id={"#{@id}-select-all"}
                class={@checkbox_class}
                checked={is_list(@rows) && @selected != [] && length(@selected) == length(@rows)}
                on_checked_change={@on_select_all}
                aria_label={@translation.select_all}
              >
                <:indicator :if={@checkbox_indicator != []}>
                  {render_slot(@checkbox_indicator)}
                </:indicator>
              </Corex.Checkbox.checkbox>
            </th>
            <th :for={{col, index} <- Enum.with_index(@col)} {part_attr(@id, cell_data_part(index, length(@col)))}>
              <div :if={@on_sort != nil && col[:name]} data-data-table-sort-header>
                <span data-data-table-sort-text>{col[:label]}</span>
                <span data-data-table-sort-icon-container>
                  <button
                    phx-click={@on_sort}
                    phx-value-sort_by={col[:name]}
                    phx-value-table_id={@id}
                    aria-label={"Sort by #{col[:label]}"}
                    data-data-table-sort-trigger
                    data-active={to_string(@sort_by == col[:name])}
                  >
                    <span
                      :if={@sort_icon != []}
                      :for={icon <- @sort_icon}
                      data-data-table-sort-icon
                    >
                      {render_slot(icon, %{direction: if(@sort_by == col[:name], do: @sort_order, else: :none)})}
                    </span>
                  </button>
                </span>
              </div>
              <span :if={@on_sort == nil || is_nil(col[:name])}>
                {col[:label]}
              </span>
            </th>
            <th :if={@action != []} data-data-table-action-header scope="col">
              {@translation.actions}
            </th>
          </tr>
        </thead>
        <tbody data-data-table-tbody id={@id} phx-update={is_struct(@rows, Phoenix.LiveView.LiveStream) && "stream"}>
          <tr :if={@empty != []} id={"#{@id}-empty"} data-data-table-empty-row>
            <td :if={@selectable} data-data-table-selection-cell></td>
            <td
              :for={{_col, index} <- Enum.with_index(@col)}
              {part_attr(@id, cell_data_part(index, length(@col)))}
            >
              <div :if={index == 0} data-data-table-empty>
                {render_slot(@empty)}
              </div>
            </td>
            <td :if={@action != []} data-data-table-action-cell></td>
          </tr>
          <%= for row <- @rows do %>
            <% row_id = @row_id && @row_id.(row) %>
            <tr id={row_id} data-data-table-row data-clickable={!!@row_click || nil}>
              <td :if={@selectable} data-data-table-selection-cell>
                <Corex.Checkbox.checkbox
                  id={"#{@id}-select-#{row_id}"}
                  class={@checkbox_class}
                  name={to_string(row_id)}
                  value={to_string(row_id)}
                  phx-value-id={row_id}
                  checked={MapSet.member?(@selected_set, row_id)}
                  on_checked_change={@on_select}
                  aria_label={@translation.select_row}
                >
                  <:indicator :if={@checkbox_indicator != []}>
                    {render_slot(@checkbox_indicator)}
                  </:indicator>
                </Corex.Checkbox.checkbox>
              </td>
              <td
                :for={{col, index} <- Enum.with_index(@col)}
                phx-click={@row_click && @row_click.(row)}
                {part_attr(@id, cell_data_part(index, length(@col)))}
              >
                {render_slot(col, @row_item.(row))}
              </td>
              <td :if={@action != []} data-data-table-action-cell>
                <div data-data-table-actions>
                  {render_slot(@action, @row_item.(row))}
                </div>
              </td>
            </tr>
          <% end %>
        </tbody>
      </table>
    </div>
    """
  end

  defp resolve_row_id(
         %{selectable: true, row_id: nil, rows: %Phoenix.LiveView.LiveStream{}} = assigns
       ) do
    assign(assigns, :row_id, fn {id, _item} -> id end)
  end

  defp resolve_row_id(%{selectable: true, row_id: nil} = assigns) do
    if Application.get_env(:corex, :debug) do
      Logger.warning(
        "data_table/1: row_id is recommended when selectable is true on list rows; " <>
          "using inspect/1 for checkbox ids (legacy fallback)"
      )
    end

    assign(assigns, :row_id, &inspect/1)
  end

  defp resolve_row_id(%{rows: %Phoenix.LiveView.LiveStream{}} = assigns) do
    assign(assigns, :row_id, assigns.row_id || fn {id, _item} -> id end)
  end

  defp resolve_row_id(assigns), do: assigns

  defp col_data_part(index, count) when index == count - 1, do: "col-grow"
  defp col_data_part(_, _), do: "col"

  defp cell_data_part(index, count) when index == count - 1, do: "grow-cell"
  defp cell_data_part(_, _), do: "cell"

  defp part_attr(id, part), do: Corex.Part.attr("data-table", part, id || "")
end
