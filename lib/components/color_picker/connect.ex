defmodule Corex.ColorPicker.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "color-picker",
    parts: [
      :root,
      :label,
      :hidden_input,
      :control,
      :trigger,
      :transparency_grid,
      :swatch_trigger,
      :positioner,
      :content
    ]

  alias Corex.Spec.Connect

  alias Corex.Selectors

  alias Corex.FormField

  alias Corex.ColorPicker.Props
  alias Corex.Spec
  alias Phoenix.LiveView.JS

  defp get_event(assigns, key) do
    Map.get(assigns, key) || Map.get(assigns, to_string(key))
  end

  @transparency_grid_bg "conic-gradient(#eeeeee 0 25%, transparent 0 50%, #eeeeee 0 75%, transparent 0)"

  @channel_input_style "appearance:none;-webkit-appearance:none;-moz-appearance:textfield;"

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("color-picker", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid))
    })
    |> maybe_put("style", value_style(Map.get(assigns, :value_style)))
  end

  defp value_style(nil), do: nil
  defp value_style(value), do: "--value:#{value};"

  @spec label(map()) :: map()

  def label(assigns) do
    Connect.part("color-picker", :label, assigns, %{
      "for" => "color-picker:#{Map.get(assigns, :id)}:hidden-input",
      "dir" => Map.get(assigns, :dir),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-required" => presence_attr(Map.get(assigns, :required))
    })
  end

  @spec hidden_input(map()) :: map()
  def hidden_input(assigns) do
    base =
      Connect.part("color-picker", :hidden_input, assigns, %{
        "type" => "text",
        "tabindex" => -1,
        "style" => visually_hidden_style()
      })

    if Map.get(assigns, :name) do
      Map.put(base, "name", Map.get(assigns, :name))
    else
      base
    end
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("color-picker", :control, assigns, %{
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-state" => if(Map.get(assigns, :open), do: "open", else: "closed")
    })
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    Connect.part("color-picker", :trigger, assigns, %{
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "style" => "position:relative",
      "aria-label" => "select color. current color is #{Map.get(assigns, :value_str)}",
      "aria-controls" => Map.get(assigns, :content_id),
      "aria-labelledby" => Map.get(assigns, :label_id),
      "aria-haspopup" => "dialog",
      "aria-expanded" => to_string(Map.get(assigns, :open)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-state" => if(Map.get(assigns, :open), do: "open", else: "closed")
    })
  end

  @spec transparency_grid(map()) :: map()
  def transparency_grid(assigns) do
    size = Map.get(assigns, :size)

    Connect.part(
      "color-picker",
      :transparency_grid,
      Map.put_new(assigns, :variant, Map.get(assigns, :value) || "main"),
      %{
        "data-size" => size,
        "style" =>
          "--size:#{size};width:100%;height:100%;position:absolute;background-color:#fff;background-image:#{@transparency_grid_bg};background-size:var(--size) var(--size);inset:0px;z-index:auto;pointer-events:none;"
      }
    )
  end

  defp swatch_dom_id(picker_id, variant) do
    v = variant || "main"
    "color-picker:#{picker_id}:swatch:#{v}"
  end

  @spec swatch(map()) :: map()
  def swatch(assigns) do
    assigns =
      assigns
      |> Map.put_new(:variant, "main")
      |> Map.put_new(:value, "")
      |> then(fn a -> if is_nil(a.value), do: Map.put(a, :value, ""), else: a end)

    Connect.part("color-picker", :swatch, assigns, %{
      "style" => swatch_style(Map.get(assigns, :color))
    })
    |> maybe_put("data-value", Map.get(assigns, :value))
    |> maybe_put("data-state", swatch_state(Map.get(assigns, :checked)))
    |> then(fn attrs ->
      if Map.get(assigns, :value) == "", do: Map.delete(attrs, "data-value"), else: attrs
    end)
  end

  defp swatch_style(nil), do: "position:relative"
  defp swatch_style(color), do: "--color:#{color};position:relative;background:#{color};"

  defp swatch_state(nil), do: nil
  defp swatch_state(false), do: "unchecked"
  defp swatch_state(_checked), do: "checked"

  def ignore_swatch(assigns) do
    variant = Map.get(assigns, :variant) || "main"

    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "swatch"),
      to: Selectors.css_id(swatch_dom_id(Map.get(assigns, :id), variant))
    )
  end

  def channel_input_style, do: @channel_input_style

  def swatch_trigger_aria_label(value), do: "select #{value} as the color"

  @spec swatch_trigger(map()) :: map()
  def swatch_trigger(assigns) do
    base =
      Connect.part("color-picker", :swatch_trigger, assigns, %{
        "type" => "button",
        "data-value" => Map.get(assigns, :value),
        "aria-label" => swatch_trigger_aria_label(Map.get(assigns, :value)),
        "style" => "--color:#{Map.get(assigns, :value)};position:relative"
      })

    if Map.get(assigns, :checked) do
      Map.put(base, "data-state", "checked")
    else
      Map.put(base, "data-state", "unchecked")
    end
  end

  @spec preset_swatch(map()) :: map()
  def preset_swatch(assigns) do
    base =
      Connect.part("color-picker", :swatch, Map.put(assigns, :variant, "preset"), %{
        "data-value" => Map.get(assigns, :value),
        "data-state" => if(Map.get(assigns, :checked), do: "checked", else: "unchecked")
      })

    style =
      if Map.get(assigns, :color) do
        "--color:#{Map.get(assigns, :color)};position:relative;background:#{Map.get(assigns, :color)};"
      else
        "position:relative"
      end

    Map.put(base, "style", style)
  end

  def ignore_preset_swatch(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "swatch"),
      to:
        Selectors.css_id(
          "color-picker:#{Map.get(assigns, :id)}:preset-swatch:#{Map.get(assigns, :index)}"
        )
    )
  end

  @positioner_style "position:fixed;isolation:isolate;min-width:max-content;pointer-events:none;top:0px;left:0px;transform:translate3d(0, -100vh, 0);z-index:var(--z-index);"

  @spec positioner(map()) :: map()
  def positioner(assigns) do
    Connect.part("color-picker", :positioner, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "style" => @positioner_style
    })
  end

  @spec content(map()) :: map()
  def content(assigns) do
    base =
      Connect.part("color-picker", :content, assigns, %{
        "role" => "dialog",
        "tabindex" => -1,
        "dir" => Map.get(assigns, :dir),
        "data-state" => if(Map.get(assigns, :open), do: "open", else: "closed")
      })

    if Map.get(assigns, :open) do
      base
    else
      Map.put(base, "hidden", "")
    end
  end

  defp picker(pid), do: "color-picker:#{pid}"

  @spec area(map()) :: map()
  def area(assigns) do
    Connect.part("color-picker", :area, picker_assigns(assigns), %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  def ignore_area(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "area"),
      to: Selectors.css_id("#{picker(Map.get(assigns, :picker_id))}:area")
    )
  end

  @spec area_background(map()) :: map()
  def area_background(assigns) do
    Connect.part("color-picker", :area_background, picker_assigns(assigns))
  end

  def ignore_area_background(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "areaBackground"),
      to: Selectors.css_id("#{picker(Map.get(assigns, :picker_id))}:area-background")
    )
  end

  @spec area_thumb(map()) :: map()
  def area_thumb(assigns) do
    Connect.part("color-picker", :area_thumb, picker_assigns(assigns))
  end

  def ignore_area_thumb(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "areaThumb"),
      to: Selectors.css_id("#{picker(Map.get(assigns, :picker_id))}:area-thumb")
    )
  end

  @spec swatch_group(map()) :: map()
  def swatch_group(assigns) do
    Connect.part("color-picker", :swatch_group, picker_assigns(assigns))
  end

  def ignore_swatch_group(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "swatchGroup"),
      to: Selectors.css_id("#{picker(Map.get(assigns, :picker_id))}:swatch-group")
    )
  end

  defp channel_input_dom_id(pid, qualifier), do: "#{picker(pid)}:channel-input:#{qualifier}"

  @spec channel_input(map()) :: map()
  @spec channel_input(map(), map()) :: map()
  def channel_input(assigns), do: channel_input(assigns, %{})

  def channel_input(assigns, extra) do
    base =
      Connect.part("color-picker", :channel_input, picker_assigns(assigns), %{
        "data-channel" => Map.get(assigns, :channel),
        "style" => @channel_input_style
      })

    Map.merge(base, extra)
  end

  def ignore_channel_input(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "channelInput"),
      to:
        Selectors.css_id(
          channel_input_dom_id(Map.get(assigns, :picker_id), Map.get(assigns, :qualifier))
        )
    )
  end

  defp channel_slider_dom_id(pid, ch), do: "#{picker(pid)}:channel-slider:#{ch}"

  @spec channel_slider(map()) :: map()
  def channel_slider(assigns) do
    Connect.part("color-picker", :channel_slider, picker_assigns(assigns), %{
      "data-channel" => Map.get(assigns, :channel)
    })
  end

  def ignore_channel_slider(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "channelSlider"),
      to:
        Selectors.css_id(
          channel_slider_dom_id(Map.get(assigns, :picker_id), Map.get(assigns, :channel))
        )
    )
  end

  defp channel_slider_track_dom_id(pid, ch), do: "#{picker(pid)}:channel-slider-track:#{ch}"

  @spec channel_slider_track(map()) :: map()
  def channel_slider_track(assigns) do
    Connect.part("color-picker", :channel_slider_track, picker_assigns(assigns), %{
      "data-channel" => Map.get(assigns, :channel)
    })
  end

  def ignore_channel_slider_track(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "channelSliderTrack"),
      to:
        Selectors.css_id(
          channel_slider_track_dom_id(Map.get(assigns, :picker_id), Map.get(assigns, :channel))
        )
    )
  end

  defp channel_slider_thumb_dom_id(pid, ch), do: "#{picker(pid)}:channel-slider-thumb:#{ch}"

  @spec channel_slider_thumb(map()) :: map()
  def channel_slider_thumb(assigns) do
    Connect.part("color-picker", :channel_slider_thumb, picker_assigns(assigns), %{
      "data-channel" => Map.get(assigns, :channel)
    })
  end

  def ignore_channel_slider_thumb(assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("color-picker", "channelSliderThumb"),
      to:
        Selectors.css_id(
          channel_slider_thumb_dom_id(Map.get(assigns, :picker_id), Map.get(assigns, :channel))
        )
    )
  end

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("color-picker", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    event_attrs =
      %{}
      |> maybe_put("data-on-value-change", get_event(assigns, :on_value_change))
      |> maybe_put("data-on-value-change-client", get_event(assigns, :on_value_change_client))
      |> maybe_put("data-on-value-change-end", get_event(assigns, :on_value_change_end))
      |> maybe_put(
        "data-on-value-change-end-client",
        get_event(assigns, :on_value_change_end_client)
      )
      |> maybe_put("data-on-open-change", get_event(assigns, :on_open_change))
      |> maybe_put("data-on-open-change-client", get_event(assigns, :on_open_change_client))
      |> maybe_put("data-on-format-change", get_event(assigns, :on_format_change))
      |> maybe_put("data-on-format-change-client", get_event(assigns, :on_format_change_client))
      |> maybe_put("data-on-pointer-down-outside", get_event(assigns, :on_pointer_down_outside))
      |> maybe_put(
        "data-on-pointer-down-outside-client",
        get_event(assigns, :on_pointer_down_outside_client)
      )
      |> maybe_put("data-on-focus-outside", get_event(assigns, :on_focus_outside))
      |> maybe_put("data-on-focus-outside-client", get_event(assigns, :on_focus_outside_client))
      |> maybe_put("data-on-interact-outside", get_event(assigns, :on_interact_outside))
      |> maybe_put(
        "data-on-interact-outside-client",
        get_event(assigns, :on_interact_outside_client)
      )

    value_dataset = FormField.default_value_dataset(assigns, Map.get(assigns, :value))

    base =
      %{
        "data-value" => nil,
        "data-default-value" => value_dataset,
        "data-name" => Map.get(assigns, :name) || Map.get(assigns, :id),
        "data-close-on-select" => presence_attr(Map.get(assigns, :close_on_select)),
        "data-open-auto-focus" => presence_attr(Map.get(assigns, :open_auto_focus)),
        "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
        "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
        "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
        "data-required" => presence_attr(Map.get(assigns, :required)),
        "data-dir" => Map.get(assigns, :dir)
      }
      |> Map.merge(Corex.Positioning.to_dataset(Map.get(assigns, :positioning)))

    Map.merge(base, event_attrs)
    |> FormField.put_form_field_attrs(assigns)
  end

  defp picker_assigns(assigns) do
    Map.put_new(assigns, :id, Map.get(assigns, :picker_id) || Map.get(assigns, :id))
  end
end
