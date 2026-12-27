defmodule Corex.Timer do
  @moduledoc ~S'''
  Timer for Phoenix LiveView. Behavior follows [Zag.js Timer](https://zagjs.com/components/react/timer).
  Countdown leading-zero collapse is on by default when `countdown` is true. Override with `collapse_leading_zeros={false}` or fixed `segments`.

  ## Anatomy

  ```heex
  <.timer id="timer-1" start_ms={60_000} class="timer" />
  ```

  Events, forms, API, and styling live in the [timer guide](components/timer.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, :api

  import Corex.Api.Doc

  alias Corex.Timer.Connect

  alias Corex.Spec.Commands
  alias Corex.Timer.Translation, as: TimerTranslation

  @parts [:days, :hours, :minutes, :seconds]

  attr(:id, :string,
    required: false,
    doc: "DOM id for the timer root; required for imperative timer API helpers."
  )

  attr(:countdown, :boolean,
    default: false,
    doc: "Count toward zero using target_ms when set."
  )

  attr(:start_ms, :integer,
    default: 0,
    doc: "Initial elapsed or remaining milliseconds depending on mode."
  )

  attr(:target_ms, :integer,
    default: nil,
    doc: "Countdown stops at this millisecond value (often 0)."
  )

  attr(:auto_start, :boolean,
    default: true,
    doc: "Start the timer automatically on mount."
  )

  attr(:interval, :integer,
    default: 1000,
    doc: "Tick interval in milliseconds."
  )

  attr(:on_tick, :string,
    default: nil,
    doc: "LiveView event for each tick; see module Events section."
  )

  attr(:on_tick_client, :string,
    default: nil,
    doc: "Browser CustomEvent name for each tick."
  )

  attr(:on_complete, :string,
    default: nil,
    doc: "LiveView event when countdown or count-up reaches target."
  )

  attr(:on_complete_client, :string,
    default: nil,
    doc: "Browser CustomEvent name when the run completes."
  )

  attr(:collapse_leading_zeros, :boolean,
    default: nil,
    doc:
      "When nil and countdown without fixed segments, leading zero units are hidden (minimum minutes and seconds visible)."
  )

  attr(:segments, :list,
    default: nil,
    doc:
      "Fixed subset of [:days, :hours, :minutes, :seconds] in natural order; disables collapse when set."
  )

  attr(:translation, TimerTranslation,
    default: nil,
    doc: "Zag timer translations; supports area_label for the timer region aria-label."
  )

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc: "Text direction for styling; nil follows the document."
  )

  attr(:orientation, :string,
    default: "horizontal",
    values: ["horizontal", "vertical"],
    doc: "Layout orientation for CSS."
  )

  attr(:rest, :global)

  slot(:separator, required: false)

  slot(:day_label, required: false)
  slot(:hour_label, required: false)
  slot(:minute_label, required: false)
  slot(:second_label, required: false)

  slot :start_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :pause_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :resume_trigger, required: false do
    attr(:class, :string, required: false)
  end

  slot :reset_trigger, required: false do
    attr(:class, :string, required: false)
  end

  @action_triggers [
    {:start_trigger_struct, "start", :while_running},
    {:pause_trigger_struct, "pause", :while_stopped},
    {:resume_trigger_struct, "resume", :always},
    {:reset_trigger_struct, "reset", :while_stopped}
  ]

  defp prepare_timer(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (timer)")
      |> assign(:translation, TimerTranslation.resolve(assigns.translation))

    segments = normalize_segments(assigns.segments)
    time_values = time_values(assigns.start_ms)

    assigns
    |> assign(:time_values, time_values)
    |> assign(:running, assigns.auto_start)
    |> assign(:paused, false)
    |> assign(:segments, segments)
    |> assign(:has_timer_controls?, has_timer_controls?(assigns))
    |> assign(
      :visibility_hidden,
      visibility_hidden(assigns.countdown, assigns.collapse_leading_zeros, segments, time_values)
    )
    |> assign(:props_struct, props_struct(assigns, segments))
    |> assign_part_structs()
    |> assign_action_triggers()
  end

  defp has_timer_controls?(assigns) do
    [assigns.start_trigger, assigns.pause_trigger, assigns.resume_trigger, assigns.reset_trigger]
    |> Enum.any?(&(&1 != []))
  end

  defp assign_part_structs(%{id: id, dir: dir, orientation: orientation} = assigns) do
    assigns
    |> assign(:root_struct, %{id: id, dir: dir, orientation: orientation})
    |> assign(:area_struct, %{id: id, dir: dir, orientation: orientation})
    |> assign(:control_struct, %{id: id, dir: dir, orientation: orientation})
  end

  defp assign_action_triggers(assigns) do
    Enum.reduce(@action_triggers, assigns, fn {key, action, visibility}, acc ->
      assign(acc, key, %{
        id: assigns.id,
        action: action,
        hidden: trigger_hidden?(visibility, assigns.running),
        dir: assigns.dir,
        orientation: assigns.orientation
      })
    end)
  end

  defp trigger_hidden?(:while_running, running), do: running
  defp trigger_hidden?(:while_stopped, running), do: not running
  defp trigger_hidden?(:always, _running), do: true

  def timer(assigns) do
    assigns = prepare_timer(assigns)

    ~H"""
    <div
      id={@id}
      phx-hook="Timer"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(@props_struct)}
    >
      <div {Connect.root(@root_struct)}>
        <div {Connect.area(@area_struct)}>
          <%= for {part, i} <- Enum.with_index([:days, :hours, :minutes, :seconds]) do %>
            <% hv = Enum.at(@visibility_hidden, i) %>
            <% ls = label_slot(assigns, part) %>
            <% segment_struct = %{id: @id, type: to_string(part), hidden: hv} %>
            <% item_struct = %{id: @id, type: to_string(part), value: Map.fetch!(@time_values, part), dir: @dir, orientation: @orientation, hidden: hv} %>
            <% item_label_struct = %{id: @id, type: to_string(part), dir: @dir, orientation: @orientation} %>
            <div
              {Connect.segment(segment_struct)}
            >
              <div
                {Connect.item(item_struct)}
              >
              </div>
              <%= if ls != [] do %>
                <span
                  {Connect.item_label(item_label_struct)}
                >
                  {render_slot(ls)}
                </span>
              <% end %>
            </div>
            <%= if i < 3 and @separator != [] do %>
              <% separator_struct = %{id: "timer:#{@id}:sep:#{i}", dir: @dir, orientation: @orientation, hidden: hv} %>
              <div
                {Connect.separator(separator_struct)}
              >
                {render_slot(@separator)}
              </div>
            <% end %>
          <% end %>
        </div>
        <div
          :if={@has_timer_controls?}
          {Connect.control(@control_struct)}
        >
          <button
            :if={@start_trigger != []}
            type="button"
            {Connect.action_trigger(@start_trigger_struct)}
          >
            {render_slot(@start_trigger)}
          </button>
          <button
            :if={@pause_trigger != []}
            type="button"
            {Connect.action_trigger(@pause_trigger_struct)}
          >
            {render_slot(@pause_trigger)}
          </button>
          <button
            :if={@resume_trigger != []}
            type="button"
            {Connect.action_trigger(@resume_trigger_struct)}
          >
            {render_slot(@resume_trigger)}
          </button>
          <button
            :if={@reset_trigger != []}
            type="button"
            {Connect.action_trigger(@reset_trigger_struct)}
          >
            {render_slot(@reset_trigger)}
          </button>
        </div>
      </div>
    </div>
    """
  end

  defp label_slot(assigns, :days), do: assigns.day_label
  defp label_slot(assigns, :hours), do: assigns.hour_label
  defp label_slot(assigns, :minutes), do: assigns.minute_label
  defp label_slot(assigns, :seconds), do: assigns.second_label

  defp props_struct(assigns, segments) do
    %{
      id: assigns.id,
      countdown: assigns.countdown,
      start_ms: assigns.start_ms,
      target_ms: assigns.target_ms,
      auto_start: assigns.auto_start,
      interval: assigns.interval,
      on_tick: assigns.on_tick,
      on_tick_client: assigns.on_tick_client,
      on_complete: assigns.on_complete,
      on_complete_client: assigns.on_complete_client,
      dir: assigns.dir,
      orientation: assigns.orientation,
      collapse_leading_zeros: assigns.collapse_leading_zeros,
      segments: segments,
      translation: assigns.translation
    }
  end

  defp normalize_segments(nil), do: nil

  defp normalize_segments([]) do
    raise ArgumentError, "Corex.Timer: segments must not be empty when provided"
  end

  defp normalize_segments(list) when is_list(list) do
    Enum.each(list, &assert_segment!/1)
    indexes = Enum.map(list, fn segment -> Enum.find_index(@parts, &(&1 == segment)) end)
    assert_segment_order!(indexes, Enum.sort(indexes))
    list
  end

  defp assert_segment!(segment) when segment in @parts, do: :ok

  defp assert_segment!(segment) do
    raise ArgumentError,
          "Corex.Timer: segments must be a subset of #{inspect(@parts)}, got: #{inspect(segment)}"
  end

  defp assert_segment_order!(indexes, indexes), do: :ok

  defp assert_segment_order!(_indexes, _sorted) do
    raise ArgumentError, "Corex.Timer: segments must follow order #{inspect(@parts)}"
  end

  defp visibility_hidden(_countdown, _collapse_opt, segments, _time_values)
       when is_list(segments) do
    Enum.map(@parts, fn atom -> atom not in segments end)
  end

  defp visibility_hidden(countdown, collapse_opt, nil, time_values) do
    vals = Enum.map(@parts, &Map.fetch!(time_values, &1))

    cond do
      collapse_opt == false ->
        [false, false, false, false]

      collapse_opt == true ->
        start_i = collapse_start_index(vals)
        Enum.map(0..3, fn i -> i < start_i end)

      countdown ->
        start_i = collapse_start_index(vals)
        Enum.map(0..3, fn i -> i < start_i end)

      true ->
        [false, false, false, false]
    end
  end

  defp collapse_start_index(vals) do
    collapse_start_index(vals, 0)
  end

  defp collapse_start_index(_vals, idx) when idx > 2 do
    idx
  end

  defp collapse_start_index(vals, idx) do
    rest_after = length(vals) - idx

    if idx < 3 && Enum.at(vals, idx) == 0 && rest_after > 2 do
      collapse_start_index(vals, idx + 1)
    else
      idx
    end
  end

  api_doc(
    "Start the timer from `phx-click`. Dispatches `corex:timer:start` on the timer root (`id` matches the DOM host)."
  )

  @spec start(String.t()) :: Phoenix.LiveView.JS.t()
  @spec start(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def start(timer_id) when is_binary(timer_id) do
    Commands.dispatch(timer_id, "timer", :start, %{})
  end

  api_doc(
    "Start the timer from `handle_event` via [`push_event/3`](https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html#push_event/3) (`timer_start`)."
  )

  def start(socket, timer_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(timer_id) do
    Commands.push(socket, "timer", :start, %{id: timer_id})
  end

  api_doc("Pause the timer from `phx-click`. Dispatches `corex:timer:pause`.")

  @spec pause(String.t()) :: Phoenix.LiveView.JS.t()
  @spec pause(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def pause(timer_id) when is_binary(timer_id) do
    Commands.dispatch(timer_id, "timer", :pause, %{})
  end

  api_doc("Pause the timer from `handle_event` (`timer_pause`).")

  def pause(socket, timer_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(timer_id) do
    Commands.push(socket, "timer", :pause, %{id: timer_id})
  end

  api_doc("Resume the timer from `phx-click`. Dispatches `corex:timer:resume`.")

  @spec resume(String.t()) :: Phoenix.LiveView.JS.t()
  @spec resume(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def resume(timer_id) when is_binary(timer_id) do
    Commands.dispatch(timer_id, "timer", :resume, %{})
  end

  api_doc("Resume the timer from `handle_event` (`timer_resume`).")

  def resume(socket, timer_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(timer_id) do
    Commands.push(socket, "timer", :resume, %{id: timer_id})
  end

  api_doc("Reset the timer from `phx-click`. Dispatches `corex:timer:reset`.")

  @spec reset(String.t()) :: Phoenix.LiveView.JS.t()
  @spec reset(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def reset(timer_id) when is_binary(timer_id) do
    Commands.dispatch(timer_id, "timer", :reset, %{})
  end

  api_doc("Reset the timer from `handle_event` (`timer_reset`).")

  def reset(socket, timer_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(timer_id) do
    Commands.push(socket, "timer", :reset, %{id: timer_id})
  end

  api_doc("Restart the timer from `phx-click`. Dispatches `corex:timer:restart`.")

  @spec restart(String.t()) :: Phoenix.LiveView.JS.t()
  @spec restart(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def restart(timer_id) when is_binary(timer_id) do
    Commands.dispatch(timer_id, "timer", :restart, %{})
  end

  api_doc("Restart the timer from `handle_event` (`timer_restart`).")

  def restart(socket, timer_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(timer_id) do
    Commands.push(socket, "timer", :restart, %{id: timer_id})
  end

  api_doc(
    "Read machine state from `phx-click`. Dispatches `corex:timer:state`. Optional `respond_to:` `:server`, `:client`, or `:both`."
  )

  @spec state(String.t()) :: Phoenix.LiveView.JS.t()
  @spec state(String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec state(Phoenix.LiveView.Socket.t(), String.t(), keyword()) :: Phoenix.LiveView.Socket.t()
  def state(timer_id, opts) when is_binary(timer_id) and is_list(opts) do
    Commands.dispatch(timer_id, "timer", :state, respond_to_fields(opts))
  end

  def state(socket, timer_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(timer_id) do
    state(socket, timer_id, [])
  end

  api_doc("Same as [`state/2`](#state/2) with default `respond_to:`.")
  def state(timer_id) when is_binary(timer_id), do: state(timer_id, [])

  api_doc(
    "Read machine state from `handle_event` (`timer_state`). Same replies as [`state/2`](#state/2); server-side only unless you also use [`state/2`](#state/2) for a client DOM reply."
  )

  def state(socket, timer_id, opts)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(timer_id) and is_list(opts) do
    Commands.push(
      socket,
      "timer",
      :state,
      Map.merge(%{id: timer_id}, respond_to_fields(opts))
    )
  end

  @doc type: :component
  attr(:id, :string, required: false)
  attr(:rest, :global)

  def timer_skeleton(assigns) do
    ~H"""
    <div id={@id} {@rest}>
      <div {Connect.root(%{id: @id, dir: "ltr", orientation: "horizontal"})}>
        <div {Connect.area(%{id: @id, dir: "ltr", orientation: "horizontal"})}>
          <div {Connect.segment(%{id: @id, type: "days", hidden: false})}>
            <div {Connect.item(%{id: @id, type: "days", value: 0, dir: "ltr", orientation: "horizontal", hidden: false})}></div>
          </div>
          <div {Connect.separator(%{id: "timer:#{@id}:sep:0", dir: "ltr", orientation: "horizontal"})}>:</div>
          <div {Connect.segment(%{id: @id, type: "hours", hidden: false})}>
            <div {Connect.item(%{id: @id, type: "hours", value: 0, dir: "ltr", orientation: "horizontal", hidden: false})}></div>
          </div>
          <div {Connect.separator(%{id: "timer:#{@id}:sep:1", dir: "ltr", orientation: "horizontal"})}>:</div>
          <div {Connect.segment(%{id: @id, type: "minutes", hidden: false})}>
            <div {Connect.item(%{id: @id, type: "minutes", value: 0, dir: "ltr", orientation: "horizontal", hidden: false})}></div>
          </div>
          <div {Connect.separator(%{id: "timer:#{@id}:sep:2", dir: "ltr", orientation: "horizontal"})}>:</div>
          <div {Connect.segment(%{id: @id, type: "seconds", hidden: false})}>
            <div {Connect.item(%{id: @id, type: "seconds", value: 0, dir: "ltr", orientation: "horizontal", hidden: false})}></div>
          </div>
        </div>
        <div {Connect.control(%{id: @id, dir: "ltr", orientation: "horizontal"})}>
          <div data-timer-action-trigger aria-hidden="true"></div>
          <div data-timer-action-trigger aria-hidden="true"></div>
          <div data-timer-action-trigger aria-hidden="true"></div>
          <div data-timer-action-trigger aria-hidden="true"></div>
        </div>
      </div>
    </div>
    """
  end

  defp time_values(ms) do
    ms = max(0, ms)
    seconds = div(rem(ms, 60_000), 1_000)
    minutes = div(rem(ms, 3_600_000), 60_000)
    hours = div(rem(ms, 86_400_000), 3_600_000)
    days = div(ms, 86_400_000)

    %{days: days, hours: hours, minutes: minutes, seconds: seconds}
  end
end
