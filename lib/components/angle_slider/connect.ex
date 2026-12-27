defmodule Corex.AngleSlider.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "angle-slider",
    parts: [
      :root,
      :label,
      :hidden_input,
      :control,
      :thumb,
      :value_text,
      :marker_group,
      :marker
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.AngleSlider.Props
  alias Corex.FormField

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

  defp effective_angle_value(nil), do: 0.0
  defp effective_angle_value(value) when is_float(value), do: value
  defp effective_angle_value(value) when is_integer(value), do: value * 1.0

  defp display_angle(value, assigns) do
    dir = Map.get(assigns, :dir)

    if dir == "rtl" do
      360 - value
    else
      value
    end
  end

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("angle-slider", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    formatted = format_optional_number(Map.get(assigns, :value))
    value_dataset = FormField.default_value_dataset(assigns, formatted)

    %{
      "data-default-value" => value_dataset,
      "data-value" => nil,
      "data-step" => format_number(Map.get(assigns, :step)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-name" => Map.get(assigns, :name),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client),
      "data-on-value-change-end" => Map.get(assigns, :on_value_change_end),
      "data-on-value-change-end-client" => Map.get(assigns, :on_value_change_end_client),
      "data-value-text-as" => Map.get(assigns, :value_text_as)
    }
    |> maybe_put_submit_name(Map.get(assigns, :submit_name))
    |> FormField.put_form_field_attrs(assigns)
  end

  defp maybe_put_submit_name(attrs, nil), do: attrs
  defp maybe_put_submit_name(attrs, name), do: Map.put(attrs, "data-submit-name", name)

  @spec root(map()) :: map()
  def root(assigns) do
    value = effective_angle_value(Map.get(assigns, :value))
    angle = "#{format_number(display_angle(value, assigns))}deg"

    Connect.part("angle-slider", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "style" => "--value:#{format_number(value)};--angle:#{angle};",
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("angle-slider", :label, assigns, %{
      "for" => Spec.id("angle-slider", :hidden_input, assigns),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec hidden_input(map()) :: map()
  def hidden_input(assigns) do
    base =
      Connect.part("angle-slider", :hidden_input, assigns, %{
        "type" => "hidden",
        "disabled" => presence_attr(Map.get(assigns, :disabled)),
        "dir" => Map.get(assigns, :dir)
      })

    base =
      case Map.get(assigns, :name) do
        name when is_binary(name) and name != "" -> Map.put(base, "name", name)
        _ -> base
      end

    case Map.get(assigns, :value) do
      nil -> base
      value -> Map.put(base, "value", to_string(value))
    end
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("angle-slider", :control, assigns, %{
      "role" => "presentation",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
  end

  @spec thumb(map()) :: map()
  def thumb(assigns) do
    value = effective_angle_value(Map.get(assigns, :value))

    Connect.part("angle-slider", :thumb, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "style" => "rotate:var(--angle);",
      "role" => "slider",
      "aria-valuemin" => "0",
      "aria-valuemax" => "360",
      "aria-valuenow" => format_number(value),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only))
    })
    |> maybe_put("tabindex", if(Map.get(assigns, :disabled) in [nil, false], do: "0"))
  end

  @spec value_text(map()) :: map()
  def value_text(assigns) do
    Connect.part("angle-slider", :value_text, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec value(map()) :: map()
  def value(_assigns) do
    %{
      "data-angle-slider-value" => ""
    }
  end

  @spec text(map()) :: map()
  def text(_assigns) do
    %{
      "data-angle-slider-text" => ""
    }
  end

  @spec marker_group(map()) :: map()
  def marker_group(assigns) do
    Connect.part("angle-slider", :marker_group, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec marker(map()) :: map()
  def marker(assigns) do
    slider_value = effective_angle_value(Map.get(assigns, :slider_value))

    state =
      cond do
        Map.get(assigns, :value) < slider_value -> "under-value"
        Map.get(assigns, :value) > slider_value -> "over-value"
        true -> "at-value"
      end

    marker_display = display_angle(Map.get(assigns, :value), assigns)

    Connect.part("angle-slider", :marker, assigns, %{
      "data-value" => format_number(Map.get(assigns, :value)),
      "data-state" => state,
      "dir" => Map.get(assigns, :dir),
      "style" =>
        "--marker-value:#{format_number(Map.get(assigns, :value))};--marker-display-value:#{format_number(marker_display)};rotate:calc(var(--marker-display-value) * 1deg);",
      "data-disabled" => presence_attr(Map.get(assigns, :disabled))
    })
  end
end
