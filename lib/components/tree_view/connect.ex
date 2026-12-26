defmodule Corex.TreeView.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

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

  alias Corex.Spec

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
      "id" => Spec.id("tree-view", :root, assigns)
    }
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    %{
      "data-tree-view-label" => assigns.id,
      "dir" => assigns.dir,
      "id" => Spec.id("tree-view", :label, assigns)
    }
  end

  @spec tree(Props.t()) :: map()
  def tree(assigns) do
    %{
      "data-tree-view-tree" => assigns.id,
      "dir" => assigns.dir,
      "id" => Spec.id("tree-view", :tree, assigns),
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
      "id" => Spec.id("tree-view", :node, assigns),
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
      "id" => Spec.id("tree-view", :node_group, assigns)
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
      "id" => Spec.id("tree-view", :cell, assigns)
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
      "id" => Spec.id("tree-view", :node_group_content, assigns)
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
      "id" => Spec.id("tree-view", :node_indicator, assigns),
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
      "id" => Spec.id("tree-view", :node_text, assigns)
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
      "id" => Spec.id("tree-view", :indent_guide, assigns)
    }
  end

  defp encode_index_path(nil), do: nil
  defp encode_index_path([]), do: nil
  defp encode_index_path(path) when is_list(path), do: Enum.join(path, "/")
end
