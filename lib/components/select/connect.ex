defmodule Corex.Select.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "select",
    parts: [
      root: "select:{{id}}",
      label: "select:{{id}}:label",
      control: "select:{{id}}:control",
      trigger: "select:{{id}}:trigger",
      positioner: "select:{{id}}:positioner",
      list: "select:{{id}}:list",
      content: "select:{{id}}:content",
      hidden_select:
        {"select:{{id}}:hidden-select",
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
        {"select:{{id}}:value-input",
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
      item_group: "select:{{id}}:item-group:{{group_id}}",
      item_group_label: "select:{{id}}:item-group-label:{{group_id}}",
      item: "select:{{id}}:item:{{value}}",
      item_text: "select:{{id}}:item-text:{{value}}",
      item_indicator: "select:{{id}}:item-indicator:{{value}}"
    ]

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
      "id" => "select:#{assigns.id}",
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
      "id" => "select:#{assigns.id}:label",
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
      "id" => "select:#{assigns.id}:control",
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
      "id" => "select:#{assigns.id}:trigger",
      "type" => "button",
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
      "id" => "select:#{assigns.id}:positioner"
    }
  end

  @spec content(Content.t()) :: map()
  def content(assigns) do
    orientation = Map.get(assigns, :orientation, "vertical")

    %{
      "data-select-content" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => orientation,
      "id" => "select:#{assigns.id}:content",
      "hidden" => "true"
    }
  end

  @spec list(List.t()) :: map()
  def list(assigns) do
    %{
      "data-select-list" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "select:#{assigns.id}:list",
      "role" => "listbox",
      "aria-labelledby" => "select:#{assigns.id}:label",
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
      "id" => "select:#{assigns.id}:hidden-select",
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
      "id" => "select:#{assigns.id}:value-input"
    }
  end

  @spec item_group(ItemGroup.t()) :: map()
  def item_group(assigns) do
    %{
      "data-select-item-group" => assigns.id,
      "data-id" => assigns.group_id,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "select:#{assigns.id}:item-group:#{assigns.group_id}"
    }
  end

  @spec item_group_label(ItemGroupLabel.t()) :: map()
  def item_group_label(assigns) do
    %{
      "data-select-item-group-label" => assigns.id,
      "data-id" => assigns.group_id,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "select:#{assigns.id}:item-group-label:#{assigns.group_id}"
    }
  end

  @spec item(Item.t()) :: map()
  def item(assigns) do
    base = %{
      "data-select-item" => assigns.id,
      "data-value" => assigns.value,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "select:#{assigns.id}:item:#{assigns.value}"
    }

    ItemNav.put_item_nav_attrs(base, assigns)
  end

  @spec item_text(ItemText.t()) :: map()
  def item_text(assigns) do
    %{
      "data-select-item-text" => assigns.id,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "select:#{assigns.id}:item-text:#{assigns.value}"
    }
  end

  @spec item_indicator(ItemIndicator.t()) :: map()
  def item_indicator(assigns) do
    %{
      "data-select-item-indicator" => assigns.id,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "select:#{assigns.id}:item-indicator:#{assigns.value}"
    }
  end
end
