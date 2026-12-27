defmodule Corex.RadioGroup.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "radio-group",
    parts: [
      :root,
      :label,
      :item,
      :item_text,
      :item_control,
      :hidden_input,
      indicator: {"{{id}}:indicator", ["data-orientation", "dir", "id", "hidden", "data-focus"]},
      item_hidden_input:
        {"{{id}}:radio-input:{{value}}",
         [
           "checked",
           "disabled",
           "data-value",
           "data-disabled",
           "data-invalid",
           "data-orientation",
           "dir",
           "id",
           "aria-checked",
           "data-focus",
           "data-focus-visible",
           "data-state",
           "tabindex"
         ]}
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.FormField
  alias Corex.RadioGroup.Props

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("radio-group", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    form_field = Map.get(assigns, :form_field, false)
    controlled = Map.get(assigns, :controlled, false)
    value_dataset = FormField.dataset_default_string(Map.get(assigns, :value))

    default_value_str =
      if form_field do
        value_dataset
      else
        Map.get(assigns, :value)
      end

    {value_str, default_value_str} =
      if controlled do
        Corex.ValueBinding.controlled_string_value(true, Map.get(assigns, :value))
      else
        {nil, default_value_str}
      end

    %{
      "data-value" => value_str,
      "data-default-value" => default_value_str,
      "data-name" => Map.get(assigns, :name),
      "data-form" => Map.get(assigns, :form),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-required" => presence_attr(Map.get(assigns, :required)),
      "data-readonly" => presence_attr(Map.get(assigns, :read_only)),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client)
    }
    |> FormField.put_form_field_attrs(assigns)
  end

  @spec root(map()) :: map()
  def root(assigns) do
    base =
      Connect.part("radio-group", :root, assigns, %{
        "role" => "radiogroup",
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "vertical"),
        "style" => "position:relative;",
        "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
      })

    if Map.get(assigns, :has_label) do
      Map.put(base, "aria-labelledby", Spec.id("radio-group", :label, assigns))
    else
      base
    end
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("radio-group", :label, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec indicator(map()) :: map()
  def indicator(assigns) do
    Connect.part("radio-group", :indicator, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "hidden" => "",
      "style" =>
        "position:absolute;width:0;height:0;overflow:hidden;clip:rect(0,0,0,0);margin:-1px;padding:0;border:0;"
    })
  end

  @spec item(map()) :: map()
  def item(assigns) do
    Connect.part("radio-group", :item, assigns, %{
      "data-value" => Map.get(assigns, :value),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "data-state" => if(Map.get(assigns, :checked), do: "checked", else: "unchecked"),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item_text(map()) :: map()
  def item_text(assigns) do
    Connect.part("radio-group", :item_text, assigns, %{
      "data-value" => Map.get(assigns, :value),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item_control(map()) :: map()
  def item_control(assigns) do
    Connect.part("radio-group", :item_control, assigns, %{
      "aria-hidden" => "true",
      "data-value" => Map.get(assigns, :value),
      "data-state" => if(Map.get(assigns, :checked), do: "checked", else: "unchecked"),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item_hidden_input(map()) :: map()
  def item_hidden_input(assigns) do
    Connect.part("radio-group", :hidden_input, assigns, %{
      "type" => "radio",
      "form" => Map.get(assigns, :form),
      "value" => Map.get(assigns, :value),
      "checked" => presence_attr(Map.get(assigns, :checked)),
      "disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-value" => Map.get(assigns, :value),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-invalid" => presence_attr(Map.get(assigns, :invalid)),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "style" => visually_hidden_style()
    })
    |> maybe_put("name", Map.get(assigns, :name))
  end
end
