defmodule Corex.Marquee.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "marquee",
    parts: [:root, :viewport, :content]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.Selectors

  alias Corex.Marquee.Props
  alias Phoenix.LiveView.JS

  defp side_orientation(side),
    do: if(side in ["top", "bottom"], do: "vertical", else: "horizontal")

  @spec ignore_hook(String.t()) :: JS.t()
  def ignore_hook(id) when is_binary(id) do
    JS.ignore_attributes(["data-loading"], to: Selectors.css_id(id))
  end

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("marquee", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    orient = side_orientation(Map.get(assigns, :side))

    event_attrs =
      %{}
      |> maybe_put("data-on-pause-change", Map.get(assigns, :on_pause_change))
      |> maybe_put("data-on-pause-change-client", Map.get(assigns, :on_pause_change_client))
      |> maybe_put("data-on-loop-complete", Map.get(assigns, :on_loop_complete))
      |> maybe_put("data-on-loop-complete-client", Map.get(assigns, :on_loop_complete_client))
      |> maybe_put("data-on-complete", Map.get(assigns, :on_complete))
      |> maybe_put("data-on-complete-client", Map.get(assigns, :on_complete_client))

    base = %{
      "data-aria-label" => Map.get(assigns, :aria_label) || "Marquee: #{Map.get(assigns, :id)}",
      "data-duration" => to_string(Map.get(assigns, :duration)),
      "data-side" => Map.get(assigns, :side),
      "data-speed" => to_string(Map.get(assigns, :speed)),
      "data-spacing" => Map.get(assigns, :spacing),
      "data-auto-fill" => presence_attr(Map.get(assigns, :auto_fill)),
      "data-pause-on-interaction" => presence_attr(Map.get(assigns, :pause_on_interaction)),
      "data-default-paused" => presence_attr(Map.get(assigns, :paused)),
      "data-delay" => to_string(Map.get(assigns, :delay)),
      "data-loop-count" => to_string(Map.get(assigns, :loop_count)),
      "data-reverse" => presence_attr(Map.get(assigns, :reverse)),
      "data-respect-reduced-motion" =>
        if(Map.get(assigns, :respect_reduced_motion), do: nil, else: "false"),
      "data-orientation" => orient
    }

    Map.merge(base, event_attrs)
    |> put_data_dir_attr(Map.get(assigns, :dir))
  end

  @spec root(map()) :: map()
  def root(assigns) do
    orient = Map.get(assigns, :orientation, "vertical") || "horizontal"

    loop_val =
      if Map.get(assigns, :loop_count) == 0,
        do: "infinite",
        else: to_string(Map.get(assigns, :loop_count))

    style =
      "display:flex;flex-direction:#{if(orient == "vertical", do: "column", else: "row")};position:relative;overflow:hidden;contain:layout style paint;--marquee-duration:#{Map.get(assigns, :duration)}s;--marquee-spacing:#{Map.get(assigns, :spacing)};--marquee-delay:#{Map.get(assigns, :delay)}s;--marquee-loop-count:#{loop_val};--marquee-translate:#{Map.get(assigns, :translate)}"

    aria_label = Map.get(assigns, :aria_label) || "Marquee: #{Map.get(assigns, :id)}"
    paused? = Map.get(assigns, :paused, false)

    Connect.part("marquee", :root, assigns, %{
      "role" => "region",
      "aria-roledescription" => "marquee",
      "aria-live" => "off",
      "aria-label" => aria_label,
      "data-orientation" => orient,
      "data-state" => data_state(paused?, "paused", "idle"),
      "style" => style
    })
    |> put_dir_attr(Map.get(assigns, :dir))
    |> maybe_put("data-paused", presence_attr(paused?))
    |> maybe_put("data-respect-reduced-motion", reduced_motion_attr(assigns))
  end

  defp reduced_motion_attr(%{respect_reduced_motion: false}), do: "false"
  defp reduced_motion_attr(_assigns), do: nil

  @spec edge(map()) :: map()
  def edge(assigns) do
    {pos_style, size_style} =
      case Map.get(assigns, :side) do
        "start" -> {"top:0;inset-inline-start:0", "height:100%"}
        "end" -> {"top:0;inset-inline-end:0", "height:100%"}
        "top" -> {"top:0;inset-inline:0", "width:100%"}
        "bottom" -> {"bottom:0;inset-inline:0", "width:100%"}
      end

    %{
      "data-marquee-edge" => part_id(assigns),
      "data-side" => Map.get(assigns, :side),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "style" => "pointer-events:none;position:absolute;#{pos_style};#{size_style}"
    }
  end

  @spec viewport(map()) :: map()
  def viewport(assigns) do
    orient = Map.get(assigns, :orientation, "vertical") || "horizontal"
    dim = if(orient == "vertical", do: "height", else: "width")

    flex_dir =
      case {orient, Map.get(assigns, :side)} do
        {"vertical", "bottom"} -> "column-reverse"
        {"vertical", _} -> "column"
        {"horizontal", "end"} -> "row-reverse"
        _ -> "row"
      end

    Connect.part("marquee", :viewport, assigns, %{
      "data-orientation" => orient,
      "data-side" => Map.get(assigns, :side),
      "style" => "display:flex;#{dim}:100%;flex-direction:#{flex_dir}"
    })
  end

  @spec content(map() | map()) :: map()
  def content(assigns) do
    orient = Map.get(assigns, :orientation, "vertical") || "horizontal"
    flex_dir = if(orient == "vertical", do: "column", else: "row")
    min_dim = if(orient == "vertical", do: "min-width", else: "min-height")
    index = Map.get(assigns, :index, 0)

    %{
      "data-marquee-content" => part_id(assigns),
      "data-index" => to_string(index),
      "data-orientation" => orient,
      "data-side" => Map.get(assigns, :side),
      "id" => Spec.id("marquee", :content, %{id: Map.get(assigns, :root_id), index: index}),
      "style" =>
        "display:flex;flex-direction:#{flex_dir};flex-shrink:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:translateZ(0);#{min_dim}:auto;contain:paint"
    }
    |> put_dir_attr(Map.get(assigns, :dir))
    |> Map.merge(clone_attrs(index))
    |> maybe_put("data-reverse", presence_attr(Map.get(assigns, :reverse, false)))
  end

  defp part_id(assigns) do
    Map.get(assigns, :id) || Map.get(assigns, :root_id, "")
  end

  defp clone_attrs(index) when index > 0 do
    %{"data-clone" => "", "role" => "presentation", "aria-hidden" => "true"}
  end

  defp clone_attrs(_index), do: %{}

  @spec item(map() | map()) :: map()
  def item(assigns) do
    margin_prop =
      if((Map.get(assigns, :orientation, "vertical") || "horizontal") == "vertical",
        do: "margin-block",
        else: "margin-inline"
      )

    style = "#{margin_prop}:calc(var(--marquee-spacing) / 2)"

    %{
      "data-marquee-item" => part_id(assigns),
      "style" => style
    }
    |> put_dir_attr(Map.get(assigns, :dir))
  end
end
