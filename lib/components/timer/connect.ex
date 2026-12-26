defmodule Corex.Timer.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "timer",
    parts: [
      :root,
      :area,
      :control,
      :item,
      :item_label,
      :action_trigger,
      segment: {"timer:{{id}}:segment:{{type}}", ["hidden", "id", "data-type"]}
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.Selectors

  alias Corex.Timer.Anatomy.{
    ActionTrigger,
    Area,
    Control,
    Item,
    ItemLabel,
    Props,
    Root,
    Segment,
    Separator
  }

  alias Corex.Timer.Translation, as: TimerTranslation

  alias Phoenix.LiveView.JS

  @spec props(Props.t()) :: map()
  def props(assigns) do
    %{
      "id" => assigns.id,
      "data-countdown" => presence_attr(assigns.countdown),
      "data-start-ms" => to_string(assigns.start_ms),
      "data-target-ms" => if(assigns.target_ms, do: to_string(assigns.target_ms), else: nil),
      "data-auto-start" => presence_attr(assigns.auto_start),
      "data-interval" => to_string(assigns.interval),
      "data-on-tick" => assigns.on_tick,
      "data-on-tick-client" => assigns.on_tick_client,
      "data-on-complete" => assigns.on_complete,
      "data-on-complete-client" => assigns.on_complete_client,
      "dir" => Map.get(assigns, :dir),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-collapse-leading-zeros" => collapse_dataset(assigns),
      "data-segments" => segments_dataset(assigns),
      "data-translation" => translation_json(assigns)
    }
  end

  defp collapse_dataset(%Props{collapse_leading_zeros: false}), do: "false"

  defp collapse_dataset(%Props{collapse_leading_zeros: true}), do: "true"

  defp collapse_dataset(%Props{segments: segs})
       when is_list(segs) and segs != [],
       do: "false"

  defp collapse_dataset(%Props{countdown: true}), do: "true"

  defp collapse_dataset(%Props{}), do: "false"

  defp segments_dataset(%Props{segments: list}) when is_list(list) and list != [] do
    Enum.map_join(list, ",", &Atom.to_string/1)
  end

  defp segments_dataset(_), do: nil

  defp translation_json(%Props{translation: %TimerTranslation{} = t}) do
    t
    |> TimerTranslation.to_camel_map()
    |> Enum.reject(fn {_, v} -> v in [nil, ""] end)
    |> Map.new()
    |> then(fn
      m when map_size(m) == 0 -> nil
      m -> Corex.Dataset.encode_json(m)
    end)
  end

  defp translation_json(_), do: nil

  @spec root(Root.t()) :: map()
  def root(assigns) do
    Connect.part("timer", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec area(Area.t()) :: map()
  def area(assigns) do
    Connect.part("timer", :area, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec control(Control.t()) :: map()
  def control(assigns) do
    Connect.part("timer", :control, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item(Item.t()) :: map()
  def item(assigns) do
    value = Map.get(assigns, :value, 0)

    base =
      Connect.part("timer", :item, assigns, %{
        "data-type" => assigns.type,
        "style" => "--value:#{value};",
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "vertical")
      })

    base =
      if assigns.type == "days" and value > 99 do
        Map.put(base, "data-plain", to_string(value))
      else
        base
      end

    if Map.get(assigns, :hidden, false) do
      base
      |> Map.put("hidden", "")
      |> Map.put("aria-hidden", "true")
    else
      base
    end
  end

  @spec segment(Segment.t()) :: map()
  def segment(assigns) do
    base = %{
      "data-timer-segment" => "",
      "id" => Spec.id("timer", :segment, assigns),
      "data-type" => assigns.type
    }

    if Map.get(assigns, :hidden, false) do
      base |> Map.put("hidden", "")
    else
      base
    end
  end

  @spec item_label(ItemLabel.t()) :: map()
  def item_label(assigns) do
    Connect.part("timer", :item_label, assigns, %{
      "data-type" => assigns.type,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec separator(Separator.t()) :: map()
  def separator(assigns) do
    base =
      Connect.part("timer", :separator, assigns, %{
        "aria-hidden" => "true",
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "horizontal")
      })

    if Map.get(assigns, :hidden, false) do
      base |> Map.put("hidden", "")
    else
      base
    end
  end

  def ignore_separator(assigns) do
    JS.ignore_attributes(Corex.Spec.ignored_attrs("timer", "separator"),
      to: Selectors.css_id(assigns.id)
    )
  end

  defp action_label("start"), do: "Start"
  defp action_label("pause"), do: "Pause"
  defp action_label("resume"), do: "Resume"
  defp action_label("reset"), do: "Reset"
  defp action_label(_), do: "Timer action"

  @spec action_trigger(ActionTrigger.t()) :: map()
  def action_trigger(assigns) do
    base =
      Connect.part("timer", :action_trigger, assigns, %{
        "data-action" => assigns.action,
        "type" => "button",
        "aria-label" => action_label(assigns.action),
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "vertical")
      })

    if assigns.hidden do
      Map.put(base, "hidden", "")
    else
      base
    end
  end
end
