defmodule Corex.SignaturePad.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "signature-pad",
    parts: [
      :segment,
      :guide,
      :clear_trigger,
      :root,
      :label,
      :control,
      :hidden_input,
      path: {"{{id}}:path:{{index}}", ["id", "d", "style", "stroke", "fill", "opacity"]},
      error: {"{{id}}:error:{{index}}", ["id", "role", "aria-live"]}
    ]

  alias Corex.Spec.Connect

  alias Corex.FormField
  alias Corex.SignaturePad.Props
  alias Corex.Spec

  defp default_paths_attr(assigns) do
    paths = Map.get(assigns, :paths)

    encoded =
      case paths do
        nil ->
          nil

        p when is_list(p) ->
          if Map.get(assigns, :form_field, false) do
            FormField.default_value_dataset(assigns, FormField.dataset_default_json(p))
          else
            FormField.default_value_dataset(assigns, FormField.dataset_default_paths(p))
          end

        p when is_binary(p) ->
          FormField.default_value_dataset(assigns, p)
      end

    %{"data-default-paths" => encoded}
  end

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("signature-pad", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    base_attrs = %{
      "data-drawing-fill" => Map.get(assigns, :drawing_fill),
      "data-drawing-size" => Integer.to_string(Map.get(assigns, :drawing_size)),
      "data-drawing-simulate-pressure" =>
        presence_attr(Map.get(assigns, :drawing_simulate_pressure)),
      "data-dir" => Map.get(assigns, :dir),
      "data-on-draw-end" => Map.get(assigns, :on_draw_end),
      "data-on-draw-end-client" => Map.get(assigns, :on_draw_end_client),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid))
    }

    paths_attrs = default_paths_attr(assigns)

    smooth = Map.get(assigns, :drawing_smoothing)

    thin =
      if(Map.get(assigns, :drawing_thinning) != nil,
        do: Map.get(assigns, :drawing_thinning),
        else: 0.7
      )

    stream = Map.get(assigns, :drawing_streamline)

    base_attrs
    |> Map.merge(paths_attrs)
    |> maybe_put_name(Map.get(assigns, :name))
    |> maybe_put_submit_name(Map.get(assigns, :submit_name))
    |> Map.put("data-drawing-smoothing", to_string(smooth))
    |> Map.put("data-drawing-thinning", to_string(thin))
    |> Map.put("data-drawing-streamline", to_string(stream))
    |> maybe_put_drawing_easing(Map.get(assigns, :drawing_easing))
    |> FormField.put_form_field_attrs(assigns)
  end

  defp maybe_put_drawing_easing(attrs, nil), do: attrs

  defp maybe_put_drawing_easing(attrs, value) when is_binary(value),
    do: Map.put(attrs, "data-drawing-easing", value)

  defp maybe_put_name(attrs, nil), do: attrs
  defp maybe_put_name(attrs, name), do: Map.put(attrs, "data-name", name)

  defp maybe_put_submit_name(attrs, nil), do: attrs
  defp maybe_put_submit_name(attrs, name), do: Map.put(attrs, "data-submit-name", name)

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("signature-pad", :root, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("signature-pad", :label, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("signature-pad", :control, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec segment(map()) :: map()
  def segment(assigns) do
    Connect.part("signature-pad", :segment, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec path(map()) :: map()
  def path(assigns) do
    Connect.part("signature-pad", :path, assigns)
  end

  @spec guide(map()) :: map()
  def guide(assigns) do
    Connect.part("signature-pad", :guide, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec clear_trigger(map()) :: map()
  def clear_trigger(assigns) do
    base =
      Connect.part("signature-pad", :clear_trigger, assigns, %{
        "type" => "button",
        "dir" => Map.get(assigns, :dir),
        "aria-label" => Map.get(assigns, :aria_label) || "Clear signature"
      })

    if Map.get(assigns, :has_paths) do
      base
    else
      Map.put(base, "hidden", "true")
    end
  end

  @spec hidden_input(map()) :: map()
  def hidden_input(assigns) do
    base =
      Connect.part("signature-pad", :hidden_input, assigns, %{
        "type" => "text",
        "dir" => Map.get(assigns, :dir),
        "hidden" => "true",
        "readonly" => "true",
        "autocomplete" => "off",
        "tabindex" => "-1",
        "aria-hidden" => "true"
      })

    base
    |> maybe_put_input_name(Map.get(assigns, :name))
    |> maybe_put_input_form(Map.get(assigns, :form))
  end

  defp maybe_put_input_name(attrs, nil), do: attrs
  defp maybe_put_input_name(attrs, name), do: Map.put(attrs, "name", name)

  defp maybe_put_input_form(attrs, nil), do: attrs
  defp maybe_put_input_form(attrs, form), do: Map.put(attrs, "form", form)

  @spec error(map()) :: map()
  def error(assigns) do
    Connect.part("signature-pad", :error, assigns)
  end
end
