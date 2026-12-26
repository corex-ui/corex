defmodule Corex.Collapsible.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "collapsible",
    parts: [
      :root,
      :trigger,
      :content,
      closed_part: {"{{id}}:closed", ["aria-hidden", "dir", "id", "data-disabled"]},
      opened_part: {"{{id}}:opened", ["aria-hidden", "dir", "id", "data-disabled"]}
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  @spec props(map()) :: map()
  def props(assigns) do
    %{
      "id" => Map.get(assigns, :id),
      "data-default-open" =>
        default_presence_attr(Map.get(assigns, :controlled), Map.get(assigns, :open)),
      "data-open" => presence_attr(Map.get(assigns, :controlled), Map.get(assigns, :open)),
      "data-controlled" => presence_attr(Map.get(assigns, :controlled)),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-on-open-change" => Map.get(assigns, :on_open_change),
      "data-on-open-change-client" => Map.get(assigns, :on_open_change_client)
    }
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("collapsible", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-state" => data_state(Map.get(assigns, :open), "open", "closed")
    })
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    Connect.part("collapsible", :trigger, assigns, %{
      "type" => "button",
      "tabindex" => if(Map.get(assigns, :disabled), do: -1, else: 0),
      "aria-expanded" => if(Map.get(assigns, :open), do: "true", else: "false"),
      "aria-disabled" => if(Map.get(assigns, :disabled), do: "true", else: "false"),
      "data-disabled" => Map.get(assigns, :disabled),
      "disabled" => Map.get(assigns, :disabled),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-state" => data_state(Map.get(assigns, :open), "open", "closed"),
      "data-controls" => Spec.id("collapsible", :content, assigns),
      "aria-controls" => Spec.id("collapsible", :content, assigns)
    })
  end

  @spec content(map()) :: map()
  def content(assigns) do
    Connect.part("collapsible", :content, assigns, %{
      "data-collapsible" => "",
      "tabindex" => "0",
      "data-state" => data_state(Map.get(assigns, :open), "open", "closed"),
      "data-disabled" => Map.get(assigns, :disabled),
      "hidden" => !Map.get(assigns, :open),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "aria-labelledby" => Spec.id("collapsible", :trigger, assigns),
      "style" => content_style()
    })
  end

  defp content_style do
    "--height: 0px; --width: 0px; --collapsed-height: 0px; --collapsed-width: 0px"
  end

  @spec closed_part(map()) :: map()
  def closed_part(assigns) do
    %{
      "data-collapsible-closed" => Map.get(assigns, :id),
      "aria-hidden" => true,
      "id" => "#{Map.get(assigns, :id)}:closed",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-disabled" => Map.get(assigns, :disabled)
    }
  end

  @spec opened_part(map()) :: map()
  def opened_part(assigns) do
    %{
      "data-collapsible-opened" => Map.get(assigns, :id),
      "aria-hidden" => true,
      "id" => "#{Map.get(assigns, :id)}:opened",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-disabled" => Map.get(assigns, :disabled)
    }
  end
end
