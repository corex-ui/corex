defmodule Corex.FloatingPanel do
  @moduledoc ~S'''
  Draggable floating panel for Phoenix LiveView. Behavior follows [Zag.js Floating Panel](https://zagjs.com/components/react/floating-panel).

  ## Anatomy

  ```heex
  <.floating_panel id="floating-panel-1" class="floating-panel">
    <:trigger class="button ui-size-sm">
      <span data-closed>Open panel</span>
      <span data-open>Close panel</span>
    </:trigger>
    <:title>Panel</:title>
    <:minimize_trigger>
      <.heroicon name="hero-arrow-down-left" class="icon" />
    </:minimize_trigger>
    <:maximize_trigger>
      <.heroicon name="hero-arrows-pointing-out" class="icon" />
    </:maximize_trigger>
    <:default_trigger>
      <.heroicon name="hero-rectangle-stack" class="icon" />
    </:default_trigger>
    <:close_trigger>
      <.heroicon name="hero-x-mark" class="icon" />
    </:close_trigger>
    <:content>
      <p>
        Congue molestie ipsum gravida a. Sed ac eros luctus, cursus turpis
        non, pellentesque elit. Pellentesque sagittis fermentum.
      </p>
    </:content>
  </.floating_panel>
  ```

  Events, forms, API, and styling live in the [floating_panel guide](components/floating_panel.html).
  '''
  @doc type: :component
  use Phoenix.Component

  import Corex.Api.Doc

  alias Corex.FloatingPanel.Connect
  alias Corex.FloatingPanel.Translation
  alias Corex.Point
  alias Corex.Positioning
  alias Corex.Spec.Commands

  @resize_axes ~W(n e w s ne se sw nw)
  @stages ~W(minimized maximized default)

  attr(:id, :string, required: false, doc: "The id of the floating panel")
  attr(:draggable, :boolean, default: true, doc: "Whether the panel can be dragged")
  attr(:resizable, :boolean, default: true, doc: "Whether the panel can be resized")
  attr(:allow_overflow, :boolean, default: true, doc: "Whether content can overflow")
  attr(:close_on_escape, :boolean, default: true, doc: "Whether Escape closes the panel")
  attr(:disabled, :boolean, default: false, doc: "Whether the panel is disabled")
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"], doc: "Text direction")

  attr(:orientation, :string,
    default: "vertical",
    values: ["horizontal", "vertical"],
    doc: "Layout orientation for CSS and ignored attribute lists."
  )

  attr(:size, :map, default: nil, doc: "Zag defaultSize; sets data-default-size on the hook root")
  attr(:value_size, :map, default: nil, doc: "Zag size; sets data-size when present")

  attr(:position, :any,
    default: nil,
    doc:
      "Initial Zag `Point` (`defaultPosition` / `data-default-position`). `%Corex.Point{}` or `%{x:, y:}`"
  )

  attr(:positioning, Corex.Positioning,
    default: nil,
    doc:
      "Optional placement for `getAnchorPosition` on the client (`data-position-*`). Ignored for anchor math when `position` is set."
  )

  attr(:min_size, :map, default: nil, doc: "Minimum size constraints")
  attr(:max_size, :map, default: nil, doc: "Maximum size constraints")
  attr(:persist_rect, :boolean, default: false, doc: "Whether to persist position and size")
  attr(:grid_size, :integer, default: 1, doc: "Grid snapping size for drag and resize")
  attr(:on_open_change, :string, default: nil, doc: "Server event when open state changes")
  attr(:on_open_change_client, :string, default: nil, doc: "Client event when open state changes")
  attr(:on_position_change, :string, default: nil, doc: "Server event when position changes")
  attr(:on_size_change, :string, default: nil, doc: "Server event when size changes")

  attr(:on_stage_change, :string,
    default: nil,
    doc: "Server event when stage (minimized/maximized) changes"
  )

  attr(:on_position_change_client, :string,
    default: nil,
    doc: "Client event when position changes"
  )

  attr(:on_size_change_client, :string, default: nil, doc: "Client event when size changes")

  attr(:on_stage_change_client, :string,
    default: nil,
    doc: "Client event when stage (minimized/maximized) changes"
  )

  attr(:translation, Corex.FloatingPanel.Translation,
    default: nil,
    doc: "Override translatable strings"
  )

  attr(:rest, :global)

  slot :trigger, required: true do
    attr(:class, :string, required: false)
  end

  slot :title, required: true do
    attr(:class, :string, required: false)
  end

  slot :minimize_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :maximize_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :default_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :close_trigger, required: true do
    attr(:class, :string, required: false)
  end

  slot :content, required: true do
    attr(:class, :string, required: false)
  end

  def floating_panel(assigns) do
    translation = Translation.resolve(assigns.translation)

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (floating-panel)")
      |> assign_new(:dir, fn -> "ltr" end)
      |> assign(:translation, translation)
      |> assign(:resize_axes, @resize_axes)
      |> assign(:stages, @stages)
      |> assign(:default_position, Point.to_map(assigns.position))
      |> assign(:trigger_entry, List.first(assigns.trigger))

    ~H"""
    <div
      id={@id}
      phx-hook="FloatingPanel"
      {Corex.Hook.loading()}
      {@rest}
      {Positioning.to_dataset(@positioning)}
      {Connect.props(%{
        id: @id,
        draggable: @draggable,
        resizable: @resizable,
        allow_overflow: @allow_overflow,
        close_on_escape: @close_on_escape,
        disabled: @disabled,
        dir: @dir,
        orientation: @orientation,
        size: @value_size,
        default_size: @size,
        default_position: @default_position,
        min_size: @min_size,
        max_size: @max_size,
        persist_rect: @persist_rect,
        grid_size: @grid_size,
        on_open_change: @on_open_change,
        on_open_change_client: @on_open_change_client,
        on_position_change: @on_position_change,
        on_position_change_client: @on_position_change_client,
        on_size_change: @on_size_change,
        on_size_change_client: @on_size_change_client,
        on_stage_change: @on_stage_change,
        on_stage_change_client: @on_stage_change_client
      })}
    >
      <div {Connect.root(%{id: @id, dir: @dir, orientation: @orientation})}>
        <button
          type="button"
          class={Map.get(@trigger_entry || %{}, :class)}
          {Connect.trigger(%{id: @id, dir: @dir, orientation: @orientation})}
        >
          {render_slot(@trigger_entry)}
        </button>
        <div {Connect.positioner(%{id: @id, dir: @dir, orientation: @orientation})}>
          <div {Connect.content(%{id: @id, dir: @dir, orientation: @orientation})}>
            <div {Connect.drag_trigger(%{id: @id, dir: @dir, orientation: @orientation})}>
              <div {Connect.header(%{id: @id, dir: @dir, orientation: @orientation})}>
                <div {Connect.title(%{id: @id, dir: @dir, orientation: @orientation})} class={Map.get(Enum.at(@title, 0), :class)}>
                  {render_slot(@title)}
                </div>
                <div {Connect.control(%{id: @id, dir: @dir, orientation: @orientation})}>
                  <button :if={@minimize_trigger != []} type="button" {Connect.stage_trigger(%{id: @id, stage: "minimized", dir: @dir, orientation: @orientation})} aria-label={@translation.minimize}>
                    {render_slot(@minimize_trigger)}
                  </button>
                  <button :if={@maximize_trigger != []} type="button" {Connect.stage_trigger(%{id: @id, stage: "maximized", dir: @dir, orientation: @orientation})} aria-label={@translation.maximize}>
                    {render_slot(@maximize_trigger)}
                  </button>
                  <button :if={@default_trigger != []} type="button" {Connect.stage_trigger(%{id: @id, stage: "default", dir: @dir, orientation: @orientation})} aria-label={@translation.restore}>
                    {render_slot(@default_trigger)}
                  </button>
                  <button type="button" {Connect.close_trigger(%{id: @id, dir: @dir, orientation: @orientation})} aria-label={@translation.close}>
                    {render_slot(@close_trigger)}
                  </button>
                </div>
              </div>
            </div>
            <div {Connect.body(%{id: @id, dir: @dir, orientation: @orientation})}>
              {render_slot(@content)}
            </div>
            <div
              :for={axis <- @resize_axes}
              {Connect.resize_trigger(%{id: @id, axis: axis, dir: @dir, orientation: @orientation})}
            />
          </div>
        </div>
      </div>
    </div>
    """
  end

  api_doc("Set open state from a control (`phx-click`).")

  @spec set_open(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec set_open(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  def set_open(floating_panel_id, open)
      when is_binary(floating_panel_id) and is_boolean(open) do
    Commands.dispatch(floating_panel_id, "floating-panel", :set_open, %{open: open})
  end

  api_doc("Set open state from `handle_event`.")

  def set_open(socket, floating_panel_id, open)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(floating_panel_id) and
             is_boolean(open) do
    Commands.push(socket, "floating-panel", :set_open, %{
      floating_panel_id: floating_panel_id,
      open: open
    })
  end
end
