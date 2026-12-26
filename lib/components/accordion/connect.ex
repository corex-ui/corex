defmodule Corex.Accordion.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, [:connect, :api]

  use Corex.Spec.Ignore,
    scope: "accordion",
    parts: [
      root: "{{id}}:root",
      item: "{{id}}:item:{{value}}",
      item_header: "{{id}}:header:{{value}}",
      item_trigger: "{{id}}:trigger:{{value}}",
      item_content: "{{id}}:content:{{value}}",
      item_indicator: "{{id}}:indicator:{{value}}"
    ]

  alias Corex.Accordion.Anatomy.{Item, Props, Root}

  alias Corex.Animation.Height

  alias Corex.Spec.Connect

  alias Corex.ValueBinding

  @spec props(Props.t()) :: map()
  def props(assigns) do
    vlist = (assigns.value || []) |> coerce_string_list()
    {value_str, default_value_str} = ValueBinding.list_pair(vlist, assigns.controlled)

    base = %{
      "data-collapsible" => presence_attr(assigns.collapsible),
      "data-default-value" => default_value_str,
      "data-value" => value_str,
      "data-controlled" => presence_attr(assigns.controlled),
      "data-multiple" => presence_attr(assigns.multiple),
      "data-orientation" => assigns.orientation,
      "data-on-value-change" => assigns.on_value_change,
      "data-on-value-change-client" => assigns.on_value_change_client,
      "data-on-focus-change" => assigns.on_focus_change,
      "data-on-focus-change-client" => assigns.on_focus_change_client,
      "data-animation" => assigns.animation
    }

    merged =
      if assigns.animation == "js" do
        Map.merge(base, Height.to_dataset(assigns.animation_options))
      else
        base
      end

    put_data_dir_attr(merged, assigns.dir)
  end

  defp root_id(id), do: "#{id}:root"
  defp item_id(id, value), do: "#{id}:item:#{value}"
  defp header_id(id, value), do: "#{id}:header:#{value}"
  defp content_id(id, value), do: "#{id}:content:#{value}"
  defp trigger_id(id, value), do: "#{id}:trigger:#{value}"
  defp indicator_id(id, value), do: "#{id}:indicator:#{value}"

  @spec root(Root.t()) :: map()
  def root(assigns) do
    Connect.part("accordion", :root, assigns.id, %{
      "data-orientation" => assigns.orientation,
      "id" => root_id(assigns.id)
    })
    |> put_dir_attr(assigns.dir)
  end

  @spec item_header(Item.t()) :: map()
  def item_header(assigns) do
    expanded = assigns.value in assigns.values

    Connect.part("accordion", :item_header, assigns.id, %{
      "data-orientation" => assigns.orientation,
      "data-state" => if(expanded, do: "open", else: "closed"),
      "data-disabled" => presence_attr(assigns.disabled),
      "id" => header_id(assigns.id, assigns.value)
    })
    |> put_dir_attr(assigns.dir)
  end

  @spec item(Item.t()) :: map()
  def item(assigns) do
    %{
      "data-accordion-item" => assigns.id,
      "data-value" => assigns.value,
      "data-disabled" => presence_attr(assigns.disabled),
      "data-focus" => presence_attr(false),
      "data-orientation" => assigns.orientation,
      "data-state" => if(assigns.value in assigns.values, do: "open", else: "closed"),
      "id" => item_id(assigns.id, assigns.value)
    }
    |> put_dir_attr(assigns.dir)
  end

  @spec item_trigger(Item.t()) :: map()
  def item_trigger(assigns) do
    expanded = assigns.value in assigns.values

    base_trigger = %{
      "data-accordion-item-trigger" => assigns.id,
      "type" => "button",
      "aria-expanded" => if(expanded, do: "true", else: "false"),
      "aria-disabled" => if(assigns.disabled, do: "true", else: "false"),
      "disabled" => assigns.disabled,
      "data-focus" => presence_attr(false),
      "data-orientation" => assigns.orientation,
      "data-state" => if(expanded, do: "open", else: "closed"),
      "id" => trigger_id(assigns.id, assigns.value),
      "data-controls" => content_id(assigns.id, assigns.value),
      "aria-controls" => content_id(assigns.id, assigns.value),
      "data-ownedby" => root_id(assigns.id)
    }

    base_trigger =
      case trigger_aria_label(assigns) do
        nil -> base_trigger
        aria_label -> Map.put(base_trigger, "aria-label", aria_label)
      end

    put_dir_attr(base_trigger, assigns.dir)
  end

  @spec item_content(Item.t(), String.t()) :: map()
  def item_content(assigns, animation \\ "instant") do
    expanded = assigns.value in assigns.values

    base = %{
      "data-accordion-item-content" => assigns.id,
      "role" => "region",
      "tabindex" => "0",
      "data-state" => if(expanded, do: "open", else: "closed"),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-focus" => presence_attr(false),
      "data-orientation" => assigns.orientation,
      "id" => content_id(assigns.id, assigns.value)
    }

    base = Map.put(base, "aria-labelledby", trigger_id(assigns.id, assigns.value))

    result =
      cond do
        expanded ->
          base

        animation in ["js", "custom"] ->
          base

        true ->
          Map.put(base, "hidden", true)
      end

    put_dir_attr(result, assigns.dir)
  end

  defp trigger_aria_label(%{label: label, id: id, value: value})
       when is_binary(label) and label != "" and is_binary(id) and is_binary(value) do
    "#{label} (#{trigger_id(id, value)})"
  end

  defp trigger_aria_label(%{id: id, value: value}) when is_binary(id) and is_binary(value) do
    trigger_id(id, value)
  end

  defp trigger_aria_label(_), do: nil

  @spec item_indicator(Item.t()) :: map()
  def item_indicator(assigns) do
    expanded = assigns.value in assigns.values

    %{
      "id" => indicator_id(assigns.id, assigns.value),
      "data-accordion-item-indicator" => assigns.id,
      "aria-hidden" => "true",
      "data-state" => if(expanded, do: "open", else: "closed"),
      "data-disabled" => presence_attr(assigns.disabled),
      "data-focus" => presence_attr(false),
      "data-orientation" => assigns.orientation
    }
    |> put_dir_attr(assigns.dir)
  end
end
