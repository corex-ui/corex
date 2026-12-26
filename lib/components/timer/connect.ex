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

  alias Corex.Timer.Translation, as: TimerTranslation

  alias Phoenix.LiveView.JS

  @spec props(map()) :: map()
  def props(assigns) do
    %{
      "id" => Map.get(assigns, :id),
      "data-countdown" => presence_attr(Map.get(assigns, :countdown)),
      "data-start-ms" => to_string(Map.get(assigns, :start_ms)),
      "data-target-ms" =>
        if(Map.get(assigns, :target_ms), do: to_string(Map.get(assigns, :target_ms)), else: nil),
      "data-auto-start" => presence_attr(Map.get(assigns, :auto_start)),
      "data-interval" => to_string(Map.get(assigns, :interval)),
      "data-on-tick" => Map.get(assigns, :on_tick),
      "data-on-tick-client" => Map.get(assigns, :on_tick_client),
      "data-on-complete" => Map.get(assigns, :on_complete),
      "data-on-complete-client" => Map.get(assigns, :on_complete_client),
      "dir" => Map.get(assigns, :dir),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-collapse-leading-zeros" => collapse_dataset(assigns),
      "data-segments" => segments_dataset(assigns),
      "data-translation" => translation_json(assigns)
    }
  end

  defp collapse_dataset(%{collapse_leading_zeros: false}), do: "false"

  defp collapse_dataset(%{collapse_leading_zeros: true}), do: "true"

  defp collapse_dataset(%{segments: segs})
       when is_list(segs) and segs != [],
       do: "false"

  defp collapse_dataset(%{countdown: true}), do: "true"

  defp collapse_dataset(%{}), do: "false"

  defp segments_dataset(%{segments: list}) when is_list(list) and list != [] do
    Enum.map_join(list, ",", &Atom.to_string/1)
  end

  defp segments_dataset(_), do: nil

  defp translation_json(%{translation: %TimerTranslation{} = t}) do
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

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("timer", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec area(map()) :: map()
  def area(assigns) do
    Connect.part("timer", :area, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("timer", :control, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item(map()) :: map()
  def item(assigns) do
    value = Map.get(assigns, :value, 0)

    base =
      Connect.part("timer", :item, assigns, %{
        "data-type" => Map.get(assigns, :type),
        "style" => "--value:#{value};",
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "vertical")
      })

    base =
      if Map.get(assigns, :type) == "days" and value > 99 do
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

  @spec segment(map()) :: map()
  def segment(assigns) do
    base = %{
      "data-timer-segment" => "",
      "id" => Spec.id("timer", :segment, assigns),
      "data-type" => Map.get(assigns, :type)
    }

    if Map.get(assigns, :hidden, false) do
      base |> Map.put("hidden", "")
    else
      base
    end
  end

  @spec item_label(map()) :: map()
  def item_label(assigns) do
    Connect.part("timer", :item_label, assigns, %{
      "data-type" => Map.get(assigns, :type),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec separator(map()) :: map()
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
      to: Selectors.css_id(Map.get(assigns, :id))
    )
  end

  defp action_label("start"), do: "Start"
  defp action_label("pause"), do: "Pause"
  defp action_label("resume"), do: "Resume"
  defp action_label("reset"), do: "Reset"
  defp action_label(_), do: "Timer action"

  @spec action_trigger(map()) :: map()
  def action_trigger(assigns) do
    base =
      Connect.part("timer", :action_trigger, assigns, %{
        "data-action" => Map.get(assigns, :action),
        "type" => "button",
        "aria-label" => action_label(Map.get(assigns, :action)),
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "vertical")
      })

    if Map.get(assigns, :hidden) do
      Map.put(base, "hidden", "")
    else
      base
    end
  end
end
