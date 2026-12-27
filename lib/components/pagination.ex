defmodule Corex.Pagination do
  @moduledoc ~S'''
  Pagination for Phoenix LiveView. Behavior follows [Zag.js Pagination](https://zagjs.com/components/react/pagination).
  Pagination and [Carousel](`Corex.Carousel`) both use **1-based** `page` (first page is `1`). Page numbers and ellipses are rendered on the server so the control is complete before the hook runs.

  ## Anatomy

  ```heex
  <.pagination id="pagination-1" class="pagination" count={95} page_size={10}>
    <:previous_trigger><.heroicon name="hero-chevron-left" /></:previous_trigger>
    <:next_trigger><.heroicon name="hero-chevron-right" /></:next_trigger>
    <:ellipsis><.heroicon name="hero-ellipsis-horizontal" /></:ellipsis>
  </.pagination>
  ```

  Events, forms, API, and styling live in the [pagination guide](components/pagination.html).
  '''
  @doc type: :component
  use Phoenix.Component

  import Corex.Api.Doc
  alias Corex.Pagination.Connect
  alias Corex.Pagination.Translation
  alias Corex.Pagination.Utils
  alias Corex.Spec.Commands

  attr(:id, :string, required: false)
  attr(:count, :integer, required: true, doc: "Total number of data items")
  attr(:page, :integer, default: nil, doc: "Active page (1-based)")
  attr(:page_size, :integer, default: nil, doc: "Items per page")
  attr(:sibling_count, :integer, default: 1, doc: "Pages beside the active page")
  attr(:boundary_count, :integer, default: 1, doc: "Pages at the start and end")

  attr(:type, :atom,
    default: :button,
    values: [:button, :link],
    doc: "Trigger element type passed to Zag (`:button` or `:link`)"
  )

  attr(:to, :string,
    default: nil,
    doc: "Base path for link mode; hook builds query URLs from `page_param` and `page_size_param`"
  )

  attr(:page_param, :string, default: "page", doc: "Query param name for page in link mode")

  attr(:page_size_param, :string,
    default: "page_size",
    doc: "Query param name for page size in link mode"
  )

  attr(:redirect, :atom,
    default: :href,
    values: [:href, :patch, :navigate],
    doc: "Navigation kind when `type` is `:link` and LiveView is connected"
  )

  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:on_page_change, :string, default: nil)
  attr(:on_page_change_client, :string, default: nil)
  attr(:on_page_size_change, :string, default: nil)
  attr(:on_page_size_change_client, :string, default: nil)

  attr(:translation, Translation, default: nil, doc: "Override translatable strings")
  attr(:rest, :global)

  slot :previous_trigger, required: true do
    attr(:class, :string)
  end

  slot :next_trigger, required: true do
    attr(:class, :string)
  end

  slot :ellipsis, required: true do
    attr(:class, :string)
  end

  def pagination(assigns) do
    assigns = Corex.FormField.require_id!(assigns, "Corex component (pagination)")
    validate_slots!(assigns)
    assigns = prepare_pagination_assigns(assigns)

    ~H"""
    <div
      :if={@total_pages > 1}
      id={@id}
      phx-hook="Pagination"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        count: @count,
        page: if(@page_present, do: @page),
        page_size: if(@page_size_present, do: @page_size),
        sibling_count: @sibling_count,
        boundary_count: @boundary_count,
        type: @type_str,
        to: @to,
        page_param: @page_param,
        page_size_param: @page_size_param,
        redirect: @redirect_str,
        dir: @dir,
        on_page_change: @on_page_change,
        on_page_change_client: @on_page_change_client,
        on_page_size_change: @on_page_size_change,
        on_page_size_change_client: @on_page_size_change_client,
        translation: @translation
      })}
    >
      <nav
        {Connect.root(%{id: @id, dir: @dir, aria_label: @translation.root_label})}
      >
        <ul>
          <li>
            <button
              :if={!@link?}
              type="button"
              {Connect.previous_trigger(%{
                id: @id,
                dir: @dir,
                disabled: @prev_disabled,
                aria_label: @translation.previous_trigger_label,
                tag: "button"
              })}
            >
              {render_slot(@previous_trigger)}
            </button>
            <a
              :if={@link?}
              {Connect.previous_trigger(%{
                id: @id,
                dir: @dir,
                disabled: @prev_disabled,
                aria_label: @translation.previous_trigger_label,
                href: @prev_href,
                redirect: @redirect_str,
                tag: "link"
              })}
            >
              {render_slot(@previous_trigger)}
            </a>
          </li>
          <li
            :for={{entry, index} <- Enum.with_index(@page_entries)}
            data-pagination-part="page"
          >
            <button
              :if={entry.type == :page and !@link?}
              type="button"
              {Connect.ssr_page_item(ssr_page_item_for(@ssr, entry.value, index))}
            >
              {entry.value}
            </button>
            <a
              :if={entry.type == :page and @link?}
              {Connect.ssr_page_item(ssr_page_item_for(@ssr, entry.value, index))}
            >
              {entry.value}
            </a>
            <span
              :if={entry.type == :ellipsis}
              {Connect.ssr_ellipsis(%{id: @id, dir: @dir, index: index})}
            >
              {render_slot(@ellipsis)}
            </span>
          </li>
          <li data-pagination-part="next">
            <button
              :if={!@link?}
              type="button"
              {Connect.next_trigger(%{
                id: @id,
                dir: @dir,
                disabled: @next_disabled,
                aria_label: @translation.next_trigger_label,
                tag: "button"
              })}
            >
              {render_slot(@next_trigger)}
            </button>
            <a
              :if={@link?}
              {Connect.next_trigger(%{
                id: @id,
                dir: @dir,
                disabled: @next_disabled,
                aria_label: @translation.next_trigger_label,
                href: @next_href,
                redirect: @redirect_str,
                tag: "link"
              })}
            >
              {render_slot(@next_trigger)}
            </a>
          </li>
        </ul>
      </nav>
      <div data-pagination-ellipsis-template hidden aria-hidden="true">
        {render_slot(@ellipsis)}
      </div>
    </div>
    """
  end

  defp prepare_pagination_assigns(assigns) do
    page_present = not is_nil(assigns.page)
    page_size_present = not is_nil(assigns.page_size)
    page_size = assigns.page_size |> positive_int(10) |> max(1)
    count = assigns.count |> non_negative_int(0)
    total_pages = total_pages_for(count, page_size)
    {type_str, redirect_str} = type_and_redirect(assigns)
    page = assigns.page || 1

    {prev_disabled, next_disabled, prev_href, next_href, link?} =
      link_navigation(assigns, type_str, page, total_pages, page_size)

    page_entries =
      Utils.pages(page, total_pages, assigns.sibling_count, assigns.boundary_count)

    translation = Translation.resolve(assigns.translation)

    assigns
    |> assign(:page_present, page_present)
    |> assign(:page_size_present, page_size_present)
    |> assign(:page, page)
    |> assign_new(:dir, fn -> "ltr" end)
    |> assign_new(:translation, fn -> Translation.resolve(nil) end)
    |> assign(:translation, translation)
    |> assign(:page_size, page_size)
    |> assign(:count, count)
    |> assign(:total_pages, total_pages)
    |> assign(:type_str, type_str)
    |> assign(:redirect_str, redirect_str)
    |> assign(:page_entries, page_entries)
    |> assign(:prev_disabled, prev_disabled)
    |> assign(:next_disabled, next_disabled)
    |> assign(:prev_href, prev_href)
    |> assign(:next_href, next_href)
    |> assign(:link?, link?)
    |> then(fn prepared ->
      assign(prepared, :ssr, %{
        id: prepared.id,
        dir: prepared.dir,
        current_page: page,
        total_pages: total_pages,
        translation: translation,
        type_str: type_str,
        redirect_str: redirect_str,
        to: prepared.to,
        page_param: prepared.page_param,
        page_size_param: prepared.page_size_param,
        page_size: page_size
      })
    end)
  end

  defp total_pages_for(0, _page_size), do: 0
  defp total_pages_for(count, page_size), do: div(count + page_size - 1, page_size)

  defp positive_int(nil, default), do: default
  defp positive_int(n, _default) when is_integer(n) and n > 0, do: n
  defp positive_int(_, default), do: default

  defp non_negative_int(nil, default), do: default
  defp non_negative_int(n, _default) when is_integer(n) and n >= 0, do: n
  defp non_negative_int(_, default), do: default

  defp type_and_redirect(%{type: :link, redirect: redirect}) do
    {"link", Atom.to_string(redirect)}
  end

  defp type_and_redirect(_assigns), do: {"button", nil}

  defp link_navigation(assigns, type_str, page, total_pages, page_size) do
    prev_disabled = page <= 1
    next_disabled = page >= total_pages
    link? = type_str == "link"
    base_to = assigns.to

    prev_href =
      if page > 1, do: page_link_href(link?, base_to, assigns, page - 1, page_size)

    next_href =
      if page < total_pages,
        do: page_link_href(link?, base_to, assigns, page + 1, page_size)

    {prev_disabled, next_disabled, prev_href, next_href, link?}
  end

  defp page_link_href(false, _base_to, _assigns, _page, _page_size), do: nil
  defp page_link_href(true, nil, _assigns, _page, _page_size), do: nil

  defp page_link_href(true, base_to, assigns, page, page_size) do
    Utils.page_href(base_to, assigns.page_param, assigns.page_size_param, page, page_size)
  end

  defp ssr_page_item_for(ssr, page_value, index) do
    ssr_page_item_attrs(Map.merge(ssr, %{page_value: page_value, index: index}))
  end

  defp ssr_page_item_attrs(ctx) do
    link? = ctx.type_str == "link"

    href =
      if link? && ctx.to,
        do:
          Utils.page_href(
            ctx.to,
            ctx.page_param,
            ctx.page_size_param,
            ctx.page_value,
            ctx.page_size
          )

    %{
      id: ctx.id,
      dir: ctx.dir,
      page: ctx.page_value,
      index: ctx.index,
      selected: ctx.page_value == ctx.current_page,
      aria_label:
        Utils.format_item_label(ctx.translation.item_label, ctx.page_value, ctx.total_pages),
      href: href,
      redirect: ctx.redirect_str,
      tag: ctx.type_str
    }
  end

  defp validate_slots!(assigns) do
    if assigns.previous_trigger == [] or assigns.next_trigger == [] or assigns.ellipsis == [] do
      raise ArgumentError,
            "Corex.Pagination requires non-empty :previous_trigger, :next_trigger, and :ellipsis slots"
    end
  end

  api_doc(
    "Set the current **1-based** page from `phx-click`. Dispatches `corex:pagination:set-page` with `detail.page`."
  )

  @spec set_page(String.t(), integer()) :: Phoenix.LiveView.JS.t()
  @spec set_page(Phoenix.LiveView.Socket.t(), String.t(), integer()) ::
          Phoenix.LiveView.Socket.t()
  def set_page(pagination_id, page) when is_binary(pagination_id) and is_integer(page) do
    Commands.dispatch(pagination_id, "pagination", :set_page, %{page: page})
  end

  api_doc("Set the current page from `handle_event` (`pagination_set_page`).")

  def set_page(socket, pagination_id, page)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(pagination_id) and
             is_integer(page) do
    Commands.push(socket, "pagination", :set_page, %{id: pagination_id, page: page})
  end

  api_doc(
    "Change page size from `phx-click`. Dispatches `corex:pagination:set-page-size` with `detail.page_size`."
  )

  @spec set_page_size(String.t(), integer()) :: Phoenix.LiveView.JS.t()
  @spec set_page_size(Phoenix.LiveView.Socket.t(), String.t(), integer()) ::
          Phoenix.LiveView.Socket.t()
  def set_page_size(pagination_id, page_size)
      when is_binary(pagination_id) and is_integer(page_size) do
    Commands.dispatch(pagination_id, "pagination", :set_page_size, %{
      page_size: page_size
    })
  end

  api_doc("Change page size from `handle_event` (`pagination_set_page_size`).")

  def set_page_size(socket, pagination_id, page_size)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(pagination_id) and
             is_integer(page_size) do
    Commands.push(socket, "pagination", :set_page_size, %{
      id: pagination_id,
      page_size: page_size
    })
  end

  api_doc("Go to the next page from `phx-click`. Dispatches `corex:pagination:go-to-next-page`.")

  @spec go_to_next_page(String.t()) :: Phoenix.LiveView.JS.t()
  @spec go_to_next_page(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def go_to_next_page(pagination_id) when is_binary(pagination_id) do
    Commands.dispatch(pagination_id, "pagination", :go_to_next_page, %{})
  end

  api_doc("Go to the next page from `handle_event` (`pagination_go_to_next_page`).")

  def go_to_next_page(socket, pagination_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(pagination_id) do
    Commands.push(socket, "pagination", :go_to_next_page, %{id: pagination_id})
  end

  api_doc(
    "Go to the previous page from `phx-click`. Dispatches `corex:pagination:go-to-prev-page`."
  )

  @spec go_to_prev_page(String.t()) :: Phoenix.LiveView.JS.t()
  @spec go_to_prev_page(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def go_to_prev_page(pagination_id) when is_binary(pagination_id) do
    Commands.dispatch(pagination_id, "pagination", :go_to_prev_page, %{})
  end

  api_doc("Go to the previous page from `handle_event` (`pagination_go_to_prev_page`).")

  def go_to_prev_page(socket, pagination_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(pagination_id) do
    Commands.push(socket, "pagination", :go_to_prev_page, %{id: pagination_id})
  end

  api_doc("Go to page `1` from `phx-click`. Dispatches `corex:pagination:go-to-first-page`.")

  @spec go_to_first_page(String.t()) :: Phoenix.LiveView.JS.t()
  @spec go_to_first_page(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def go_to_first_page(pagination_id) when is_binary(pagination_id) do
    Commands.dispatch(pagination_id, "pagination", :go_to_first_page, %{})
  end

  api_doc("Go to first page from `handle_event` (`pagination_go_to_first_page`).")

  def go_to_first_page(socket, pagination_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(pagination_id) do
    Commands.push(socket, "pagination", :go_to_first_page, %{id: pagination_id})
  end

  api_doc("Go to the last page from `phx-click`. Dispatches `corex:pagination:go-to-last-page`.")

  @spec go_to_last_page(String.t()) :: Phoenix.LiveView.JS.t()
  @spec go_to_last_page(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def go_to_last_page(pagination_id) when is_binary(pagination_id) do
    Commands.dispatch(pagination_id, "pagination", :go_to_last_page, %{})
  end

  api_doc("Go to last page from `handle_event` (`pagination_go_to_last_page`).")

  def go_to_last_page(socket, pagination_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(pagination_id) do
    Commands.push(socket, "pagination", :go_to_last_page, %{id: pagination_id})
  end
end
