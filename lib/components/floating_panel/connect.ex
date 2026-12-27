defmodule Corex.FloatingPanel.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "floating-panel",
    parts: [
      :trigger,
      :positioner,
      :content,
      :title,
      :header,
      :body,
      :drag_trigger,
      :resize_trigger,
      :close_trigger,
      :control,
      :stage_trigger,
      root:
        {"floating-panel:{{id}}", ["data-state", "dir", "data-orientation", "id", "data-focus"]}
    ]

  alias Corex.FloatingPanel.Props
  alias Corex.Spec
  alias Corex.Spec.Connect

  defp encode_size(nil), do: nil

  defp encode_size(%{width: w, height: h}) when is_number(w) and is_number(h),
    do: Corex.Dataset.encode_json(%{width: w, height: h})

  defp encode_size(_), do: nil

  defp encode_point(point) do
    case Corex.Point.to_map(point) do
      nil -> nil
      map -> Corex.Dataset.encode_json(map)
    end
  end

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("floating-panel", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    %{
      "data-draggable" => presence_attr(Map.get(assigns, :draggable)),
      "data-resizable" => presence_attr(Map.get(assigns, :resizable)),
      "data-allow-overflow" => presence_attr(Map.get(assigns, :allow_overflow)),
      "data-close-on-escape" => presence_attr(Map.get(assigns, :close_on_escape)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "data-size" => encode_size(Map.get(assigns, :size)),
      "data-default-size" => encode_size(Map.get(assigns, :default_size)),
      "data-default-position" => encode_point(Map.get(assigns, :default_position)),
      "data-min-size" => encode_size(Map.get(assigns, :min_size)),
      "data-max-size" => encode_size(Map.get(assigns, :max_size)),
      "data-persist-rect" => presence_attr(Map.get(assigns, :persist_rect)),
      "data-grid-size" => to_string(Map.get(assigns, :grid_size)),
      "data-on-open-change" => Map.get(assigns, :on_open_change),
      "data-on-open-change-client" => Map.get(assigns, :on_open_change_client),
      "data-on-position-change" => Map.get(assigns, :on_position_change),
      "data-on-position-change-client" => Map.get(assigns, :on_position_change_client),
      "data-on-size-change" => Map.get(assigns, :on_size_change),
      "data-on-size-change-client" => Map.get(assigns, :on_size_change_client),
      "data-on-stage-change" => Map.get(assigns, :on_stage_change),
      "data-on-stage-change-client" => Map.get(assigns, :on_stage_change_client)
    }
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("floating-panel", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    base =
      Connect.part("floating-panel", :trigger, assigns, %{
        "type" => "button",
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "horizontal")
      })

    Map.put(base, "data-state", "closed")
  end

  @spec positioner(map()) :: map()
  def positioner(assigns) do
    Connect.part("floating-panel", :positioner, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec content(map()) :: map()
  def content(assigns) do
    base =
      Connect.part("floating-panel", :content, assigns, %{
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "horizontal")
      })

    Map.merge(base, %{"data-state" => "closed", "hidden" => ""})
  end

  @spec title(map()) :: map()
  def title(assigns) do
    Connect.part("floating-panel", :title, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec header(map()) :: map()
  def header(assigns) do
    Connect.part("floating-panel", :header, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec body(map()) :: map()
  def body(assigns) do
    Connect.part("floating-panel", :body, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec drag_trigger(map()) :: map()
  def drag_trigger(assigns) do
    Connect.part("floating-panel", :drag_trigger, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec resize_trigger(map()) :: map()
  def resize_trigger(assigns) do
    Connect.part("floating-panel", :resize_trigger, assigns, %{
      "data-axis" => Map.get(assigns, :axis),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec close_trigger(map()) :: map()
  def close_trigger(assigns) do
    Connect.part("floating-panel", :close_trigger, assigns, %{
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("floating-panel", :control, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec stage_trigger(map()) :: map()
  def stage_trigger(assigns) do
    Connect.part("floating-panel", :stage_trigger, assigns, %{
      "data-stage" => Map.get(assigns, :stage),
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end
end
