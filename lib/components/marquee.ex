defmodule Corex.Marquee do
  @moduledoc ~S'''
  Marquee / ticker for Phoenix LiveView. Behavior follows [Zag.js Marquee](https://zagjs.com/components/react/marquee).

  ## Anatomy

  ```heex
  <.marquee id="marquee-1"
    class="marquee"
    items={[
      %{name: "Apple", logo: "🍎"},
      %{name: "Banana", logo: "🍌"},
      %{name: "Cherry", logo: "🍒"}
    ]}
    duration={20}
    spacing="2rem"
    pause_on_interaction
  >
    <:item :let={item}>
      <span>{item.logo}</span>
      <span>{item.name}</span>
    </:item>
  </.marquee>
  ```

  Events, forms, API, and styling live in the [marquee guide](components/marquee.html).
  '''
  @doc type: :component
  use Phoenix.Component

  import Corex.Api.Doc
  alias Corex.Marquee.Connect
  alias Corex.Spec.Commands

  attr(:id, :string, required: false)

  attr(:aria_label, :string,
    default: nil,
    doc: "Accessible name for the marquee region. Defaults to \"Marquee: {id}\" when omitted."
  )

  attr(:items, :list, required: true, doc: "List of maps for each marquee item")
  attr(:duration, :integer, default: 20, doc: "Animation duration in seconds")
  attr(:side, :string, default: "end", values: ["start", "end", "top", "bottom"])
  attr(:speed, :integer, default: 100, doc: "Animation speed in pixels per second")
  attr(:spacing, :string, default: "1rem", doc: "Spacing between items")

  attr(:auto_fill, :boolean,
    default: true,
    doc: "When true, duplicates content tracks until the viewport is filled for a seamless loop"
  )

  attr(:pause_on_interaction, :boolean,
    default: false,
    doc: "Whether to pause the animation on interaction"
  )

  attr(:paused, :boolean, default: false, doc: "Whether the marquee starts paused")
  attr(:delay, :integer, default: 0, doc: "Delay before starting the animation in seconds")

  attr(:loop_count, :integer,
    default: 0,
    doc: "Number of times to loop the animation, setting to 0 creates an infinite loop"
  )

  attr(:reverse, :boolean, default: false, doc: "Whether to reverse the animation")

  attr(:respect_reduced_motion, :boolean,
    default: true,
    doc: "When false, animation runs even when user has prefers-reduced-motion"
  )

  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"])
  attr(:on_pause_change, :string, default: nil, doc: "Server event when pause status changes")

  attr(:on_pause_change_client, :string,
    default: nil,
    doc: "Client event when pause status changes"
  )

  attr(:on_loop_complete, :string, default: nil, doc: "Server event when one loop completes")

  attr(:on_loop_complete_client, :string,
    default: nil,
    doc: "Client event when one loop completes"
  )

  attr(:on_complete, :string,
    default: nil,
    doc: "Server event when all loops complete (finite loops only)"
  )

  attr(:on_complete_client, :string,
    default: nil,
    doc: "Client event when all loops complete (finite loops only)"
  )

  attr(:rest, :global)

  slot :item, required: true do
    attr(:class, :string, required: false)
  end

  def marquee(assigns) do
    items = List.wrap(assigns.items)
    items_count = length(items)
    orient = orientation(assigns.side)
    dir = assigns.dir || "ltr"

    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (marquee)")
      |> assign(:items, items)
      |> assign(:items_count, items_count)
      |> assign(:orientation, orient)
      |> assign(:dir, dir)

    connect_props = %{
      id: assigns.id,
      aria_label: assigns.aria_label,
      duration: assigns.duration,
      items_count: items_count,
      side: assigns.side,
      speed: assigns.speed,
      spacing: assigns.spacing,
      auto_fill: assigns.auto_fill,
      pause_on_interaction: assigns.pause_on_interaction,
      paused: assigns.paused,
      delay: assigns.delay,
      loop_count: assigns.loop_count,
      reverse: assigns.reverse,
      respect_reduced_motion: assigns.respect_reduced_motion,
      dir: dir,
      orientation: orient,
      on_pause_change: assigns.on_pause_change,
      on_pause_change_client: assigns.on_pause_change_client,
      on_loop_complete: assigns.on_loop_complete,
      on_loop_complete_client: assigns.on_loop_complete_client,
      on_complete: assigns.on_complete,
      on_complete_client: assigns.on_complete_client
    }

    assigns = assign(assigns, :connect_props, connect_props)

    ~H"""
    <div
      id={@id}
      phx-hook="Marquee"
      phx-mounted={Connect.ignore_hook(@id)}
      data-loading
      {@rest}
      {Connect.props(@connect_props)}
    >
      <div data-marquee-ssr-preview={@id} data-orientation={@orientation} aria-hidden="true">
        <div :for={item <- @items} {Connect.item(%{orientation: @orientation, dir: @dir})}>
          {render_slot(@item, item)}
        </div>
      </div>
      <template data-marquee-items-template={@id} style="display:none" aria-hidden="true">
        <div :for={item <- @items} {Connect.item(%{orientation: @orientation, dir: @dir})}>
          {render_slot(@item, item)}
        </div>
      </template>
    </div>
    """
  end

  defp orientation(side), do: if(side in ["top", "bottom"], do: "vertical", else: "horizontal")

  api_doc("Pause the marquee from a control (`phx-click`).")

  @spec pause(String.t()) :: Phoenix.LiveView.JS.t()
  @spec pause(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def pause(marquee_id) when is_binary(marquee_id) do
    Commands.dispatch(marquee_id, "marquee", :pause, %{})
  end

  api_doc("Pause from `handle_event`. Pushes `marquee_pause`.")

  def pause(socket, marquee_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(marquee_id) do
    Commands.push(socket, "marquee", :pause, %{id: marquee_id})
  end

  api_doc("Resume the marquee from a control (`phx-click`).")

  @spec resume(String.t()) :: Phoenix.LiveView.JS.t()
  @spec resume(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def resume(marquee_id) when is_binary(marquee_id) do
    Commands.dispatch(marquee_id, "marquee", :resume, %{})
  end

  api_doc("Resume from `handle_event`. Pushes `marquee_resume`.")

  def resume(socket, marquee_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(marquee_id) do
    Commands.push(socket, "marquee", :resume, %{id: marquee_id})
  end

  api_doc("Toggle paused state from a control (`phx-click`).")

  @spec toggle_pause(String.t()) :: Phoenix.LiveView.JS.t()
  @spec toggle_pause(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def toggle_pause(marquee_id) when is_binary(marquee_id) do
    Commands.dispatch(marquee_id, "marquee", :toggle_pause, %{})
  end

  api_doc("Toggle pause from `handle_event`. Pushes `marquee_toggle_pause`.")

  def toggle_pause(socket, marquee_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(marquee_id) do
    Commands.push(socket, "marquee", :toggle_pause, %{id: marquee_id})
  end
end
