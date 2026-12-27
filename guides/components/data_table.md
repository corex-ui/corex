# Data Table

Phoenix table component for tabular data with column slots, optional row actions, sorting, and row selection.

Supports in-memory lists, LiveView stream rows (`phx-update="stream"`), and Ecto-backed pages paired with [`Corex.Pagination`](Corex.Pagination.html). See [`data_table/1`](#data_table/1) for anatomy and patterns (basic, actions, streaming, sortable, selectable, with database).

Helpers: [`Corex.DataTable.Sort`](Corex.DataTable.Sort.html), [`Corex.DataTable.Selection`](Corex.DataTable.Selection.html).

Renders a table with data.

## Anatomy

<!-- tabs-open -->

### Basic

```heex
<.data_table id="basic-table" class="data-table" rows={@list_rows}>
  <:col :let={row} label="ID">{row.id}</:col>
  <:col :let={row} label="Name">{row.name}</:col>
  <:col :let={row} label="Role">{row.role}</:col>
  <:col :let={row} label="Email">{row.email}</:col>
</.data_table>
```

### Actions

Use the `:action` slot to add actions for each row, like Edit and Delete buttons.

```heex
<.data_table id="basic-table" class="data-table" rows={@list_rows}>
  <:col :let={row} label="ID">{row.id}</:col>
  <:col :let={row} label="Name">{row.name}</:col>
  <:col :let={row} label="Role">{row.role}</:col>
  <:col :let={row} label="Email">{row.email}</:col>
  <:action :let={row}>
    <.action phx-click="edit" phx-value-id={row.id}>Edit</.action>
    <.action phx-click="delete" phx-value-id={row.id}>Delete</.action>
  </:action>
</.data_table>
```

### Streaming

Pass the stream to `rows`. Column slot receives `{id, item}`. Items need an `:id` field (or use `stream_configure/3` with `:dom_id`). Add rows with `stream_insert/3`.

```elixir
# mount
socket |> stream(:items, []) |> assign(:next_id, 1)
```

```heex
<.data_table id="my-table" class="data-table" rows={@streams.items}>
  <:col :let={{_id, item}} label="Name">{item.name}</:col>
</.data_table>
```

Add a row: `stream_insert(socket, :items, %{id: id, name: "New"})` from `handle_event` or `handle_info`.

With the `:empty` slot, the empty row stays in the DOM and is hidden by the `data-table` stylesheet whenever the tbody has data rows (same idea as [stream empty state siblings](https://elixirforum.com/t/stream-empty-state-is-there-a-way-to-check-when-a-stream-is-empty/57219/20); avoids counting stream items on the server).

### Row click

Pass `row_click` to handle clicks on data cells (not the action column). Use `JS.push/2` to update LiveView state without navigating.

```heex
<p :if={@row_clicked}>Row clicked: {@row_clicked}</p>
<.data_table
  id="users-table"
  class="data-table"
  rows={@users}
  row_click={fn user -> JS.push("row_click", value: %{id: user.id, name: user.name}) end}
>
  <:col :let={user} label="Name">{user.name}</:col>
  <:action :let={user}>
    <.action class="button ui-size-sm">Edit</.action>
  </:action>
</.data_table>
```

```elixir
def handle_event("row_click", %{"id" => id, "name" => name}, socket) do
  {:noreply, assign(socket, :row_clicked, "#{name} (##{id})")}
end
```

### Sortable

Set `sort_by`, `sort_order`, `on_sort`; give each sortable column a `name`. Delegate sorting to [`Corex.DataTable.Sort`](Corex.DataTable.Sort.html). Pass `:sort_columns` when you want an explicit whitelist; otherwise allowed columns are inferred from row map keys. Sort triggers send `phx-value-sort_by` and `phx-value-table_id` (the table `id`) with the `on_sort` event. LiveView minimum:

```elixir
# mount
socket
|> assign(:users, users)
|> Corex.DataTable.Sort.assign_for_sort(:users,
  default_sort_by: :id,
  default_sort_order: :asc,
  sort_columns: [:id, :name]
)

# handle_event("sort", params, socket)
{:noreply, Corex.DataTable.Sort.handle_sort(socket, params, :users)}
```

```heex
<.data_table id="users-sortable" class="data-table" rows={@users} sort_by={@sort_by} sort_order={@sort_order} on_sort="sort">
  <:col :let={user} label="ID" name={:id}>{user.id}</:col>
  <:col :let={user} label="Name" name={:name}>{user.name}</:col>
  <:sort_icon :let={%{direction: direction}}>
    <.heroicon name={%{asc: "hero-chevron-up", desc: "hero-chevron-down", none: "hero-chevron-up-down"}[direction]} />
  </:sort_icon>
</.data_table>
```

When several tables share one `on_sort` handler, use [`Corex.DataTable.Sort.handle_sort_for/3`](Corex.DataTable.Sort.html#handle_sort_for/3). It reads `table_id` from the event params (`phx-value-table_id`) and keeps `%{sort_by, sort_order}` under `:data_table_sort` keyed by that id. Pair with [`sorted_rows/3`](Corex.DataTable.Sort.html#sorted_rows/3) when rendering each table:

```elixir
def handle_event("sort", params, socket) do
  {:noreply,
   Corex.DataTable.Sort.handle_sort_for(socket, params, sort_columns: [:id, :name])}
end
```

### Selectable

Set `selectable`, `selected`, `on_select`, `on_select_all`, and `row_id`. Always pass `row_id` on
list rows (e.g. `row_id={&"user-#{&1.id}"}`) so checkbox ids stay stable and match
[`Corex.DataTable.Selection`](Corex.DataTable.Selection.html). Stream rows default to the stream
dom id when `row_id` is omitted. Omitting `row_id` on a list table falls back to `inspect/1`
(legacy, discouraged); dev logs a warning when `:debug` is enabled on `:corex`.

```elixir
# mount
socket
|> assign(:users, users)
|> Corex.DataTable.Selection.assign_for_selection(:users, table_id: "users-table", row_id: &"user-#{&1.id}")

def handle_event("select", params, socket) do
  {:noreply, Corex.DataTable.Selection.handle_select(socket, params, :users)}
end

def handle_event("select_all", params, socket) do
  {:noreply, Corex.DataTable.Selection.handle_select_all(socket, params, :users)}
end
```

```heex
<.data_table
  id="users-table"
  class="data-table"
  rows={@users}
  row_id={&"user-#{&1.id}"}
  selectable={true}
  selected={@selected}
  on_select="select"
  on_select_all="select_all"
  checkbox_class="checkbox"
>
  <:checkbox_indicator>
    <.heroicon name="hero-check" />
  </:checkbox_indicator>
  <:col :let={user} label="ID" name={:id}>{user.id}</:col>
  <:col :let={user} label="Name" name={:name}>{user.name}</:col>
  <:col :let={user} label="Email" name={:email}>{user.email}</:col>
</.data_table>
```

### With database

Sort and paginate in your context (`order_by`, `limit`, `offset`), then pass each page to `<.data_table>` and `<.pagination>`. Re-fetch on `on_sort` and `on_page_change`.

```elixir
# mount
{rows, total} = MyApp.list_cities(page: 1, page_size: 10, order_by: :name, order_dir: :asc)

{:ok,
 socket
 |> assign(:cities, rows)
 |> assign(:page, 1)
 |> assign(:page_size, 10)
 |> assign(:sort_columns, [:name])
 |> assign(:sort_by, :name)
 |> assign(:sort_order, :asc)
 |> assign(:total, total)}
```

```heex
<.data_table
  id="cities-table"
  class="data-table"
  rows={@cities}
  sort_by={@sort_by}
  sort_order={@sort_order}
  on_sort="sort"
>
  <:col :let={city} label="Name" name={:name}>{city.name}</:col>
</.data_table>
<.pagination
  id="cities-pagination"
  class="pagination"
  count={@total}
  page={@page}
  page_size={@page_size}
  on_page_change="page"
/>
```

```elixir
def handle_event("sort", %{"sort_by" => sort_by_param}, socket) do
  case Corex.DataTable.Sort.parse_sort_by(sort_by_param, socket.assigns.sort_columns) do
    {:ok, sort_by} ->
      order =
        if socket.assigns.sort_by == sort_by do
          if socket.assigns.sort_order == :asc, do: :desc, else: :asc
        else
          :asc
        end

      {rows, total} =
        MyApp.list_cities(
          page: 1,
          page_size: socket.assigns.page_size,
          order_by: sort_by,
          order_dir: order
        )

      {:noreply,
       socket
       |> assign(:cities, rows)
       |> assign(:page, 1)
       |> assign(:sort_by, sort_by)
       |> assign(:sort_order, order)
       |> assign(:total, total)}

    :error ->
      {:noreply, socket}
  end
end

def handle_event("page", %{"page" => page}, socket) do
  page = String.to_integer(page)

  {rows, total} =
    MyApp.list_cities(
      page: page,
      page_size: socket.assigns.page_size,
      order_by: socket.assigns.sort_by,
      order_dir: socket.assigns.sort_order
    )

  {:noreply,
   socket
   |> assign(:cities, rows)
   |> assign(:page, page)
   |> assign(:total, total)}
end
```

<!-- tabs-close -->

## Style

Use data attributes to target elements:

```css
[data-data-table-root] {}
[data-data-table-thead] {}
[data-data-table-tbody] {}
[data-data-table-row] {}
[data-data-table-cell] {}
[data-data-table-grow-cell] {}
[data-data-table-col-grow] {}
[data-data-table-sort-header] {}
[data-data-table-sort-text] {}
[data-data-table-sort-icon-container] {}
[data-data-table-sort-trigger] {}
[data-data-table-selection-header] {}
[data-data-table-selection-cell] {}
[data-data-table-action-header] {}
[data-data-table-action-cell] {}
[data-data-table-actions] {}
[data-data-table-empty-row] {}
[data-data-table-empty] {}
```

With the `data-table` class, the stylesheet hides `[data-data-table-empty-row]` when it is not the only row in the tbody so list and stream tables can use `<:empty>` without server-side row counts.

If you wish to use the default Corex styling, use the class `data-table` on the component.

Modifier classes on the root:

- `data-table ui-size-sm|md|lg|xl` — font size and padding on header and body cells; selection checkbox control size
- `data-table ui-accent|brand|alert|success|info` — header ink (`--ctl-ink-text`) on column titles and action header; selection checkbox ink

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Default host caps use `max-width` and `max-height` at `--container-md`. Override on the host with the same container scale as width, e.g. `max-w-none`, `max-h-none`, `max-h-2xs`, `min-h-md`, or `h-full` in a sized parent.

Optional `dir="ltr"` or `dir="rtl"` on the component root for text direction.
This requires the `corex_design` dependency and `mix corex.design.build`; import the component css file.

```css
@import "../corex/corex.css";
```
