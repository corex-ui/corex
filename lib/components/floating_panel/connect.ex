defmodule Corex.FloatingPanel.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "floating-panel",
    parts: [
      root:
        {"floating-panel:{{id}}", ["data-state", "dir", "data-orientation", "id", "data-focus"]},
      trigger: "floating-panel:{{id}}:trigger",
      positioner: "floating-panel:{{id}}:positioner",
      content: "floating-panel:{{id}}:content",
      title: "floating-panel:{{id}}:title",
      header: "floating-panel:{{id}}:header",
      body: "floating-panel:{{id}}:body",
      drag_trigger: "floating-panel:{{id}}:drag-trigger",
      resize_trigger: "floating-panel:{{id}}:resize:{{axis}}",
      close_trigger: "floating-panel:{{id}}:close",
      control: "floating-panel:{{id}}:control",
      stage_trigger: "floating-panel:{{id}}:stage:{{stage}}"
    ]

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
    %{
      "data-floating-panel-root" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}"
    }
  end

  @spec trigger(Trigger.t()) :: map()
  def trigger(assigns) do
    base = %{
      "data-floating-panel-trigger" => assigns.id,
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:trigger"
    }

    Map.put(base, "data-state", "closed")
  end

  @spec positioner(Positioner.t()) :: map()
  def positioner(assigns) do
    %{
      "data-floating-panel-positioner" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:positioner"
    }
  end

  @spec content(Content.t()) :: map()
  def content(assigns) do
    base = %{
      "data-floating-panel-content" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:content"
    }

    Map.merge(base, %{"data-state" => "closed", "hidden" => ""})
  end

  @spec title(Title.t()) :: map()
  def title(assigns) do
    %{
      "data-floating-panel-title" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:title"
    }
  end

  @spec header(Header.t()) :: map()
  def header(assigns) do
    %{
      "data-floating-panel-header" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:header"
    }
  end

  @spec body(Body.t()) :: map()
  def body(assigns) do
    %{
      "data-floating-panel-body" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:body"
    }
  end

  @spec drag_trigger(DragTrigger.t()) :: map()
  def drag_trigger(assigns) do
    %{
      "data-floating-panel-drag-trigger" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:drag-trigger"
    }
  end

  @spec resize_trigger(ResizeTrigger.t()) :: map()
  def resize_trigger(assigns) do
    %{
      "data-floating-panel-resize-trigger" => assigns.id,
      "data-axis" => assigns.axis,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:resize:#{assigns.axis}"
    }
  end

  @spec close_trigger(CloseTrigger.t()) :: map()
  def close_trigger(assigns) do
    %{
      "data-floating-panel-close-trigger" => assigns.id,
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:close"
    }
  end

  @spec control(Control.t()) :: map()
  def control(assigns) do
    %{
      "data-floating-panel-control" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:control"
    }
  end

  @spec stage_trigger(StageTrigger.t()) :: map()
  def stage_trigger(assigns) do
    %{
      "data-floating-panel-stage-trigger" => assigns.id,
      "data-stage" => assigns.stage,
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "floating-panel:#{assigns.id}:stage:#{assigns.stage}"
    }
  end
end
