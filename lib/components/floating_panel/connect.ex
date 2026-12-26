defmodule Corex.FloatingPanel.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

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

  alias Corex.Spec.Connect

  alias Corex.FloatingPanel.Anatomy.{
    Body,
    CloseTrigger,
    Content,
    Control,
    DragTrigger,
    Header,
    Positioner,
    Props,
    ResizeTrigger,
    Root,
    StageTrigger,
    Title,
    Trigger
  }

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

  @spec props(Props.t()) :: map()
  def props(assigns) do
    %{
      "data-draggable" => presence_attr(assigns.draggable),
      "data-resizable" => presence_attr(assigns.resizable),
      "data-allow-overflow" => presence_attr(assigns.allow_overflow),
      "data-close-on-escape" => presence_attr(assigns.close_on_escape),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "data-size" => encode_size(assigns.size),
      "data-default-size" => encode_size(assigns.default_size),
      "data-default-position" => encode_point(assigns.default_position),
      "data-min-size" => encode_size(assigns.min_size),
      "data-max-size" => encode_size(assigns.max_size),
      "data-persist-rect" => presence_attr(assigns.persist_rect),
      "data-grid-size" => to_string(assigns.grid_size),
      "data-on-open-change" => assigns.on_open_change,
      "data-on-open-change-client" => assigns.on_open_change_client,
      "data-on-position-change" => assigns.on_position_change,
      "data-on-position-change-client" => assigns.on_position_change_client,
      "data-on-size-change" => assigns.on_size_change,
      "data-on-size-change-client" => assigns.on_size_change_client,
      "data-on-stage-change" => assigns.on_stage_change,
      "data-on-stage-change-client" => assigns.on_stage_change_client
    }
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    Connect.part("floating-panel", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec trigger(Trigger.t()) :: map()
  def trigger(assigns) do
    base =
      Connect.part("floating-panel", :trigger, assigns, %{
        "type" => "button",
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "horizontal")
      })

    Map.put(base, "data-state", "closed")
  end

  @spec positioner(Positioner.t()) :: map()
  def positioner(assigns) do
    Connect.part("floating-panel", :positioner, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec content(Content.t()) :: map()
  def content(assigns) do
    base =
      Connect.part("floating-panel", :content, assigns, %{
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "horizontal")
      })

    Map.merge(base, %{"data-state" => "closed", "hidden" => ""})
  end

  @spec title(Title.t()) :: map()
  def title(assigns) do
    Connect.part("floating-panel", :title, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec header(Header.t()) :: map()
  def header(assigns) do
    Connect.part("floating-panel", :header, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec body(Body.t()) :: map()
  def body(assigns) do
    Connect.part("floating-panel", :body, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec drag_trigger(DragTrigger.t()) :: map()
  def drag_trigger(assigns) do
    Connect.part("floating-panel", :drag_trigger, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec resize_trigger(ResizeTrigger.t()) :: map()
  def resize_trigger(assigns) do
    Connect.part("floating-panel", :resize_trigger, assigns, %{
      "data-axis" => assigns.axis,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec close_trigger(CloseTrigger.t()) :: map()
  def close_trigger(assigns) do
    Connect.part("floating-panel", :close_trigger, assigns, %{
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec control(Control.t()) :: map()
  def control(assigns) do
    Connect.part("floating-panel", :control, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec stage_trigger(StageTrigger.t()) :: map()
  def stage_trigger(assigns) do
    Connect.part("floating-panel", :stage_trigger, assigns, %{
      "data-stage" => assigns.stage,
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end
end
