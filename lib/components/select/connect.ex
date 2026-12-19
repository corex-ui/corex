defmodule Corex.Select.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  alias Corex.Selectors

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

  alias Phoenix.LiveView.JS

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

  def ignore_root(assigns) do
    JS.ignore_attributes(Root.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}")
    )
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

  def ignore_label(assigns) do
    JS.ignore_attributes(Label.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:label")
    )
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

  def ignore_control(assigns) do
    JS.ignore_attributes(Control.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:control")
    )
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

  def ignore_trigger(assigns) do
    JS.ignore_attributes(Trigger.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:trigger")
    )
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

  def ignore_positioner(assigns) do
    JS.ignore_attributes(Positioner.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:positioner")
    )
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

  def ignore_list(assigns) do
    JS.ignore_attributes(List.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:list")
    )
  end

  def ignore_content(assigns) do
    JS.ignore_attributes(Content.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:content")
    )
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

  def ignore_hidden_select(assigns) do
    JS.ignore_attributes(HiddenSelect.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:hidden-select")
    )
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

  def ignore_value_input(assigns) do
    JS.ignore_attributes(ValueInput.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:value-input")
    )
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

  def ignore_item_group(assigns) do
    JS.ignore_attributes(ItemGroup.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:item-group:#{assigns.group_id}")
    )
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

  def ignore_item_group_label(assigns) do
    JS.ignore_attributes(ItemGroupLabel.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:item-group-label:#{assigns.group_id}")
    )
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

  def ignore_item(assigns) do
    JS.ignore_attributes(Item.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:item:#{assigns.value}")
    )
  end

  @spec item_text(ItemText.t()) :: map()
  def item_text(assigns) do
    %{
      "data-select-item-text" => assigns.id,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "select:#{assigns.id}:item-text:#{assigns.value}"
    }
  end

  def ignore_item_text(assigns) do
    JS.ignore_attributes(ItemText.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:item-text:#{assigns.value}")
    )
  end

  @spec item_indicator(ItemIndicator.t()) :: map()
  def item_indicator(assigns) do
    %{
      "data-select-item-indicator" => assigns.id,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "select:#{assigns.id}:item-indicator:#{assigns.value}"
    }
  end

  def ignore_item_indicator(assigns) do
    JS.ignore_attributes(ItemIndicator.ignored_attrs(),
      to: Selectors.css_id("select:#{assigns.id}:item-indicator:#{assigns.value}")
    )
  end
end
