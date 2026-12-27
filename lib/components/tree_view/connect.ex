defmodule Corex.TreeView.Connect do
  @moduledoc false
  use Corex.Component, [:connect, :api]

  use Corex.Spec.Ignore,
    scope: "tree-view",
    parts: [
      :root,
      :label,
      :tree,
      :node,
      :node_group,
      :cell,
      :node_group_content,
      :node_indicator,
      :node_text,
      :indent_guide
    ]

  import Kernel, except: [node: 1]

  alias Corex.Spec.Connect

  alias Corex.Animation.Height

  alias Corex.Connect.ItemNav
  alias Corex.Spec
  alias Corex.TreeView.Props

  defp depth_style(index_path) when is_list(index_path), do: "--depth: #{length(index_path)}"
  defp depth_style(_), do: "--depth: 0"

  @spec props(map() | Props.t()) :: map()
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("tree-view", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    animation = Map.get(assigns, :animation, "js")
    animation_options = Map.get(assigns, :animation_options, %Height{})

    default_expanded_str =
      (Map.get(assigns, :expanded_value) || [])
      |> coerce_string_list()
      |> Corex.ValueBinding.encode_list()

    default_selected_str =
      (Map.get(assigns, :value) || [])
      |> coerce_string_list()
      |> Corex.ValueBinding.encode_list()

    tree_json =
      Map.get(assigns, :tree_json) || Corex.Dataset.encode_json(Map.get(assigns, :tree))

    base = %{
      "data-tree" => tree_json,
      "data-animation" => animation,
      "data-redirect" => presence_attr(Map.get(assigns, :redirect)),
      "data-default-expanded-value" => default_expanded_str,
      "data-default-selected-value" => default_selected_str,
      "data-selection-mode" => Map.get(assigns, :selection_mode),
      "data-typeahead" => if(Map.get(assigns, :typeahead, true), do: "true", else: "false"),
      "data-dir" => Map.get(assigns, :dir),
      "data-on-selection-change" => Map.get(assigns, :on_selection_change),
      "data-on-selection-change-client" => Map.get(assigns, :on_selection_change_client),
      "data-on-expanded-change" => Map.get(assigns, :on_expanded_change),
      "data-on-expanded-change-client" => Map.get(assigns, :on_expanded_change_client)
    }

    if animation == "js" do
      Map.merge(base, Height.to_dataset(animation_options))
    else
      base
    end
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("tree-view", :root, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("tree-view", :label, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec tree(map()) :: map()
  def tree(assigns) do
    Connect.part("tree-view", :tree, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "role" => "treegrid"
    })
  end

  @spec node(map() | map()) :: map()
  def node(assigns) do
    base =
      Connect.part("tree-view", :node, assigns, %{
        "data-value" => Map.get(assigns, :value),
        "data-path" => encode_index_path(Map.get(assigns, :index_path)),
        "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
        "dir" => Map.get(assigns, :dir),
        "style" => depth_style(Map.get(assigns, :index_path)),
        "role" => "row"
      })

    base =
      if Map.has_key?(assigns, :expanded) do
        Map.put(base, "data-state", if(Map.get(assigns, :expanded), do: "open", else: "closed"))
      else
        base
      end

    base =
      if Map.get(assigns, :name),
        do: Map.put(base, "data-name", Map.get(assigns, :name)),
        else: base

    base =
      base
      |> ItemNav.put_item_nav_attrs(assigns)
      |> then(fn attrs ->
        if Map.get(assigns, :selected), do: Map.put(attrs, "data-selected", ""), else: attrs
      end)

    if Map.get(assigns, :focused), do: Map.put(base, "data-focus", ""), else: base
  end

  @spec node_group(map()) :: map()
  def node_group(assigns) do
    state = if Map.get(assigns, :expanded), do: "open", else: "closed"

    base =
      Connect.part("tree-view", :node_group, assigns, %{
        "data-value" => Map.get(assigns, :value),
        "data-path" => encode_index_path(Map.get(assigns, :index_path)),
        "data-state" => state,
        "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
        "dir" => Map.get(assigns, :dir),
        "role" => "presentation"
      })

    base =
      if Map.get(assigns, :name),
        do: Map.put(base, "data-name", Map.get(assigns, :name)),
        else: base

    base = if Map.get(assigns, :selected), do: Map.put(base, "data-selected", ""), else: base
    if Map.get(assigns, :focused), do: Map.put(base, "data-focus", ""), else: base
  end

  @spec cell(map() | map()) :: map()
  def cell(assigns) do
    Connect.part("tree-view", :cell, assigns, %{
      "data-value" => Map.get(assigns, :value),
      "role" => "gridcell"
    })
  end

  @spec node_group_content(map()) :: map()
  def node_group_content(assigns) do
    state = if Map.get(assigns, :expanded), do: "open", else: "closed"
    animation = Map.get(assigns, :animation, "instant")

    base =
      Connect.part("tree-view", :node_group_content, assigns, %{
        "data-value" => Map.get(assigns, :value),
        "data-path" => encode_index_path(Map.get(assigns, :index_path)),
        "data-state" => state,
        "dir" => Map.get(assigns, :dir),
        "role" => "presentation"
      })

    cond do
      Map.get(assigns, :expanded) ->
        base

      animation == "instant" ->
        Map.put(base, "hidden", "")

      true ->
        base
    end
  end

  @spec node_indicator(map() | map()) :: map()
  def node_indicator(assigns) do
    base =
      Connect.part("tree-view", :node_indicator, assigns, %{
        "data-value" => Map.get(assigns, :value),
        "data-path" => encode_index_path(Map.get(assigns, :index_path)),
        "data-disabled" => presence_attr(Map.get(assigns, :disabled)),
        "dir" => Map.get(assigns, :dir),
        "aria-hidden" => "true"
      })

    base =
      if Map.has_key?(assigns, :expanded) do
        Map.put(base, "data-state", if(Map.get(assigns, :expanded), do: "open", else: "closed"))
      else
        base
      end

    base = if Map.get(assigns, :selected), do: Map.put(base, "data-selected", ""), else: base
    base = if Map.get(assigns, :focused), do: Map.put(base, "data-focus", ""), else: base

    if Map.get(assigns, :expanded) || Map.get(assigns, :selected) do
      base
    else
      if Map.has_key?(assigns, :expanded), do: base, else: Map.put(base, "hidden", true)
    end
  end

  @spec node_text(map() | map()) :: map()
  def node_text(assigns) do
    Connect.part("tree-view", :node_text, assigns, %{
      "data-value" => Map.get(assigns, :value),
      "data-path" => encode_index_path(Map.get(assigns, :index_path)),
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec indent_guide(map()) :: map()
  def indent_guide(assigns) do
    Connect.part("tree-view", :indent_guide, assigns, %{
      "data-value" => Map.get(assigns, :value),
      "data-path" => encode_index_path(Map.get(assigns, :index_path)),
      "dir" => Map.get(assigns, :dir),
      "role" => "presentation"
    })
  end

  defp encode_index_path(nil), do: nil
  defp encode_index_path([]), do: nil
  defp encode_index_path(path) when is_list(path), do: Enum.join(path, "/")
end
