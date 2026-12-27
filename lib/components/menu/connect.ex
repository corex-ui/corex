defmodule Corex.Menu.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "menu",
    parts: [
      :trigger,
      :indicator,
      :positioner,
      :content,
      :list,
      :item,
      :item_group_label,
      :item_group,
      root: {"{{id}}:root", ["data-state", "dir", "data-orientation", "id", "data-focus"]}
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.Selectors

  alias Corex.Connect.ItemNav

  alias Corex.Menu.Props
  alias Phoenix.LiveView.JS

  @spec ignore_hook(String.t()) :: JS.t()
  def ignore_hook(id) when is_binary(id) do
    JS.ignore_attributes(["data-loading"], to: Selectors.css_id("#{id}"))
  end

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("menu", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    positioning = Map.get(assigns, :positioning, %Corex.Positioning{})

    base = %{
      "data-close-on-select" => presence_attr(Map.get(assigns, :close_on_select)),
      "data-loop-focus" => presence_attr(Map.get(assigns, :loop_focus)),
      "data-typeahead" => presence_attr(Map.get(assigns, :typeahead)),
      "data-composite" => presence_attr(Map.get(assigns, :composite)),
      "data-default-highlighted-value" => Map.get(assigns, :value),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-aria-label" => Map.get(assigns, :aria_label),
      "data-on-select" => Map.get(assigns, :on_select),
      "data-on-select-client" => Map.get(assigns, :on_select_client),
      "data-redirect" => presence_attr(Map.get(assigns, :redirect)),
      "data-on-open-change" => Map.get(assigns, :on_open_change),
      "data-on-open-change-client" => Map.get(assigns, :on_open_change_client)
    }

    Map.merge(base, Corex.Positioning.to_dataset(positioning))
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("menu", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    Connect.part("menu", :trigger, assigns, %{
      "type" => "button",
      "tabindex" => if(Map.get(assigns, :disabled), do: -1, else: 0),
      "aria-disabled" => if(Map.get(assigns, :disabled), do: "true", else: "false"),
      "aria-haspopup" => "menu",
      "aria-expanded" => "false",
      "aria-controls" => Spec.id("menu", :content, assigns),
      "disabled" => Map.get(assigns, :disabled),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec indicator(map()) :: map()
  def indicator(assigns) do
    Connect.part("menu", :indicator, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec positioner(map()) :: map()
  def positioner(assigns) do
    Connect.part("menu", :positioner, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "hidden" => "true"
    })
  end

  @spec content(map()) :: map()
  def content(assigns) do
    Connect.part("menu", :content, assigns, %{
      "role" => "menu",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "hidden" => "true"
    })
  end

  @spec list(map()) :: map()
  def list(assigns) do
    Connect.part("menu", :list, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "role" => "presentation"
    })
  end

  @spec item(map()) :: map()
  def item(assigns) do
    base =
      Connect.part("menu", :item, assigns, %{
        "data-value" => Map.get(assigns, :value),
        "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
        "disabled" => Map.get(assigns, :disabled),
        "role" => "menuitem",
        "dir" => Map.get(assigns, :dir),
        "data-orientation" => Map.get(assigns, :orientation, "vertical"),
        "data-nested-menu" => Map.get(assigns, :nested_menu_id),
        "data-has-nested" => presence_attr(Map.get(assigns, :has_nested))
      })

    ItemNav.put_item_nav_attrs(base, assigns)
  end

  @spec separator(map()) :: map()
  def separator(assigns) do
    %{
      "data-menu-separator" => Map.get(assigns, :id, ""),
      "role" => "separator",
      "aria-orientation" => "horizontal",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    }
  end

  @spec item_group_label(map()) :: map()
  def item_group_label(assigns) do
    Connect.part("menu", :item_group_label, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec item_group(map()) :: map()
  def item_group(assigns) do
    Connect.part("menu", :item_group, assigns, %{
      "data-id" => Map.get(assigns, :group_id),
      "role" => "group",
      "aria-labelledby" => "#{Map.get(assigns, :id)}:group-label:#{Map.get(assigns, :group_id)}",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec nested_menu(map()) :: map()
  def nested_menu(assigns) do
    %{
      "data-nested" => "menu",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "id" => Spec.id("menu", :nested_menu, assigns)
    }
  end
end
