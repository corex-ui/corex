defmodule Corex.Select.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "select",
    parts: [
      :root,
      :label,
      :control,
      :trigger,
      :positioner,
      :list,
      :content,
      hidden_select:
        {"{{id}}:select",
         [
           "data-orientation",
           "dir",
           "id",
           "multiple",
           "name",
           "form",
           "aria-hidden",
           "tabindex",
           "disabled",
           "data-state",
           "data-focus",
           "data-focus-visible"
         ]},
      value_input:
        {"{{id}}:value-input",
         [
           "id",
           "data-orientation",
           "dir",
           "name",
           "form",
           "value",
           "type",
           "hidden",
           "aria-hidden",
           "autocomplete",
           "tabindex",
           "data-focus",
           "data-focus-visible"
         ]},
      item_group: "{{id}}:optgroup:{{group_id}}",
      item_group_label: "{{id}}:optgroup-label:{{group_id}}",
      item: "{{id}}:option:{{value}}",
      item_text: "{{id}}:item-text:{{value}}",
      item_indicator: "{{id}}:item-indicator:{{value}}"
    ]

  alias Corex.Spec

  alias Corex.Select.Anatomy.{
    Content,
    Control,
    HiddenSelect,
    Item,
    ItemGroup,
    ItemGroupLabel,
    ItemIndicator,
    ItemText,
    Label,
    List,
    Positioner,
    Props,
    Root,
    Trigger,
    ValueInput
  }

  alias Corex.Connect.ItemNav

  alias Corex.FormField

  alias Corex.ValueBinding

  @spec props(Props.t()) :: map()
  def props(assigns) do
    vlist = assigns.value || []
    controlled = Map.get(assigns, :controlled, false)

    {value_str, default_value_str} = ValueBinding.list_pair(vlist, controlled)

    items_json =
      Map.get(assigns, :items_json) || Corex.Dataset.encode_json(assigns.items || [])

    base = %{
      "id" => assigns.id,
      "data-items" => items_json,
      "data-controlled" => presence_attr(controlled),
      "data-value" => value_str,
      "data-default-value" => default_value_str,
      "data-placeholder" => assigns.placeholder || "",
      "data-disabled" => presence_attr(assigns.disabled),
      "data-close-on-select" => presence_attr(assigns.close_on_select),
      "data-loop-focus" => presence_attr(assigns.loop_focus),
      "data-multiple" => presence_attr(assigns.multiple),
      "data-invalid" => presence_attr(assigns.invalid),
      "data-name" => assigns.name,
      "data-form" => assigns.form,
      "data-readonly" => presence_attr(assigns.read_only),
      "data-required" => presence_attr(assigns.required),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    }

    base
    |> Map.merge(Corex.Positioning.to_dataset(assigns.positioning))
    |> merge_optional_select_props(assigns)
    |> put_data_dir_attr(assigns.dir)
    |> FormField.put_form_field_attrs(assigns)
  end

  defp merge_optional_select_props(base, assigns) do
    base
    |> maybe_put("data-on-value-change", assigns.on_value_change)
    |> maybe_put("data-on-value-change-client", assigns.on_value_change_client)
    |> maybe_put("data-redirect", presence_attr(assigns.redirect))
    |> maybe_put("data-deselectable", presence_attr(Map.get(assigns, :deselectable)))
    |> maybe_put("data-hidden-select-name", Map.get(assigns, :hidden_select_name))
    |> maybe_put(
      "data-update-trigger",
      if(Map.get(assigns, :update_trigger, true), do: nil, else: "false")
    )
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")
    dir = Map.get(assigns, :dir)

    %{
      "data-select-root" => assigns.id,
      "data-orientation" => orientation,
      "id" => Spec.id("select", :root, assigns),
      "data-invalid" => presence_attr(assigns.invalid),
      "data-readonly" => presence_attr(assigns.read_only)
    }
    |> put_dir_attr(dir)
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    %{
      "data-select-label" => assigns.id,
      "data-orientation" => orientation,
      "dir" => assigns.dir,
      "id" => Spec.id("select", :label, assigns),
      "data-required" => presence_attr(assigns.required),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid),
      "data-readonly" => presence_attr(assigns.read_only)
    }
  end

  @spec control(Control.t()) :: map()
  def control(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    %{
      "data-select-control" => assigns.id,
      "data-orientation" => orientation,
      "dir" => assigns.dir,
      "id" => Spec.id("select", :control, assigns),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid)
    }
  end

  @spec trigger(Trigger.t()) :: map()
  def trigger(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    %{
      "data-select-trigger" => assigns.id,
      "data-orientation" => orientation,
      "dir" => assigns.dir,
      "id" => Spec.id("select", :trigger, assigns),
      "type" => "button",
      "role" => "combobox",
      "aria-haspopup" => "listbox",
      "aria-expanded" => "false",
      "aria-controls" =>
        "#{Spec.id("select", :list, assigns)} #{Spec.id("select", :content, assigns)}",
      "data-disabled" => presence_attr(assigns.disabled),
      "data-invalid" => presence_attr(assigns.invalid)
    }
  end

  @spec positioner(Positioner.t()) :: map()
  def positioner(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    %{
      "data-select-positioner" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => orientation,
      "style" =>
        "position:fixed;isolation:isolate;width:var(--reference-width);pointer-events:none;top:0px;left:0px;transform:translate3d(0, -100vh, 0);z-index:var(--z-index);",
      "id" => Spec.id("select", :positioner, assigns)
    }
  end

  @spec content(Content.t()) :: map()
  def content(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    %{
      "data-select-content" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => orientation,
      "id" => Spec.id("select", :content, assigns),
      "hidden" => "true"
    }
  end

  @spec list(List.t()) :: map()
  def list(assigns) do
    %{
      "data-select-list" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("select", :list, assigns),
      "role" => "listbox",
      "aria-labelledby" => "#{assigns.id}:label",
      "tabindex" => 0
    }
  end

  @spec hidden_select(HiddenSelect.t()) :: map()
  def hidden_select(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    %{
      "data-select-hidden-select" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => orientation,
      "id" => Spec.id("select", :hidden_select, assigns),
      "aria-hidden" => "true",
      "tabindex" => -1,
      "style" => visually_hidden_style()
    }
  end

  @spec value_input(ValueInput.t()) :: map()
  def value_input(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    %{
      "type" => "text",
      "hidden" => "true",
      "aria-hidden" => "true",
      "autocomplete" => "off",
      "tabindex" => "-1",
      "data-select-value-input" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => orientation,
      "id" => Spec.id("select", :value_input, assigns)
    }
  end

  @spec item_group(ItemGroup.t()) :: map()
  def item_group(assigns) do
    %{
      "data-select-item-group" => assigns.id,
      "data-id" => assigns.group_id,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("select", :item_group, assigns)
    }
  end

  @spec item_group_label(ItemGroupLabel.t()) :: map()
  def item_group_label(assigns) do
    %{
      "data-select-item-group-label" => assigns.id,
      "data-id" => assigns.group_id,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("select", :item_group_label, assigns)
    }
  end

  @spec item(Item.t()) :: map()
  def item(assigns) do
    base = %{
      "data-select-item" => assigns.id,
      "data-value" => assigns.value,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("select", :item, assigns)
    }

    ItemNav.put_item_nav_attrs(base, assigns)
  end

  @spec item_text(ItemText.t()) :: map()
  def item_text(assigns) do
    %{
      "data-select-item-text" => assigns.id,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("select", :item_text, assigns)
    }
  end

  @spec item_indicator(ItemIndicator.t()) :: map()
  def item_indicator(assigns) do
    %{
      "data-select-item-indicator" => assigns.id,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("select", :item_indicator, assigns)
    }
  end
end
