defmodule Corex.TreeView.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, [:connect, :api]

  import Kernel, except: [node: 1]

  use Corex.Spec.Ignore,
    scope: "tree-view",
    parts: [
      root: "{{id}}:root",
      label: "{{id}}:label",
      tree: "{{id}}:tree",
      node: "{{id}}:node:{{value}}",
      node_group: "{{id}}:node-group:{{value}}",
      cell: "{{id}}:cell:{{value}}",
      node_group_content: "{{id}}:node-group-content:{{value}}",
      node_indicator: "{{id}}:node-indicator:{{value}}",
      node_text: "{{id}}:node-text:{{value}}",
      indent_guide: "{{id}}:indent-guide:{{value}}"
    ]

  alias Corex.Animation.Height

  alias Corex.Connect.ItemNav

  alias Corex.TreeView.Anatomy.{
    Branch,
    Item,
    Label,
    Props,
    Root
  }

  defp depth_style(index_path) when is_list(index_path), do: "--depth: #{length(index_path)}"
  defp depth_style(_), do: "--depth: 0"

  defp tree_root_id(component_id), do: "#{component_id}:root"
  defp tree_label_id(component_id), do: "#{component_id}:label"
  defp tree_tree_id(component_id), do: "#{component_id}:tree"
  defp node_id(component_id, value), do: "#{component_id}:node:#{value}"
  defp part_id(component_id, part, value), do: "#{component_id}:#{part}:#{value}"

  @spec props(Props.t()) :: map()
  def props(assigns) do
    animation = Map.get(assigns, :animation, "js")
    animation_options = Map.get(assigns, :animation_options, %Height{})

    default_expanded_str =
      (assigns.expanded_value || [])
      |> coerce_string_list()
      |> Corex.ValueBinding.encode_list()

    default_selected_str =
      (assigns.value || [])
      |> coerce_string_list()
      |> Corex.ValueBinding.encode_list()

    tree_json =
      Map.get(assigns, :tree_json) || Corex.Dataset.encode_json(assigns.tree)

    base = %{
      "id" => assigns.id,
      "data-tree" => tree_json,
      "data-animation" => animation,
      "data-redirect" => presence_attr(assigns.redirect),
      "data-default-expanded-value" => default_expanded_str,
      "data-default-selected-value" => default_selected_str,
      "data-selection-mode" => assigns.selection_mode,
      "data-typeahead" => if(Map.get(assigns, :typeahead, true), do: "true", else: "false"),
      "data-dir" => assigns.dir,
      "data-on-selection-change" => assigns.on_selection_change,
      "data-on-selection-change-client" => Map.get(assigns, :on_selection_change_client),
      "data-on-expanded-change" => assigns.on_expanded_change,
      "data-on-expanded-change-client" => Map.get(assigns, :on_expanded_change_client)
    }

    if animation == "js" do
      Map.merge(base, Height.to_dataset(animation_options))
    else
      base
    end
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    %{
      "data-tree-view-root" => assigns.id,
      "dir" => assigns.dir,
      "id" => tree_root_id(assigns.id)
    }
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    %{
      "data-tree-view-label" => assigns.id,
      "dir" => assigns.dir,
      "id" => tree_label_id(assigns.id)
    }
  end

  @spec tree(Props.t()) :: map()
  def tree(assigns) do
    %{
      "data-tree-view-tree" => assigns.id,
      "dir" => assigns.dir,
      "id" => tree_tree_id(assigns.id),
      "role" => "treegrid"
    }
  end

  @spec node(Item.t() | Branch.t()) :: map()
  def node(assigns) do
    base = %{
      "data-tree-view-node" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-disabled" => presence_attr(assigns.disabled),
      "dir" => assigns.dir,
      "id" => node_id(assigns.id, assigns.value),
      "style" => depth_style(assigns.index_path),
      "role" => "row"
    }

    base =
      if Map.has_key?(assigns, :expanded) do
        Map.put(base, "data-state", if(assigns.expanded, do: "open", else: "closed"))
      else
        base
      end

    base = if Map.get(assigns, :name), do: Map.put(base, "data-name", assigns.name), else: base

    base =
      base
      |> ItemNav.put_item_nav_attrs(assigns)
      |> then(fn attrs ->
        if Map.get(assigns, :selected), do: Map.put(attrs, "data-selected", ""), else: attrs
      end)

    if Map.get(assigns, :focused), do: Map.put(base, "data-focus", ""), else: base
  end

  @spec node_group(Branch.t()) :: map()
  def node_group(assigns) do
    state = if assigns.expanded, do: "open", else: "closed"

    base = %{
      "data-tree-view-node-group" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-state" => state,
      "data-disabled" => presence_attr(assigns.disabled),
      "dir" => assigns.dir,
      "role" => "presentation",
      "id" => part_id(assigns.id, "node-group", assigns.value)
    }

    base = if Map.get(assigns, :name), do: Map.put(base, "data-name", assigns.name), else: base
    base = if Map.get(assigns, :selected), do: Map.put(base, "data-selected", ""), else: base
    if Map.get(assigns, :focused), do: Map.put(base, "data-focus", ""), else: base
  end

  @spec cell(Item.t() | Branch.t()) :: map()
  def cell(assigns) do
    %{
      "data-tree-view-cell" => assigns.id,
      "data-value" => assigns.value,
      "role" => "gridcell",
      "id" => part_id(assigns.id, "cell", assigns.value)
    }
  end

  @spec node_group_content(Branch.t()) :: map()
  def node_group_content(assigns) do
    state = if assigns.expanded, do: "open", else: "closed"
    animation = Map.get(assigns, :animation, "instant")

    base = %{
      "data-tree-view-node-group-content" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-state" => state,
      "dir" => assigns.dir,
      "role" => "presentation",
      "id" => part_id(assigns.id, "node-group-content", assigns.value)
    }

    cond do
      assigns.expanded ->
        base

      animation == "instant" ->
        Map.put(base, "hidden", "")

      true ->
        base
    end
  end

  @spec node_indicator(Item.t() | Branch.t()) :: map()
  def node_indicator(assigns) do
    base = %{
      "data-tree-view-node-indicator" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-disabled" => presence_attr(assigns.disabled),
      "dir" => assigns.dir,
      "id" => part_id(assigns.id, "node-indicator", assigns.value),
      "aria-hidden" => "true"
    }

    base =
      if Map.has_key?(assigns, :expanded) do
        Map.put(base, "data-state", if(assigns.expanded, do: "open", else: "closed"))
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

  @spec node_text(Item.t() | Branch.t()) :: map()
  def node_text(assigns) do
    %{
      "data-tree-view-node-text" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "dir" => Map.get(assigns, :dir),
      "id" => part_id(assigns.id, "node-text", assigns.value)
    }
  end

  @spec indent_guide(Branch.t()) :: map()
  def indent_guide(assigns) do
    %{
      "data-tree-view-indent-guide" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "dir" => assigns.dir,
      "role" => "presentation",
      "id" => part_id(assigns.id, "indent-guide", assigns.value)
    }
  end

  defp encode_index_path(nil), do: nil
  defp encode_index_path([]), do: nil
  defp encode_index_path(path) when is_list(path), do: Enum.join(path, "/")
end
