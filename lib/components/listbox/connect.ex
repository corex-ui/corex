defmodule Corex.Listbox.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, [:connect, :api]

  use Corex.Spec.Ignore,
    scope: "listbox",
    parts: [
      :root,
      :label,
      :content,
      :list,
      :item_group,
      :item_group_label,
      :item
    ]

  alias Corex.Spec

  alias Corex.Selectors

  alias Corex.Listbox.Anatomy.{
    Content,
    Item,
    ItemGroup,
    ItemGroupLabel,
    ItemIndicator,
    ItemText,
    Label,
    List,
    Props,
    Root
  }

  alias Corex.Connect.ItemNav

  alias Phoenix.LiveView.JS

  alias Corex.ValueBinding

  @spec props(Props.t()) :: map()
  def props(assigns) do
    vlist = (assigns.value || []) |> coerce_string_list()
    {value_str, default_value_str} = ValueBinding.list_pair(vlist, assigns.controlled)

    items_json =
      Map.get(assigns, :items_json) || Corex.Dataset.encode_json(assigns.items)

    %{
      "id" => assigns.id,
      "data-items" => items_json,
      "data-value" => value_str,
      "data-default-value" => default_value_str,
      "data-controlled" => presence_attr(assigns.controlled),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-loop-focus" => presence_attr(assigns.loop_focus),
      "data-selection-mode" => assigns.selection_mode,
      "data-select-on-highlight" => presence_attr(assigns.select_on_highlight),
      "data-deselectable" => presence_attr(assigns.deselectable),
      "data-typeahead" => presence_attr(assigns.typeahead),
      "data-on-value-change" => assigns.on_value_change,
      "data-on-value-change-client" => assigns.on_value_change_client,
      "data-redirect" => presence_attr(assigns.redirect)
    }
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    %{
      "data-listbox-root" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("listbox", :root, assigns)
    }
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    %{
      "data-listbox-label" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("listbox", :label, assigns)
    }
  end

  @spec content(Content.t()) :: map()
  def content(assigns) do
    %{
      "data-listbox-content" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("listbox", :content, assigns)
    }
  end

  @spec list(List.t()) :: map()
  def list(assigns) do
    %{
      "data-listbox-list" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("listbox", :list, assigns),
      "role" => "listbox",
      "tabindex" => 0
    }
  end

  @spec item_group(ItemGroup.t()) :: map()
  def item_group(assigns) do
    %{
      "data-listbox-item-group" => assigns.id,
      "data-id" => assigns.group_id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("listbox", :item_group, assigns)
    }
  end

  @spec item_group_label(ItemGroupLabel.t()) :: map()
  def item_group_label(assigns) do
    %{
      "data-listbox-item-group-label" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("listbox", :item_group_label, assigns)
    }
  end

  @spec item(Item.t()) :: map()
  def item(assigns) do
    selected = Map.get(assigns, :selected, false)

    base = %{
      "data-listbox-item" => assigns.id,
      "data-value" => assigns.value,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("listbox", :item, assigns),
      "role" => "option",
      "aria-selected" => if(selected, do: "true", else: "false")
    }

    ItemNav.put_item_nav_attrs(base, assigns)
  end

  defp item_value(item) when is_map(item) do
    item
    |> Map.new(fn {k, v} -> {to_string(k), v} end)
    |> then(fn m -> Map.get(m, "value") || "" end)
  end

  @spec item_text(ItemText.t()) :: map()
  def item_text(assigns) do
    val = item_value(assigns.item)

    %{
      "data-listbox-item-text" => assigns.id,
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("listbox", :item_text, Map.put(assigns, :value, val))
    }
  end

  def ignore_item_text(assigns) do
    val = item_value(assigns.item)

    JS.ignore_attributes(Corex.Spec.ignored_attrs("listbox", "itemText"),
      to: Selectors.css_id(Spec.id("listbox", :item_text, Map.put(assigns, :value, val)))
    )
  end

  @spec item_indicator(ItemIndicator.t()) :: map()
  def item_indicator(assigns) do
    val = item_value(assigns.item)

    %{
      "data-listbox-item-indicator" => assigns.id,
      "id" => Spec.id("listbox", :item_indicator, Map.put(assigns, :value, val))
    }
  end

  def ignore_item_indicator(assigns) do
    val = item_value(assigns.item)

    JS.ignore_attributes(Corex.Spec.ignored_attrs("listbox", "itemIndicator"),
      to: Selectors.css_id(Spec.id("listbox", :item_indicator, Map.put(assigns, :value, val)))
    )
  end
end
