defmodule Corex.Menu.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "menu",
    parts: [
      root: {"menu:{{id}}:root", ["data-state", "dir", "data-orientation", "id", "data-focus"]},
      trigger: "menu:{{id}}:trigger",
      indicator: "menu:{{id}}:indicator",
      positioner: "menu:{{id}}:popper",
      content: "menu:{{id}}:content",
      list: "menu:{{id}}:list",
      item: "{{id}}:{{value}}",
      item_group_label: "menu:{{id}}:group-label:{{group_id}}",
      item_group: "menu:{{id}}:group:{{group_id}}"
    ]

  alias Corex.Selectors

  alias Corex.Menu.Anatomy.{
    Content,
    Group,
    GroupLabel,
    Indicator,
    Item,
    List,
    Positioner,
    Props,
    Root,
    Trigger
  }

  alias Corex.Connect.ItemNav

  alias Phoenix.LiveView.JS

  @spec ignore_hook(String.t()) :: JS.t()
  def ignore_hook(id) when is_binary(id) do
    JS.ignore_attributes(["data-loading"], to: Selectors.css_id("menu:#{id}"))
  end

  @spec props(Props.t() | map()) :: map()
  def props(assigns) do
    positioning = Map.get(assigns, :positioning, %Corex.Positioning{})

    base = %{
      "id" => assigns.id,
      "data-close-on-select" => presence_attr(assigns.close_on_select),
      "data-loop-focus" => presence_attr(assigns.loop_focus),
      "data-typeahead" => presence_attr(assigns.typeahead),
      "data-composite" => presence_attr(assigns.composite),
      "data-default-highlighted-value" => assigns.value,
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-aria-label" => assigns.aria_label,
      "data-on-select" => assigns.on_select,
      "data-on-select-client" => assigns.on_select_client,
      "data-redirect" => presence_attr(assigns.redirect),
      "data-on-open-change" => assigns.on_open_change,
      "data-on-open-change-client" => assigns.on_open_change_client
    }

    Map.merge(base, Corex.Positioning.to_dataset(positioning))
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    %{
      "data-menu-root" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "menu:#{assigns.id}:root"
    }
  end

  @spec trigger(Trigger.t()) :: map()
  def trigger(assigns) do
    %{
      "data-menu-trigger" => assigns.id,
      "type" => "button",
      "tabindex" => if(assigns.disabled, do: -1, else: 0),
      "aria-disabled" => if(assigns.disabled, do: "true", else: "false"),
      "disabled" => assigns.disabled,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "menu:#{assigns.id}:trigger"
    }
  end

  @spec indicator(Indicator.t()) :: map()
  def indicator(assigns) do
    %{
      "data-menu-indicator" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "menu:#{assigns.id}:indicator"
    }
  end

  @spec positioner(Positioner.t()) :: map()
  def positioner(assigns) do
    %{
      "data-menu-positioner" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "menu:#{assigns.id}:popper",
      "hidden" => "true"
    }
  end

  @spec content(Content.t()) :: map()
  def content(assigns) do
    %{
      "data-menu-content" => assigns.id,
      "role" => "menu",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "menu:#{assigns.id}:content",
      "hidden" => "true"
    }
  end

  @spec list(List.t()) :: map()
  def list(assigns) do
    %{
      "data-menu-list" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "menu:#{assigns.id}:list",
      "role" => "presentation"
    }
  end

  @spec item(Item.t()) :: map()
  def item(assigns) do
    base = %{
      "data-menu-item" => assigns.id,
      "data-value" => assigns.value,
      "data-disabled" => presence_attr(assigns.disabled),
      "disabled" => assigns.disabled,
      "role" => "menuitem",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "#{assigns.id}:#{assigns.value}",
      "data-nested-menu" => assigns.nested_menu_id,
      "data-has-nested" => presence_attr(assigns.has_nested)
    }

    ItemNav.put_item_nav_attrs(base, assigns)
  end

  @spec separator(Root.t()) :: map()
  def separator(assigns) do
    %{
      "data-menu-separator" => Map.get(assigns, :id, ""),
      "role" => "separator",
      "aria-orientation" => "horizontal",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    }
  end

  @spec item_group_label(GroupLabel.t()) :: map()
  def item_group_label(assigns) do
    %{
      "data-menu-item-group-label" => assigns.id,
      "id" => "menu:#{assigns.id}:group-label:#{assigns.group_id}",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    }
  end

  @spec item_group(Group.t()) :: map()
  def item_group(assigns) do
    %{
      "data-menu-item-group" => assigns.id,
      "data-id" => assigns.group_id,
      "id" => "menu:#{assigns.id}:group:#{assigns.group_id}",
      "role" => "group",
      "aria-labelledby" => "menu:#{assigns.id}:group-label:#{assigns.group_id}",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    }
  end

  @spec nested_menu(Root.t()) :: map()
  def nested_menu(assigns) do
    %{
      "data-nested" => "menu",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => "menu:#{assigns.id}"
    }
  end
end
