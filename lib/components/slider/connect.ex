defmodule Corex.Slider.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "slider",
    parts: [
      :root,
      :label,
      :control,
      :track,
      :range,
      :thumb,
      :value_text,
      :marker_group,
      :marker,
      hidden_input: {"{{id}}:input:{{index}}", ~W(id name value disabled type dir form required)}
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.FormField

  defp orientation(assigns), do: Map.get(assigns, :orientation, "horizontal")

  @spec format_number(number()) :: String.t()
  def format_number(v) when is_integer(v), do: Integer.to_string(v)

  def format_number(v) when is_float(v) do
    if v == trunc(v) do
      Integer.to_string(trunc(v))
    else
      :erlang.float_to_binary(v, [:compact, decimals: 4])
    end
  end

  defp format_optional_number(nil), do: nil
  defp format_optional_number(value), do: format_number(value)

  @spec encode_number_list([number()]) :: String.t()
  def encode_number_list(values) when is_list(values), do: Corex.Json.encode!(values)

  @spec effective_values(term()) :: [number()]
  def effective_values(nil), do: [0]
  def effective_values(values) when is_list(values) and values != [], do: values
  def effective_values(value) when is_number(value), do: [value]
  def effective_values(_), do: [0]

  @spec value_text_string([number()] | nil) :: String.t()
  def value_text_string(nil), do: value_text_string([0])

  def value_text_string(values) when is_list(values) do
    values
    |> effective_values()
    |> Enum.map_join(" – ", &format_number/1)
  end

  defp percent(_value, min, max) when max == min, do: 0.0

  defp percent(value, min, max) do
    ((value - min) / (max - min) * 100)
    |> max(0.0)
    |> min(100.0)
  end

  # Zag stores --slider-range-end as the inset from the opposite edge
  # (right/top), not the fill's end percent along the track.
  @spec range_offsets([number()], number(), number(), String.t()) :: {String.t(), String.t()}
  def range_offsets(values, min, max, origin) do
    percents = Enum.map(effective_values(values), &percent(&1, min, max))

    {start_pct, end_from_opposite} =
      case {percents, origin} do
        {[p], "center"} when p >= 50.0 ->
          {50.0, 100.0 - p}

        {[p], "center"} ->
          {p, 50.0}

        {[p], "end"} ->
          {p, 0.0}

        {[p], _} ->
          {0.0, 100.0 - p}

        _ ->
          lo = Enum.min(percents)
          hi = Enum.max(percents)
          {lo, 100.0 - hi}
      end

    {"#{format_number(start_pct)}%", "#{format_number(end_from_opposite)}%"}
  end

  defp thumb_transform(orientation, dir) do
    cond do
      orientation == "vertical" -> "translateY(50%)"
      dir == "rtl" -> "translateX(50%)"
      true -> "translateX(-50%)"
    end
  end

  defp thumb_offset_css(value, min, max, index, thumb_alignment) do
    pct = format_number(percent(value, min, max))

    if thumb_alignment in [nil, "contain"] do
      "--slider-thumb-offset-#{index}:calc(#{pct}% - (var(--thumb-size) * (#{pct} / 100 - 0.5)));"
    else
      "--slider-thumb-offset-#{index}:#{pct}%;"
    end
  end

  defp thumb_offset_vars(values, min, max, thumb_alignment) do
    values
    |> effective_values()
    |> Enum.with_index()
    |> Enum.map_join("", fn {value, index} ->
      thumb_offset_css(value, min, max, index, thumb_alignment)
    end)
  end

  defp marker_translate(orientation, dir) do
    cond do
      orientation == "vertical" -> "--translate-x:0%;--translate-y:50%;"
      dir == "rtl" -> "--translate-x:50%;--translate-y:0%;"
      true -> "--translate-x:-50%;--translate-y:0%;"
    end
  end

  defp marker_placement_style(value, min, max, orientation, thumb_alignment) do
    pct = format_number(percent(value, min, max))
    prop = if orientation == "vertical", do: "bottom", else: "inset-inline-start"

    offset =
      if thumb_alignment in [nil, "contain"] do
        "calc(#{pct}% - (var(--thumb-size) * (#{pct} / 100 - 0.5)))"
      else
        "#{pct}%"
      end

    "#{prop}:#{offset};"
  end

  defp root_style(values, min, max, origin, orientation, dir, thumb_alignment) do
    {start_off, end_off} = range_offsets(values, min, max, origin)

    "#{thumb_offset_vars(values, min, max, thumb_alignment)}--slider-thumb-transform:#{thumb_transform(orientation, dir)};--slider-range-start:#{start_off};--slider-range-end:#{end_off};"
  end

  defp range_style(values, min, max, origin) do
    {start_off, end_off} = range_offsets(values, min, max, origin)
    "--slider-range-start:#{start_off};--slider-range-end:#{end_off};"
  end

  defp thumb_style(index, orientation) do
    placement = if orientation == "vertical", do: "bottom", else: "inset-inline-start"

    "#{placement}:var(--slider-thumb-offset-#{index});transform:var(--slider-thumb-transform);position:absolute;"
  end

  @spec props(map()) :: map()
  def props(assigns) do
    values = effective_values(Map.get(assigns, :value))
    formatted = encode_number_list(values)
    value_dataset = FormField.default_value_dataset(assigns, formatted)

    %{
      "id" => Map.get(assigns, :id),
      "data-default-value" => value_dataset,
      "data-value" => nil,
      "data-min" => format_number(Map.get(assigns, :min, 0)),
      "data-max" => format_number(Map.get(assigns, :max, 100)),
      "data-step" => format_number(Map.get(assigns, :step, 1)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-range" => presence_attr(length(values) > 1),
      "data-name" => Map.get(assigns, :name),
      "data-form" => Map.get(assigns, :form),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "data-origin" => Map.get(assigns, :origin, "start"),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client),
      "data-on-value-change-end" => Map.get(assigns, :on_value_change_end),
      "data-on-value-change-end-client" => Map.get(assigns, :on_value_change_end_client)
    }
    |> maybe_put("data-large-step", format_optional_number(Map.get(assigns, :large_step)))
    |> maybe_put("data-thumb-alignment", Map.get(assigns, :thumb_alignment))
    |> maybe_put(
      "data-min-steps-between-thumbs",
      format_optional_number(Map.get(assigns, :min_steps_between_thumbs))
    )
    |> maybe_put("data-thumb-collision-behavior", Map.get(assigns, :thumb_collision_behavior))
    |> maybe_put_submit_name(Map.get(assigns, :submit_name))
    |> FormField.put_form_field_attrs(assigns)
  end

  defp maybe_put_submit_name(attrs, nil), do: attrs
  defp maybe_put_submit_name(attrs, name), do: Map.put(attrs, "data-submit-name", name)

  @spec root(map()) :: map()
  def root(assigns) do
    values = effective_values(Map.get(assigns, :value))
    min = Map.get(assigns, :min, 0)
    max = Map.get(assigns, :max, 100)
    origin = Map.get(assigns, :origin, "start")
    orient = orientation(assigns)
    thumb_alignment = Map.get(assigns, :thumb_alignment)

    Connect.part("slider", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orient,
      "style" =>
        root_style(
          values,
          min,
          max,
          origin,
          orient,
          Map.get(assigns, :dir),
          thumb_alignment
        ),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("slider", :label, assigns, %{
      "for" => Spec.id("slider", :hidden_input, Map.put(assigns, :index, 0)),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec hidden_input(map()) :: map()
  def hidden_input(assigns) do
    index = Map.get(assigns, :index, 0)

    Connect.part("slider", :hidden_input, assigns, %{
      "data-index" => Integer.to_string(index),
      "type" => "hidden",
      "disabled" => presence_attr(Map.get(assigns, :disabled)),
      "dir" => Map.get(assigns, :dir)
    })
    |> maybe_put("name", nonempty_string(Map.get(assigns, :name)))
    |> maybe_put("form", nonempty_string(Map.get(assigns, :form)))
    |> maybe_put("required", presence_attr(Map.get(assigns, :required)))
    |> maybe_put("value", value_string(Map.get(assigns, :value)))
  end

  defp nonempty_string(value) when is_binary(value) and value != "", do: value
  defp nonempty_string(_), do: nil

  defp value_string(nil), do: nil
  defp value_string(value), do: to_string(value)

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("slider", :control, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec track(map()) :: map()
  def track(assigns) do
    Connect.part("slider", :track, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec range(map()) :: map()
  def range(assigns) do
    values = effective_values(Map.get(assigns, :value))
    min = Map.get(assigns, :min, 0)
    max = Map.get(assigns, :max, 100)
    origin = Map.get(assigns, :origin, "start")

    Connect.part("slider", :range, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "style" => range_style(values, min, max, origin),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec thumb(map()) :: map()
  def thumb(assigns) do
    index = Map.get(assigns, :index, 0)
    orient = orientation(assigns)

    min = Map.get(assigns, :min, 0)
    max = Map.get(assigns, :max, 100)
    value = Map.get(assigns, :value, 0)

    Connect.part("slider", :thumb, assigns, %{
      "data-index" => Integer.to_string(index),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orient,
      "role" => "slider",
      "aria-valuemin" => format_number(min),
      "aria-valuemax" => format_number(max),
      "aria-valuenow" => format_number(value),
      "style" => thumb_style(index, orient),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
    |> maybe_put("tabindex", if(Map.get(assigns, :disabled) in [nil, false], do: "0"))
  end

  @spec value_text(map()) :: map()
  def value_text(assigns) do
    Connect.part("slider", :value_text, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec value(map()) :: map()
  def value(_assigns) do
    %{
      "data-slider-value" => ""
    }
  end

  @spec marker_group(map()) :: map()
  def marker_group(assigns) do
    Connect.part("slider", :marker_group, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec marker(map()) :: map()
  def marker(assigns) do
    values = effective_values(Map.get(assigns, :slider_value))
    {lo, hi} = Enum.min_max(values)
    min = Map.get(assigns, :min, 0)
    max = Map.get(assigns, :max, 100)
    orient = orientation(assigns)
    thumb_alignment = Map.get(assigns, :thumb_alignment)

    # Zag: under = below first thumb, over = above last, at = in range (or at single value).
    # Single-thumb CSS treats under/over as fill contrast; range CSS treats at vs under|over
    # as in-between vs out.
    state =
      cond do
        Map.get(assigns, :value) < lo -> "under-value"
        Map.get(assigns, :value) > hi -> "over-value"
        true -> "at-value"
      end

    Connect.part("slider", :marker, assigns, %{
      "data-value" => format_number(Map.get(assigns, :value)),
      "data-state" => state,
      "dir" => Map.get(assigns, :dir),
      "style" =>
        "#{marker_placement_style(Map.get(assigns, :value), min, max, orient, thumb_alignment)}translate:var(--translate-x) var(--translate-y);#{marker_translate(orient, Map.get(assigns, :dir))}",
      "data-disabled" => presence_attr(Map.get(assigns, :disabled))
    })
  end
end
