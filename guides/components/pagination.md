# Pagination

Pagination for Phoenix LiveView. Behavior follows [Zag.js Pagination](https://zagjs.com/components/react/pagination).
Pagination and [Carousel](`Corex.Carousel`) both use **1-based** `page` (first page is `1`). Page numbers and ellipses are rendered on the server so the control is complete before the hook runs.

## Anatomy

<!-- tabs-open -->

### Minimal

```heex
<.pagination id="pagination-1" class="pagination" count={95} page_size={10}>
  <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
  <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
</.pagination>
```

### Controlled page

```heex
<.pagination id="pagination-2"
  class="pagination"
  count={18}
  page={@page}
  page_size={4}
  on_page_change="pagination_controlled_changed"
>
  <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
  <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
</.pagination>
```

```elixir
def mount(_params, _session, socket) do
  {:ok, assign(socket, :page, 1)}
end

def handle_event("pagination_controlled_changed", %{"page" => page}, socket) do
  {:noreply, assign(socket, :page, page)}
end
```

### Link mode

Set `type={:link}`, `to`, and optional `page_param` / `page_size_param`. The hook builds `href` on each control (SSR and client).

| `redirect` | Behavior |
| --- | --- |
| `:href` (default) | Full page load |
| `:patch` | `data-phx-link="patch"` (same as `<.navigate type="patch">`) |
| `:navigate` | `data-phx-link="redirect"` (same as `<.navigate type="navigate">`) |

For assigns-driven state, prefer `type={:button}`, bind `page`, and handle `on_page_change` instead of link mode.

### Translation

```heex
<.pagination id="pagination-3"
  class="pagination"
  count={95}
  page_size={10}
  translation={%Corex.Pagination.Translation{
    previous_trigger_label: Corex.Gettext.gettext("Previous page"),
    next_trigger_label: Corex.Gettext.gettext("Next page"),
    item_label:
      Corex.Gettext.gettext("Page %{page} of %{total_pages}",
        page: "%{page}",
        total_pages: "%{total_pages}"
      )
  }}
>
  <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
  <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
</.pagination>
```

<!-- tabs-close -->

## API

Requires a stable `id` on `<.pagination>`.

| Function | Action | Returns |
| -------- | ------ | ------- |
| [`set_page/2`](#set_page/2) | Set active page (client) | `%Phoenix.LiveView.JS{}` |
| [`set_page/3`](#set_page/3) | Set active page (server) | `socket` |
| [`set_page_size/2`](#set_page_size/2) | Set page size (client) | `%Phoenix.LiveView.JS{}` |
| [`set_page_size/3`](#set_page_size/3) | Set page size (server) | `socket` |
| [`go_to_next_page/1`](#go_to_next_page/1) | Next page (client) | `%Phoenix.LiveView.JS{}` |
| [`go_to_next_page/2`](#go_to_next_page/2) | Next page (server) | `socket` |
| [`go_to_prev_page/1`](#go_to_prev_page/1) | Previous page (client) | `%Phoenix.LiveView.JS{}` |
| [`go_to_prev_page/2`](#go_to_prev_page/2) | Previous page (server) | `socket` |
| [`go_to_first_page/1`](#go_to_first_page/1) | First page (client) | `%Phoenix.LiveView.JS{}` |
| [`go_to_first_page/2`](#go_to_first_page/2) | First page (server) | `socket` |
| [`go_to_last_page/1`](#go_to_last_page/1) | Last page (client) | `%Phoenix.LiveView.JS{}` |
| [`go_to_last_page/2`](#go_to_last_page/2) | Last page (server) | `socket` |

<!-- tabs-open -->

### set_page

```heex
<.action phx-click={Corex.Pagination.set_page("pagination-api-bind", 5)} class="button ui-size-sm">5</.action>
<.pagination id="pagination-api-bind" class="pagination" count={95} page={5} page_size={10}>
  <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
  <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
</.pagination>
```

```elixir
def handle_event("pagination_api_page_3", _, socket) do
  {:noreply, Corex.Pagination.set_page(socket, "pagination-api-srv", 3)}
end
```

<!-- tabs-close -->

## Events

Pick an event name and pass it to `on_*` on `<.pagination>`.

### Server events

| Event | When | Payload |
| ----- | ---- | ------- |
| `on_page_change="pagination_page_changed"` | Active page changes | `%{"id" => id, "page" => page}` |
| `on_page_size_change="pagination_page_size_changed"` | Page size changes | `%{"id" => id, "page_size" => page_size}` |

<!-- tabs-open -->

### on_page_change

```heex
<.pagination id="pagination-6" class="pagination" count={95} page_size={10} on_page_change="pagination_page_changed">
  <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
  <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
</.pagination>
```

```elixir
def handle_event("pagination_page_changed", %{"id" => id, "page" => page}, socket) do
  {:noreply, assign(socket, :page, page)}
end
```

<!-- tabs-close -->

### Client events

| Event | When | `event.detail` |
| ----- | ---- | -------------- |
| `on_page_change_client="pagination-page-changed"` | Active page changes | `id`, `page`, `page_size` |
| `on_page_size_change_client="pagination-page-size-changed"` | Page size changes | `id`, `page_size` |

<!-- tabs-open -->

### on_page_change_client

```heex
<.pagination
  id="pagination-events-client"
  class="pagination"
  count={95}
  page_size={10}
  on_page_change_client="pagination-page-changed"
>
  <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
  <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
</.pagination>
```

```javascript
document.getElementById("pagination-events-client")?.addEventListener("pagination-page-changed", (e) => {
  console.log(e.detail);
});
```

<!-- tabs-close -->

## Patterns

<!-- tabs-open -->

### Controlled

Bind `page` (and optionally `page_size`) and handle `on_page_change` so assigns stay the source of truth.

```heex
<.pagination id="pagination"
  class="pagination"
  count={18}
  page={@page}
  page_size={4}
  on_page_change="pagination_controlled_changed"
>
  <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
  <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
</.pagination>
```

Slice list data on the server (Zag `api.slice` is client-only):

```elixir
offset = (page - 1) * page_size
Enum.slice(items, offset, page_size)
```

### Patch (URL)

Use `type={:link}`, bind `page`, `to`, and `redirect={:patch}` so page and page size sync from query params via `handle_params/3`.

```heex
<.pagination id="pagination-2"
  class="pagination"
  count={18}
  page={@page}
  page_size={4}
  type={:link}
  to="/posts"
  redirect={:patch}
>
  <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
  <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
  <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
</.pagination>
```

<!-- tabs-close -->

## Style

Target parts with `data-pagination-*`, or import `pagination.css` and stack modifiers on the host.

```css
[data-pagination-root] {}
[data-pagination-item] {}
[data-pagination-ellipsis] {}
[data-pagination-previous-trigger][data-disabled] {}
[data-pagination-next-trigger][data-disabled] {}
```

```css
@import "../corex/corex.css";
```

Stack modifiers on `<.pagination class="pagination ...">`. Combine axes, for example `pagination ui-accent ui-size-lg` or `pagination ui-info`.

Axes: **Semantic** (`ui-accent`, `ui-brand`, `ui-alert`, `ui-info`, `ui-success`), **Size** (`ui-size-sm` … `ui-size-xl`), **Radius** (`ui-rounded-*`). No variant axis. See the [modifier guide](modifiers.html).

Semantic modifiers set palette variables on item triggers. Unselected items stay neutral; the active page always fills (`--ctl-fill`, or ink when no semantic role is set).

<!-- tabs-open -->

### Semantic

Palette variables for pagination ink and the filled active page.

| Modifier | Classes |
| -------- | ------- |
| Default | `pagination` |
| Accent | `pagination ui-accent` |
| Brand | `pagination ui-brand` |
| Alert | `pagination ui-alert` |
| Success | `pagination ui-success` |
| Info | `pagination ui-info` |


### Size

| Modifier | Classes |
| -------- | ------- |
| Default | `pagination` |
| SM | `pagination ui-size-sm` |
| MD | `pagination ui-size-md` |
| LG | `pagination ui-size-lg` |
| XL | `pagination ui-size-xl` |

### Rounded

| Modifier | Classes |
| -------- | ------- |
| Default | `pagination` |
| None | `pagination ui-rounded-none` |
| SM | `pagination ui-rounded-sm` |
| MD | `pagination ui-rounded-md` |
| LG | `pagination ui-rounded-lg` |
| XL | `pagination ui-rounded-xl` |
| Full | `pagination ui-rounded-full` |

### Max width

| Modifier | Classes |
| -------- | ------- |
| Default | `pagination` |
| SM | `pagination max-w-sm` |
| MD | `pagination max-w-md` |
| LG | `pagination max-w-lg` |
| XL | `pagination max-w-xl` |

<!-- tabs-close -->
