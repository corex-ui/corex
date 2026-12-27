defmodule Corex.Tabs.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "tabs",
    parts: [
      :root,
      :list,
      :trigger,
      :indicator,
      :content
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect
  alias Corex.Tabs.Props

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("tabs", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    %{
      "data-default-value" =>
        if Map.get(assigns, :controlled) do
          nil
        else
          Map.get(assigns, :value)
        end,
      "data-value" =>
        if Map.get(assigns, :controlled) do
          Map.get(assigns, :value)
        else
          nil
        end,
      "data-orientation" => Map.get(assigns, :orientation),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client),
      "data-on-focus-change" => Map.get(assigns, :on_focus_change),
      "data-on-focus-change-client" => Map.get(assigns, :on_focus_change_client)
    }
    |> put_data_dir_attr(Map.get(assigns, :dir))
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("tabs", :root, assigns, %{
      "data-orientation" => Map.get(assigns, :orientation)
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec list(map()) :: map()
  def list(assigns) do
    Connect.part("tabs", :list, assigns, %{
      "role" => "tablist",
      "data-orientation" => Map.get(assigns, :orientation)
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    expanded = Map.get(assigns, :value) in Map.get(assigns, :values)

    Connect.part("tabs", :trigger, assigns, %{
      "data-value" => Map.get(assigns, :value),
      "type" => "button",
      "tabindex" => if(Map.get(assigns, :disabled), do: -1, else: 0),
      "aria-expanded" => if(expanded, do: "true", else: "false"),
      "aria-selected" => if(expanded, do: "true", else: "false"),
      "aria-disabled" => if(Map.get(assigns, :disabled), do: "true", else: "false"),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-selected" => presence_attr(expanded),
      "disabled" => Map.get(assigns, :disabled),
      "data-orientation" => Map.get(assigns, :orientation),
      "data-controls" => Spec.id("tabs", :content, assigns),
      "aria-controls" => Spec.id("tabs", :content, assigns),
      "data-ownedby" => Spec.id("tabs", :list, assigns),
      "role" => "tab"
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec indicator(map()) :: map()
  def indicator(assigns) do
    data_state = if Map.get(assigns, :values) != [], do: "open", else: "closed"

    Connect.part("tabs", :indicator, assigns, %{
      "aria-hidden" => true,
      "data-state" => data_state,
      "data-disabled" => false,
      "data-orientation" => Map.get(assigns, :orientation)
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec content(map()) :: map()
  def content(assigns) do
    expanded = Map.get(assigns, :value) in Map.get(assigns, :values)
    data_state = if expanded, do: "open", else: "closed"

    Connect.part("tabs", :content, assigns, %{
      "role" => "tabpanel",
      "data-value" => Map.get(assigns, :value),
      "data-state" => data_state,
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-orientation" => Map.get(assigns, :orientation),
      "aria-labelledby" => Spec.id("tabs", :trigger, assigns),
      "hidden" => !expanded
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end
end
