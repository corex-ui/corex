defmodule Corex.PinInput.Connect do
  @moduledoc false
  use Corex.Component, [:connect, :api]

  use Corex.Spec.Ignore,
    scope: "pin-input",
    parts: [
      :root,
      :label,
      :hidden_input,
      :control
    ]

  alias Corex.Spec.Connect

  alias Corex.FormField

  alias Corex.ValueBinding

  alias Corex.PinInput.Props
  alias Corex.Spec
  alias Phoenix.LiveView.JS

  defp padded_value_list(value_list, count) when is_list(value_list) do
    digits = Enum.map(value_list, &to_string/1)
    missing = max(0, count - length(digits))
    (digits ++ List.duplicate("", missing)) |> Enum.take(count)
  end

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("pin-input", padded_assigns(assigns), props_raw(assigns))
  end

  defp padded_assigns(assigns) do
    value = Map.get(assigns, :value)

    if is_list(value) do
      count = Map.get(assigns, :count)
      Map.put(assigns, :value, padded_value_list(coerce_string_list(value), count))
    else
      assigns
    end
  end

  defp props_raw(assigns) do
    value_list =
      if is_list(Map.get(assigns, :value)),
        do: coerce_string_list(Map.get(assigns, :value)),
        else: []

    count = Map.get(assigns, :count)
    padded = padded_value_list(value_list, count)
    controlled = Map.get(assigns, :controlled, false)

    {value_str, default_value_str} = ValueBinding.list_pair(padded, controlled)

    %{
      "data-value" => value_str,
      "data-default-value" => default_value_str,
      "data-count" => to_string(Map.get(assigns, :count)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-mask" => presence_attr(Map.get(assigns, :mask)),
      "data-otp" => presence_attr(Map.get(assigns, :otp)),
      "data-blur-on-complete" => presence_attr(Map.get(assigns, :blur_on_complete)),
      "data-select-on-focus" => presence_attr(Map.get(assigns, :select_on_focus)),
      "data-name" => Map.get(assigns, :name),
      "data-form" => Map.get(assigns, :form),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-type" => Map.get(assigns, :type),
      "data-placeholder" => Map.get(assigns, :placeholder),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client),
      "data-on-value-complete" => Map.get(assigns, :on_value_complete),
      "data-on-value-complete-client" => Map.get(assigns, :on_value_complete_client)
    }
    |> FormField.put_form_field_attrs(assigns)
  end

  # Apply to the mounted element itself (no :to) so ignore sticks after Zag
  # rewrites the cell id to pin-input:<id>:<index>.
  def ignore_input(_assigns) do
    JS.ignore_attributes(Spec.ignored_attrs("pin-input", "input"))
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("pin-input", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("pin-input", :label, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns)
    })
  end

  @spec hidden_input(map()) :: map()
  def hidden_input(assigns) do
    Connect.part("pin-input", :hidden_input, assigns, %{
      "type" => "text",
      "hidden" => "true",
      "aria-hidden" => "true",
      "autocomplete" => "off",
      "tabindex" => "-1",
      "name" => Map.get(assigns, :name),
      "value" => Map.get(assigns, :value)
    })
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("pin-input", :control, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns)
    })
  end

  @spec input(map()) :: map()
  def input(assigns) do
    Connect.part("pin-input", :input, assigns, %{
      "data-index" => to_string(Map.get(assigns, :index)),
      # Match Zag getInputId (`pin-input:<id>:<index>`) so LV morph keeps the cell.
      "aria-label" => Map.get(assigns, :aria_label),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => orientation(assigns)
    })
  end
end
