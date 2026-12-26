defmodule Corex.Accordion.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, [:connect, :api]

  use Corex.Spec.Ignore,
    scope: "accordion",
    parts: [
      :root,
      :item,
      :item_header,
      :item_trigger,
      :item_content,
      :item_indicator
    ]

  alias Corex.Animation.Height

  alias Corex.Spec
  alias Corex.Spec.Connect

  alias Corex.ValueBinding

  @spec props(map()) :: map()
  def props(assigns) do
    vlist = (Map.get(assigns, :value) || []) |> coerce_string_list()

    {value_str, default_value_str} =
      ValueBinding.list_pair(vlist, Map.get(assigns, :controlled, false))

    base = %{
      "data-collapsible" => presence_attr(Map.get(assigns, :collapsible, true)),
      "data-default-value" => default_value_str,
      "data-value" => value_str,
      "data-controlled" => presence_attr(Map.get(assigns, :controlled, false)),
      "data-multiple" => presence_attr(Map.get(assigns, :multiple, true)),
      "data-orientation" => Map.get(assigns, :orientation, "vertical"),
      "data-on-value-change" => Map.get(assigns, :on_value_change),
      "data-on-value-change-client" => Map.get(assigns, :on_value_change_client),
      "data-on-focus-change" => Map.get(assigns, :on_focus_change),
      "data-on-focus-change-client" => Map.get(assigns, :on_focus_change_client),
      "data-animation" => Map.get(assigns, :animation, "js")
    }

    merged =
      if Map.get(assigns, :animation, "js") == "js" do
        Map.merge(base, Height.to_dataset(Map.get(assigns, :animation_options, %Height{})))
      else
        base
      end

    put_data_dir_attr(merged, Map.get(assigns, :dir))
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("accordion", :root, Map.get(assigns, :id), %{
      "data-orientation" => Map.get(assigns, :orientation),
      "id" => Spec.id("accordion", :root, assigns)
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec item_header(map()) :: map()
  def item_header(assigns) do
    expanded = Map.get(assigns, :value) in Map.get(assigns, :values)

    Connect.part("accordion", :item_header, Map.get(assigns, :id), %{
      "data-orientation" => Map.get(assigns, :orientation),
      "data-state" => if(expanded, do: "open", else: "closed"),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "id" => Spec.id("accordion", :item_header, assigns)
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec item(map()) :: map()
  def item(assigns) do
    Connect.part("accordion", :item, assigns, %{
      "data-value" => Map.get(assigns, :value),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-focus" => presence_attr(false),
      "data-orientation" => Map.get(assigns, :orientation),
      "data-state" =>
        if(Map.get(assigns, :value) in Map.get(assigns, :values), do: "open", else: "closed")
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end

  @spec item_trigger(map()) :: map()
  def item_trigger(assigns) do
    expanded = Map.get(assigns, :value) in Map.get(assigns, :values)

    base_trigger =
      Connect.part("accordion", :item_trigger, assigns, %{
        "type" => "button",
        "aria-expanded" => if(expanded, do: "true", else: "false"),
        "aria-disabled" => if(Map.get(assigns, :disabled), do: "true", else: "false"),
        "disabled" => Map.get(assigns, :disabled),
        "data-focus" => presence_attr(false),
        "data-orientation" => Map.get(assigns, :orientation),
        "data-state" => if(expanded, do: "open", else: "closed"),
        "data-controls" => Spec.id("accordion", :item_content, assigns),
        "aria-controls" => Spec.id("accordion", :item_content, assigns),
        "data-ownedby" => Spec.id("accordion", :root, assigns)
      })

    base_trigger =
      case trigger_aria_label(assigns) do
        nil -> base_trigger
        aria_label -> Map.put(base_trigger, "aria-label", aria_label)
      end

    put_dir_attr(base_trigger, Map.get(assigns, :dir))
  end

  @spec item_content(map(), String.t()) :: map()
  def item_content(assigns, animation \\ "instant") do
    expanded = Map.get(assigns, :value) in Map.get(assigns, :values)

    base =
      Connect.part("accordion", :item_content, assigns, %{
        "role" => "region",
        "tabindex" => "0",
        "data-state" => if(expanded, do: "open", else: "closed"),
        "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
        "data-focus" => presence_attr(false),
        "data-orientation" => Map.get(assigns, :orientation)
      })

    base = Map.put(base, "aria-labelledby", Spec.id("accordion", :item_trigger, assigns))

    result =
      cond do
        expanded ->
          base

        animation in ["js", "custom"] ->
          base

        true ->
          Map.put(base, "hidden", true)
      end

    put_dir_attr(result, Map.get(assigns, :dir))
  end

  defp trigger_aria_label(%{label: label, id: id, value: value})
       when is_binary(label) and label != "" and is_binary(id) and is_binary(value) do
    "#{label} (#{Spec.id("accordion", :item_trigger, %{id: id, value: value})})"
  end

  defp trigger_aria_label(%{id: id, value: value}) when is_binary(id) and is_binary(value) do
    Spec.id("accordion", :item_trigger, %{id: id, value: value})
  end

  defp trigger_aria_label(_), do: nil

  @spec item_indicator(map()) :: map()
  def item_indicator(assigns) do
    expanded = Map.get(assigns, :value) in Map.get(assigns, :values)

    Connect.part("accordion", :item_indicator, assigns, %{
      "aria-hidden" => "true",
      "data-state" => if(expanded, do: "open", else: "closed"),
      "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
      "data-focus" => presence_attr(false),
      "data-orientation" => Map.get(assigns, :orientation)
    })
    |> put_dir_attr(Map.get(assigns, :dir))
  end
end
