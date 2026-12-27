defmodule Corex.Tooltip.Connect do
  @moduledoc false
  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "tooltip",
    parts: [
      :positioner,
      :content,
      :arrow,
      :arrow_tip
    ]

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.Selectors

  alias Corex.Tooltip.Props
  alias Phoenix.LiveView.JS

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("tooltip", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    positioning = Map.get(assigns, :positioning, %Corex.Positioning{})

    base = %{
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-on-open-change" => Map.get(assigns, :on_open_change),
      "data-on-open-change-client" => Map.get(assigns, :on_open_change_client),
      "data-close-on-escape" => presence_attr(Map.get(assigns, :close_on_escape)),
      "data-close-on-click" => presence_attr(Map.get(assigns, :close_on_click)),
      "data-close-on-pointer-down" => presence_attr(Map.get(assigns, :close_on_pointer_down)),
      "data-close-on-scroll" => presence_attr(Map.get(assigns, :close_on_scroll)),
      "data-interactive" => presence_attr(Map.get(assigns, :interactive))
    }

    base
    |> maybe_put("data-open-delay", Map.get(assigns, :open_delay))
    |> maybe_put("data-close-delay", Map.get(assigns, :close_delay))
    |> maybe_put("data-on-trigger-value-change", Map.get(assigns, :on_trigger_value_change))
    |> maybe_put(
      "data-on-trigger-value-change-client",
      Map.get(assigns, :on_trigger_value_change_client)
    )
    |> Map.merge(Corex.Positioning.to_dataset(positioning))
  end

  @spec trigger_id(String.t(), String.t() | nil) :: String.t()
  def trigger_id(tooltip_id, nil), do: Spec.id("tooltip", :trigger, %{id: tooltip_id})

  def trigger_id(tooltip_id, value) when is_binary(value),
    do: Spec.id("tooltip", :trigger, %{id: tooltip_id}) <> ":#{value}"

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    value = Map.get(assigns, :value)

    base = %{
      "data-tooltip-trigger" => Map.get(assigns, :id),
      "tabindex" => trigger_tabindex(assigns),
      "data-disabled" => Map.get(assigns, :disabled),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-state" => data_state(Map.get(assigns, :open), "open", "closed"),
      "id" => trigger_id(Map.get(assigns, :id), value)
    }

    base
    |> maybe_put("data-value", value)
    |> then(fn m ->
      case Map.get(assigns, :tag, :button) do
        :span -> m
        _ -> Map.put(m, "type", "button")
      end
    end)
  end

  def ignore_trigger(assigns) do
    value = Map.get(assigns, :value)
    dom_id = Spec.id("tooltip", :trigger, Map.put(assigns, :value, value))

    JS.ignore_attributes(Spec.ignored_attrs("tooltip", "trigger"),
      to: Selectors.css_id(dom_id)
    )
  end

  @spec positioner(map()) :: map()
  def positioner(assigns) do
    Connect.part("tooltip", :positioner, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec content(map()) :: map()
  def content(assigns) do
    closed? = Map.get(assigns, :open) != true

    Connect.part("tooltip", :content, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-state" => data_state(Map.get(assigns, :open), "open", "closed")
    })
    |> then(fn attrs ->
      if closed?, do: Map.put(attrs, "hidden", true), else: attrs
    end)
  end

  @spec arrow(map()) :: map()
  def arrow(assigns) do
    Connect.part("tooltip", :arrow, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  @spec arrow_tip(map()) :: map()
  def arrow_tip(assigns) do
    Connect.part("tooltip", :arrow_tip, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
  end

  defp trigger_tabindex(assigns) do
    cond do
      Map.get(assigns, :disabled) -> -1
      is_integer(Map.get(assigns, :tabindex)) -> Map.get(assigns, :tabindex)
      Map.get(assigns, :focusable, true) == false -> -1
      true -> 0
    end
  end
end
