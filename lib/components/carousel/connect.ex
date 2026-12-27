defmodule Corex.Carousel.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "carousel",
    parts: [
      :root,
      :control,
      :viewport,
      :item,
      :previous_trigger,
      :next_trigger,
      :indicator_group,
      :indicator
    ]

  alias Corex.Spec.Connect

  alias Corex.Carousel.Props
  alias Corex.Dataset
  alias Corex.Spec

  defp slides_per_move_value(nil), do: nil
  defp slides_per_move_value("auto"), do: "auto"
  defp slides_per_move_value(:auto), do: "auto"
  defp slides_per_move_value(n) when is_integer(n), do: to_string(n)
  defp slides_per_move_value(n) when is_binary(n), do: n

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("carousel", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    base = %{
      "data-slide-count" => to_string(Map.get(assigns, :slide_count)),
      "data-default-page" => to_string(Map.get(assigns, :page)),
      "data-orientation" => Map.get(assigns, :orientation),
      "data-slides-per-page" => to_string(Map.get(assigns, :slides_per_page)),
      "data-loop" => presence_attr(Map.get(assigns, :loop)),
      "data-autoplay" => presence_attr(Map.get(assigns, :autoplay)),
      "data-autoplay-delay" =>
        if(Map.get(assigns, :autoplay),
          do: to_string(Map.get(assigns, :autoplay_delay)),
          else: nil
        ),
      "data-allow-mouse-drag" => presence_attr(Map.get(assigns, :allow_mouse_drag)),
      "data-spacing" => Map.get(assigns, :spacing),
      "data-in-view-threshold" => to_string(Map.get(assigns, :in_view_threshold)),
      "data-snap-type" => Map.get(assigns, :snap_type),
      "data-auto-size" => presence_attr(Map.get(assigns, :auto_size)),
      "data-on-page-change" => Map.get(assigns, :on_page_change),
      "data-on-page-change-client" => Map.get(assigns, :on_page_change_client)
    }

    base
    |> put_data_dir_attr(Map.get(assigns, :dir))
    |> Dataset.put_string(
      "data-slides-per-move",
      slides_per_move_value(Map.get(assigns, :slides_per_move))
    )
    |> Dataset.put_string("data-padding", Map.get(assigns, :padding))
  end

  @spec root(map()) :: map()
  def root(assigns) do
    slides_per_page = Map.get(assigns, :slides_per_page) || 1
    spacing = Map.get(assigns, :spacing) || "0px"

    slide_item_size =
      "calc(100% / var(--slides-per-page) - var(--slide-spacing) * (var(--slides-per-page) - 1) / var(--slides-per-page))"

    style =
      "--slides-per-page:#{slides_per_page};--slide-spacing:#{spacing};--slide-item-size:#{slide_item_size}"

    base =
      Connect.part("carousel", :root, assigns, %{
        "data-orientation" => Map.get(assigns, :orientation) || "horizontal",
        "style" => style
      })
      |> put_dir_attr(Map.get(assigns, :dir))

    case Map.get(assigns, :aria_label) do
      nil -> Map.put(base, "aria-label", "Carousel #{Map.get(assigns, :id)}")
      label -> Map.put(base, "aria-label", label)
    end
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("carousel", :control, assigns, %{
      "data-orientation" => Map.get(assigns, :orientation) || "horizontal"
    })
  end

  @spec viewport(map()) :: map()
  def viewport(assigns) do
    horizontal = (Map.get(assigns, :orientation) || "horizontal") == "horizontal"

    style =
      if horizontal do
        "min-width:0;display:grid;gap:var(--slide-spacing);scroll-snap-type:x mandatory;grid-auto-flow:column;scrollbar-width:none;overscroll-behavior-x:contain;grid-auto-columns:var(--slide-item-size);overflow-x:auto"
      else
        "min-height:0;display:grid;gap:var(--slide-spacing);scroll-snap-type:y mandatory;grid-auto-flow:row;scrollbar-width:none;overscroll-behavior-y:contain;grid-auto-rows:var(--slide-item-size);overflow-y:auto"
      end

    Connect.part("carousel", :viewport, assigns, %{
      "data-orientation" => Map.get(assigns, :orientation) || "horizontal",
      "aria-live" => "polite",
      "style" => style,
      "tabindex" => "0"
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec item(map()) :: map()
  def item(assigns) do
    horizontal = (Map.get(assigns, :orientation) || "horizontal") == "horizontal"
    size_style = if horizontal, do: "max-width:100%", else: "max-height:100%"
    slide_count = Map.get(assigns, :slide_count) || 1

    style = "flex:0 0 auto;#{size_style};scroll-snap-align:start"

    Connect.part("carousel", :item, assigns, %{
      "data-index" => to_string(Map.get(assigns, :index)),
      "data-orientation" => Map.get(assigns, :orientation) || "horizontal",
      "role" => "group",
      "aria-roledescription" => "slide",
      "aria-label" => "#{Map.get(assigns, :index) + 1} of #{slide_count}",
      "style" => style
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec previous_trigger(map()) :: map()
  def previous_trigger(assigns) do
    base =
      Connect.part("carousel", :previous_trigger, assigns, %{
        "type" => "button",
        "aria-label" => "Previous slide"
      })

    if Map.get(assigns, :disabled, false) do
      Map.put(base, "disabled", "")
    else
      base
    end
  end

  @spec next_trigger(map()) :: map()
  def next_trigger(assigns) do
    base =
      Connect.part("carousel", :next_trigger, assigns, %{
        "type" => "button",
        "aria-label" => "Next slide"
      })

    if Map.get(assigns, :disabled, false) do
      Map.put(base, "disabled", "")
    else
      base
    end
  end

  @spec indicator_group(map()) :: map()
  def indicator_group(assigns) do
    Connect.part("carousel", :indicator_group, assigns, %{
      "data-orientation" => Map.get(assigns, :orientation) || "horizontal"
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec indicator(map()) :: map()
  def indicator(assigns) do
    page = Map.get(assigns, :page, 1)

    Connect.part("carousel", :indicator, assigns, %{
      "data-index" => to_string(Map.get(assigns, :index)),
      "data-current" => presence_attr(Map.get(assigns, :index) + 1 == page),
      "data-orientation" => Map.get(assigns, :orientation) || "horizontal",
      "type" => "button"
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end
end
