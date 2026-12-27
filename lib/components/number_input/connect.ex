defmodule Corex.NumberInput.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "number-input",
    parts: [
      :root,
      :label,
      :control,
      :input,
      :increment_trigger,
      :decrement_trigger
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.FormField
  alias Corex.NumberInput.Props

  defp num_attr(nil), do: nil
  defp num_attr(n) when is_number(n), do: to_string(n)

  defp value_str(nil), do: nil
  defp value_str(v), do: to_string(v)

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("number-input", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    value_dataset = FormField.default_value_dataset(assigns, value_str(Map.get(assigns, :value)))

    %{
      "data-value" => nil,
      "data-default-value" => value_dataset,
      "data-min" => num_attr(Map.get(assigns, :min)),
      "data-max" => num_attr(Map.get(assigns, :max)),
      "data-step" => num_attr(Map.get(assigns, :step)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-allow-mouse-wheel" => presence_attr(Map.get(assigns, :allow_mouse_wheel)),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns)
    }
    |> FormField.put_form_field_attrs(assigns)
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("number-input", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("number-input", :label, assigns, %{
      "for" => Spec.id("number-input", :input, assigns),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns)
    })
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("number-input", :control, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "role" => "group"
    })
  end

  @spec trigger_group(map()) :: map()
  def trigger_group(assigns) do
    %{
      "data-number-input-trigger-group" => Map.get(assigns, :id),
      "id" =>
        case Map.get(assigns, :id) do
          id when is_binary(id) and id != "" -> "number-input:#{id}:trigger-group"
          _ -> nil
        end,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns)
    }
    |> Map.reject(fn {_k, v} -> is_nil(v) end)
  end

  @spec input(map()) :: map()
  def input(assigns) do
    base =
      Connect.part("number-input", :input, assigns, %{
        "disabled" => presence_attr(Map.get(assigns, :disabled)),
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => orientation(assigns),
        "type" => "text",
        "inputmode" => "decimal",
        "role" => "spinbutton",
        "autocomplete" => "off",
        "autocorrect" => "off",
        "spellcheck" => "false",
        "pattern" => "-?[0-9]*(.[0-9]+)?",
        "required" => presence_attr(Map.get(assigns, :required))
      })

    case Map.get(assigns, :aria_label) do
      label when is_binary(label) and label != "" -> Map.put(base, "aria-label", label)
      _ -> base
    end
  end

  @spec decrement_trigger(map()) :: map()
  def decrement_trigger(assigns) do
    Connect.part("number-input", :decrement_trigger, assigns, %{
      "type" => "button",
      "aria-label" => Map.get(assigns, :aria_label),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns)
    })
  end

  @spec increment_trigger(map()) :: map()
  def increment_trigger(assigns) do
    Connect.part("number-input", :increment_trigger, assigns, %{
      "type" => "button",
      "aria-label" => Map.get(assigns, :aria_label),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns)
    })
  end
end
