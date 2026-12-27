defmodule Corex.Carousel do
  @moduledoc ~S'''
  Carousel for Phoenix LiveView. Behavior follows [Zag.js Carousel](https://zagjs.com/components/react/carousel).

  ## Anatomy

  ```heex
  <.carousel id="carousel-1"
    items={[
      Corex.Image.new("/images/beach.jpg", alt: "Beach"),
      Corex.Image.new("/images/fall.jpg", alt: "Fall"),
      Corex.Image.new("/images/sand.jpg", alt: "Sand"),
      Corex.Image.new("/images/star.jpg", alt: "Star"),
      Corex.Image.new("/images/winter.jpg", alt: "Winter")
    ]}
    class="carousel"
  >
    <:previous_trigger><.heroicon name="hero-arrow-left" /></:previous_trigger>
    <:next_trigger><.heroicon name="hero-arrow-right" /></:next_trigger>
  </.carousel>
  ```

  Events, forms, API, and styling live in the [carousel guide](components/carousel.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Api.Imports, to: Corex.Carousel.Api

  import Corex.Api.Doc

  alias Corex.Carousel.Connect
  alias Corex.Carousel.Utils

  attr(:id, :string, required: false)
  attr(:aria_label, :string, default: nil)

  attr(:items, :list,
    default: nil,
    doc:
      "List of `%Corex.Image{}` for image slides, or arbitrary data when `<:item>` is set. Omit in compound mode; use `item_count` when children do not pass through `items`."
  )

  attr(:item_count, :integer,
    default: nil,
    doc:
      "When set, overrides the slide count used for the hook and compound context (use in compound mode without `items`)."
  )

  attr(:page, :integer,
    default: nil,
    doc: "Active page (1-based, same as pagination; first page is 1)"
  )

  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:orientation, :string, default: "horizontal", values: ["horizontal", "vertical"])
  attr(:slides_per_page, :integer, default: 1)

  attr(:slides_per_move, :any,
    default: nil,
    doc: "Number of slides to move per step, or \"auto\""
  )

  attr(:loop, :boolean, default: false)
  attr(:autoplay, :boolean, default: false)
  attr(:autoplay_delay, :integer, default: 4000)
  attr(:allow_mouse_drag, :boolean, default: false)
  attr(:spacing, :string, default: "0px")
  attr(:padding, :string, default: nil)
  attr(:in_view_threshold, :float, default: 0.6)
  attr(:snap_type, :string, default: "mandatory", values: ["proximity", "mandatory"])
  attr(:auto_size, :boolean, default: false)
  attr(:on_page_change, :string, default: nil)
  attr(:on_page_change_client, :string, default: nil)

  attr(:compound, :boolean,
    default: false,
    doc:
      "Enable compound mode with :let={ctx} and carousel_root, carousel_viewport, carousel_item, carousel_control, carousel_previous_trigger, carousel_next_trigger, carousel_indicator_group, carousel_indicator."
  )

  attr(:rest, :global)

  slot(:inner_block,
    required: false,
    doc: "Compound mode. Use compound and :let={ctx}."
  )

  slot :previous_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :next_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :item,
    required: false,
    doc:
      "Custom markup for each slide. Use :let={item} to receive each entry from `items`. Required when `items` are not `%Corex.Image{}` structs." do
    attr(:class, :string, required: false)
  end

  def carousel(assigns) do
    assigns = Utils.merge_attr_defaults(assigns)

    {items, slide_count, total_pages, prev_disabled, next_disabled, slides_per_page} =
      Utils.compute_slide_metrics(assigns)

    has_item_slot = Utils.item_slot?(assigns)
    Utils.validate_items!(items, has_item_slot)

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (carousel)")
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign(:items, items)
      |> assign(:slide_count, slide_count)
      |> assign(:total_pages, total_pages)
      |> assign(:prev_disabled, prev_disabled)
      |> assign(:next_disabled, next_disabled)
      |> assign(:slides_per_page, slides_per_page)
      |> assign(:has_item_slot, has_item_slot)

    ctx = %{
      id: assigns.id,
      items: assigns.items,
      slide_count: assigns.slide_count,
      total_pages: assigns.total_pages,
      page: assigns.page,
      prev_disabled: assigns.prev_disabled,
      next_disabled: assigns.next_disabled,
      orientation: assigns.orientation,
      dir: assigns.dir,
      slides_per_page: assigns.slides_per_page,
      spacing: assigns.spacing,
      aria_label: assigns.aria_label
    }

    assigns = assign(assigns, :ctx, ctx)

    ~H"""
    <div
      id={@id}
      phx-hook="Carousel"
      {Corex.Hook.loading()}
      data-slide-count={@slide_count}
      {@rest}
      {Connect.props(%{
        id: @id,
        slide_count: @slide_count,
        page: @page,
        dir: @dir,
        orientation: @orientation,
        slides_per_page: @slides_per_page,
        slides_per_move: @slides_per_move,
        loop: @loop,
        autoplay: @autoplay,
        autoplay_delay: @autoplay_delay,
        allow_mouse_drag: @allow_mouse_drag,
        spacing: @spacing,
        padding: @padding,
        in_view_threshold: @in_view_threshold,
        snap_type: @snap_type,
        auto_size: @auto_size,
        on_page_change: @on_page_change,
        on_page_change_client: @on_page_change_client
      })}
    >
      {if @compound do
        render_slot(@inner_block, @ctx)
      end}
      <div :if={not @compound}
        {Connect.root(%{id: @id, dir: @dir, orientation: @orientation, slides_per_page: @slides_per_page, spacing: @spacing, aria_label: @aria_label})}
      >
        <div
          {Connect.viewport(%{id: @id, orientation: @orientation, dir: @dir})}
        >
          <div
            :for={{item, i} <- Enum.with_index(@items)}
            {Connect.item(%{id: @id, index: i, orientation: @orientation, slide_count: @slide_count})}
            data-index={i}
          >
            <%= if @has_item_slot do %>
              {render_slot(@item, item)}
            <% else %>
              <img src={item.src} alt={item.alt || ""} class={item.class} />
            <% end %>
          </div>
        </div>
        <div
          {Connect.control(%{id: @id, orientation: @orientation})}
        >
          <button
            type="button"
            {Connect.previous_trigger(%{id: @id, disabled: @prev_disabled})}
          >
            {render_slot(@previous_trigger)}
          </button>
          <div
            {Connect.indicator_group(%{id: @id, orientation: @orientation, dir: @dir})}
          >
            <button
              :for={i <- 0..(max(0, @total_pages - 1))}
              type="button"
              {Connect.indicator(%{id: @id, index: i, orientation: @orientation, dir: @dir, page: @page})}
              data-index={i}
              aria-label={"Go to page #{i + 1}"}
            ></button>
          </div>
          <button
            type="button"
            {Connect.next_trigger(%{id: @id, disabled: @next_disabled})}
          >
            {render_slot(@next_trigger)}
          </button>
        </div>
      </div>
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def carousel_root(assigns) do
    root = %{
      id: assigns.ctx.id,
      dir: assigns.ctx.dir,
      orientation: assigns.ctx.orientation,
      slides_per_page: assigns.ctx.slides_per_page,
      spacing: assigns.ctx.spacing || "0px",
      aria_label: assigns.ctx.aria_label
    }

    assigns = assign(assigns, :root, root)

    ~H"""
    <div {Connect.root(@root)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def carousel_viewport(assigns) do
    ig = %{
      id: assigns.ctx.id,
      orientation: assigns.ctx.orientation,
      dir: assigns.ctx.dir
    }

    assigns = assign(assigns, :ig, ig)

    ~H"""
    <div {Connect.viewport(@ig)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:index, :integer, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def carousel_item(assigns) do
    item = %{
      id: assigns.ctx.id,
      index: assigns.index,
      orientation: assigns.ctx.orientation,
      slide_count: assigns.ctx.slide_count
    }

    assigns = assign(assigns, :item, item)

    ~H"""
    <div
      {Connect.item(@item)}
      data-index={@index}
      {@rest}
    >
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def carousel_control(assigns) do
    ctl = %{id: assigns.ctx.id, orientation: assigns.ctx.orientation}
    assigns = assign(assigns, :ctl, ctl)

    ~H"""
    <div {Connect.control(@ctl)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def carousel_previous_trigger(assigns) do
    pt = %{id: assigns.ctx.id, disabled: assigns.ctx.prev_disabled}
    assigns = assign(assigns, :pt, pt)

    ~H"""
    <button type="button" {Connect.previous_trigger(@pt)} {@rest}>
      {render_slot(@inner_block)}
    </button>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def carousel_next_trigger(assigns) do
    nt = %{id: assigns.ctx.id, disabled: assigns.ctx.next_disabled}
    assigns = assign(assigns, :nt, nt)

    ~H"""
    <button type="button" {Connect.next_trigger(@nt)} {@rest}>
      {render_slot(@inner_block)}
    </button>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: true)

  def carousel_indicator_group(assigns) do
    g = %{
      id: assigns.ctx.id,
      orientation: assigns.ctx.orientation,
      dir: assigns.ctx.dir
    }

    assigns = assign(assigns, :g, g)

    ~H"""
    <div {Connect.indicator_group(@g)} {@rest}>
      {render_slot(@inner_block)}
    </div>
    """
  end

  @doc type: :compound
  attr(:ctx, :map, required: true)
  attr(:index, :integer, required: true)
  attr(:rest, :global)
  slot(:inner_block, required: false)

  def carousel_indicator(assigns) do
    ind = %{
      id: assigns.ctx.id,
      index: assigns.index,
      orientation: assigns.ctx.orientation,
      dir: assigns.ctx.dir,
      page: assigns.ctx.page
    }

    assigns = assign(assigns, :ind, ind)

    ~H"""
    <button
      type="button"
      {Connect.indicator(@ind)}
      data-index={@index}
      aria-label={"Go to page #{@index + 1}"}
      {@rest}
    >
      {render_slot(@inner_block)}
    </button>
    """
  end

  api_doc(
    "Start or resume autoplay from the client. Dispatches `corex:carousel:play` on the carousel root."
  )

  @spec play(String.t()) :: Phoenix.LiveView.JS.t()
  @spec play(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  defdelegate play(carousel_id), to: Api

  api_doc(
    "Pause autoplay from the client. Dispatches `corex:carousel:pause` on the carousel root."
  )

  @spec pause(String.t()) :: Phoenix.LiveView.JS.t()
  @spec pause(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  defdelegate pause(carousel_id), to: Api

  api_doc("Start or resume autoplay from `handle_event`. Pushes `carousel_play`.")

  defdelegate play(socket, carousel_id), to: Api

  api_doc("Pause autoplay from `handle_event`. Pushes `carousel_pause`.")

  defdelegate pause(socket, carousel_id), to: Api

  api_doc("Same as [`scroll_next/2`](#scroll_next/2) with `instant: false`.")
  @spec scroll_next(String.t()) :: Phoenix.LiveView.JS.t()
  @spec scroll_next(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec scroll_next(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  defdelegate scroll_next(carousel_id), to: Api

  api_doc("Scroll to the next page from the client. Dispatches `corex:carousel:scroll-next`.")

  def scroll_next(carousel_id, instant) when is_binary(carousel_id) and is_boolean(instant),
    do: Api.scroll_next(carousel_id, instant)

  def scroll_next(socket, carousel_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(carousel_id),
      do: Api.scroll_next(socket, carousel_id)

  api_doc("Scroll to the next page from the server.")

  defdelegate scroll_next(socket, carousel_id, instant), to: Api

  api_doc("Same as [`scroll_prev/2`](#scroll_prev/2) with `instant: false`.")
  @spec scroll_prev(String.t()) :: Phoenix.LiveView.JS.t()
  @spec scroll_prev(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec scroll_prev(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  defdelegate scroll_prev(carousel_id), to: Api

  api_doc("Scroll to the previous page from the client. Dispatches `corex:carousel:scroll-prev`.")

  def scroll_prev(carousel_id, instant) when is_binary(carousel_id) and is_boolean(instant),
    do: Api.scroll_prev(carousel_id, instant)

  def scroll_prev(socket, carousel_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(carousel_id),
      do: Api.scroll_prev(socket, carousel_id)

  api_doc("Scroll to the previous page from the server.")

  defdelegate scroll_prev(socket, carousel_id, instant), to: Api
end
