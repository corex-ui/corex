defmodule Corex.Tabs.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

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

  alias Corex.Tabs.Anatomy.{Content, Indicator, List, Props, Root, Trigger}

  @spec props(Props.t()) :: map()
  def props(assigns) do
    %{
      "id" => assigns.id,
      "data-default-value" =>
        if assigns.controlled do
          nil
        else
          assigns.value
        end,
      "data-value" =>
        if assigns.controlled do
          assigns.value
        else
          nil
        end,
      "data-controlled" => presence_attr(assigns.controlled),
      "data-orientation" => assigns.orientation,
      "data-on-value-change" => assigns.on_value_change,
      "data-on-value-change-client" => assigns.on_value_change_client,
      "data-on-focus-change" => assigns.on_focus_change,
      "data-on-focus-change-client" => assigns.on_focus_change_client
    }
    |> put_data_dir_attr(assigns.dir)
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    %{
      "data-tabs-root" => assigns.id,
      "data-orientation" => assigns.orientation,
      "id" => Spec.id("tabs", :root, assigns)
    }
    |> put_dir_attr(assigns.dir)
  end

  @spec list(List.t()) :: map()
  def list(assigns) do
    %{
      "data-tabs-list" => assigns.id,
      "role" => "tablist",
      "data-orientation" => assigns.orientation,
      "id" => Spec.id("tabs", :list, assigns)
    }
    |> put_dir_attr(assigns.dir)
  end

  @spec trigger(Trigger.t()) :: map()
  def trigger(assigns) do
    expanded = assigns.value in assigns.values

    %{
      "data-tabs-trigger" => assigns.id,
      "data-value" => assigns.value,
      "type" => "button",
      "tabindex" => if(assigns.disabled, do: -1, else: 0),
      "aria-expanded" => if(expanded, do: "true", else: "false"),
      "aria-selected" => if(expanded, do: "true", else: "false"),
      "aria-disabled" => if(assigns.disabled, do: "true", else: "false"),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-selected" => presence_attr(expanded),
      "disabled" => assigns.disabled,
      "data-orientation" => assigns.orientation,
      "id" => Spec.id("tabs", :trigger, assigns),
      "data-controls" => Spec.id("tabs", :content, assigns),
      "aria-controls" => Spec.id("tabs", :content, assigns),
      "data-ownedby" => Spec.id("tabs", :list, assigns),
      "role" => "tab"
    }
    |> put_dir_attr(assigns.dir)
  end

  @spec indicator(Indicator.t()) :: map()
  def indicator(assigns) do
    data_state = if assigns.values != [], do: "open", else: "closed"

    %{
      "data-tabs-indicator" => assigns.id,
      "aria-hidden" => true,
      "data-state" => data_state,
      "data-disabled" => false,
      "data-orientation" => assigns.orientation,
      "id" => Spec.id("tabs", :indicator, assigns)
    }
    |> put_dir_attr(assigns.dir)
  end

  @spec content(Content.t()) :: map()
  def content(assigns) do
    expanded = assigns.value in assigns.values
    data_state = if expanded, do: "open", else: "closed"

    %{
      "data-tabs-content" => assigns.id,
      "role" => "tabpanel",
      "data-value" => assigns.value,
      "data-state" => data_state,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-orientation" => assigns.orientation,
      "aria-labelledby" => Spec.id("tabs", :trigger, assigns),
      "hidden" => !expanded,
      "id" => Spec.id("tabs", :content, assigns)
    }
    |> put_dir_attr(assigns.dir)
  end
end
