defmodule Corex.RadioGroup.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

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

  alias Corex.FormField

  alias Corex.RadioGroup.Anatomy.{
    Indicator,
    Item,
    ItemControl,
    ItemHiddenInput,
    ItemText,
    Label,
    Props,
    Root,
    ValueInput
  }

  @spec props(Props.t()) :: map()
  def props(assigns) do
    form_field = Map.get(assigns, :form_field, false)
    controlled = Map.get(assigns, :controlled, false)
    value_dataset = FormField.dataset_default_string(assigns.value)

    default_value_str =
      if form_field do
        value_dataset
      else
        assigns.value
      end

    {value_str, default_value_str} =
      if controlled do
        Corex.ValueBinding.controlled_string_value(true, assigns.value)
      else
        {nil, default_value_str}
      end

    %{
      "id" => assigns.id,
      "data-value" => value_str,
      "data-default-value" => default_value_str,
      "data-controlled" => presence_attr(controlled),
      "data-name" => assigns.name,
      "data-form" => assigns.form,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid),
      "data-required" => presence_attr(assigns.required),
      "data-readonly" => presence_attr(assigns.read_only),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-on-value-change" => assigns.on_value_change,
      "data-on-value-change-client" => assigns.on_value_change_client
    }
    |> FormField.put_form_field_attrs(assigns)
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    base = %{
      "data-radio-group-root" => assigns.id,
      "role" => "radiogroup",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("radio-group", :root, assigns),
      "style" => "position:relative;",
      "data-readonly" => presence_attr(Map.get(assigns, :read_only, false))
    }

    if assigns.has_label do
      Map.put(base, "aria-labelledby", Spec.id("radio-group", :label, assigns))
    else
      base
    end
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    %{
      "data-radio-group-label" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("radio-group", :label, assigns)
    }
  end

  @spec indicator(Indicator.t()) :: map()
  def indicator(assigns) do
    %{
      "data-radio-group-indicator" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("radio-group", :indicator, assigns),
      "hidden" => "",
      "style" =>
        "position:absolute;width:0;height:0;overflow:hidden;clip:rect(0,0,0,0);margin:-1px;padding:0;border:0;"
    }
  end

  @spec item(Item.t()) :: map()
  def item(assigns) do
    %{
      "data-radio-group-item" => assigns.id,
      "data-value" => assigns.value,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid),
      "data-state" => if(assigns.checked, do: "checked", else: "unchecked"),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("radio-group", :item, assigns)
    }
  end

  @spec item_text(ItemText.t()) :: map()
  def item_text(assigns) do
    %{
      "data-radio-group-item-text" => assigns.id,
      "data-value" => assigns.value,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("radio-group", :item_text, assigns)
    }
  end

  @spec item_control(ItemControl.t()) :: map()
  def item_control(assigns) do
    %{
      "data-radio-group-item-control" => assigns.id,
      "aria-hidden" => "true",
      "data-value" => assigns.value,
      "data-state" => if(assigns.checked, do: "checked", else: "unchecked"),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("radio-group", :item_control, assigns)
    }
  end

  @spec hidden_input(ValueInput.t()) :: map()
  def hidden_input(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    %{
      "type" => "text",
      "hidden" => "true",
      "aria-hidden" => "true",
      "autocomplete" => "off",
      "tabindex" => "-1",
      "data-radio-group-value-input" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => orientation,
      "id" => "#{assigns.id}:value-input"
    }
  end

  @spec item_hidden_input(ItemHiddenInput.t()) :: map()
  def item_hidden_input(assigns) do
    %{
      "data-radio-group-hidden-input" => assigns.id,
      "type" => "radio",
      "form" => assigns.form,
      "value" => assigns.value,
      "checked" => presence_attr(assigns.checked),
      "disabled" => presence_attr(assigns.disabled),
      "data-value" => assigns.value,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("radio-group", :hidden_input, assigns),
      "style" => visually_hidden_style()
    }
    |> maybe_put("name", assigns.name)
  end
end
