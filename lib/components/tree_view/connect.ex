defmodule Corex.TreeView.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, [:connect, :api]

  alias Corex.Animation.Height

  alias Corex.Connect.ItemNav

  alias Corex.Selectors

  alias Corex.TreeView.Anatomy.{
    Branch,
    BranchContent,
    BranchControl,
    BranchIndentGuide,
    BranchIndicator,
    BranchText,
    Item,
    ItemIndicator,
    ItemText,
    Label,
    Props,
    Root,
    Tree
  }

  alias Phoenix.LiveView.JS

  defp depth_style(index_path) when is_list(index_path), do: "--depth: #{length(index_path)}"
  defp depth_style(_), do: "--depth: 0"

  defp path_key(nil), do: "root"
  defp path_key([]), do: "root"

  defp path_key(index_path) when is_list(index_path) do
    Enum.map_join(index_path, "-", &Integer.to_string/1)
  end

  defp tree_root_id(component_id), do: "tree:#{component_id}:root"
  defp tree_label_id(component_id), do: "tree:#{component_id}:label"
  defp tree_tree_id(component_id), do: "tree:#{component_id}:tree"

  defp tree_branch_part_id(component_id, part, path_key),
    do: "tree:#{component_id}:#{part}:#{path_key}"

  defp tree_index_id(component_id, part, index_path),
    do: tree_branch_part_id(component_id, part, path_key(index_path))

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

  def ignore_root(assigns) do
    JS.ignore_attributes(Root.ignored_attrs(),
      to: Selectors.css_id(tree_root_id(assigns.id))
    )
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    %{
      "data-tree-view-label" => assigns.id,
      "dir" => assigns.dir,
      "id" => tree_label_id(assigns.id)
    }
  end

  def ignore_label(assigns) do
    JS.ignore_attributes(Label.ignored_attrs(),
      to: Selectors.css_id(tree_label_id(assigns.id))
    )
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

  def ignore_tree(assigns) do
    JS.ignore_attributes(Tree.ignored_attrs(),
      to: Selectors.css_id(tree_tree_id(assigns.id))
    )
  end

  @spec item(Item.t()) :: map()
  def item(assigns) do
    base = %{
      "data-tree-view-node" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-disabled" => presence_attr(assigns.disabled),
      "dir" => assigns.dir,
      "id" => tree_index_id(assigns.id, "node", assigns.index_path),
      "style" => depth_style(assigns.index_path),
      "role" => "row"
    }

    base = if Map.get(assigns, :name), do: Map.put(base, "data-name", assigns.name), else: base

    base =
      base
      |> ItemNav.put_item_nav_attrs(assigns)
      |> then(fn attrs ->
        if Map.get(assigns, :selected), do: Map.put(attrs, "data-selected", ""), else: attrs
      end)

    if Map.get(assigns, :focused), do: Map.put(base, "data-focus", ""), else: base
  end

  def ignore_item(assigns) do
    JS.ignore_attributes(Item.ignored_attrs(),
      to: Selectors.css_id(tree_index_id(assigns.id, "node", assigns.index_path))
    )
  end

  @spec branch(Branch.t()) :: map()
  def branch(assigns) do
    state = if assigns.expanded, do: "open", else: "closed"

    base = %{
      "data-tree-view-node-group" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-state" => state,
      "data-disabled" => presence_attr(assigns.disabled),
      "dir" => assigns.dir,
      "role" => "presentation",
      "id" => tree_index_id(assigns.id, "branch", assigns.index_path)
    }

    base = if Map.get(assigns, :name), do: Map.put(base, "data-name", assigns.name), else: base
    base = if Map.get(assigns, :selected), do: Map.put(base, "data-selected", ""), else: base
    if Map.get(assigns, :focused), do: Map.put(base, "data-focus", ""), else: base
  end

  def ignore_branch(assigns) do
    JS.ignore_attributes(Branch.ignored_attrs(),
      to: Selectors.css_id(tree_index_id(assigns.id, "branch", assigns.index_path))
    )
  end

  @spec branch_trigger(Branch.t()) :: map()
  def branch_trigger(assigns) do
    state = if assigns.expanded, do: "open", else: "closed"

    base = %{
      "data-tree-view-node" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-state" => state,
      "data-disabled" => presence_attr(assigns.disabled),
      "dir" => assigns.dir,
      "style" => depth_style(assigns.index_path),
      "id" => tree_index_id(assigns.id, "node", assigns.index_path),
      "role" => "row"
    }

    base = if Map.get(assigns, :selected), do: Map.put(base, "data-selected", ""), else: base
    if Map.get(assigns, :focused), do: Map.put(base, "data-focus", ""), else: base
  end

  def ignore_branch_trigger(assigns) do
    JS.ignore_attributes(BranchControl.ignored_attrs(),
      to: Selectors.css_id(tree_index_id(assigns.id, "node", assigns.index_path))
    )
  end

  @spec cell(Item.t() | Branch.t()) :: map()
  def cell(assigns) do
    %{
      "data-tree-view-cell" => assigns.id,
      "data-value" => assigns.value,
      "role" => "gridcell",
      "id" => tree_index_id(assigns.id, "cell", assigns.index_path)
    }
  end

  def ignore_cell(assigns) do
    JS.ignore_attributes(["role"],
      to: Selectors.css_id(tree_index_id(assigns.id, "cell", assigns.index_path))
    )
  end

  @spec branch_content(Branch.t()) :: map()
  def branch_content(assigns) do
    state = if assigns.expanded, do: "open", else: "closed"
    pk = path_key(assigns.index_path)
    animation = Map.get(assigns, :animation, "instant")

    base = %{
      "data-tree-view-node-group-content" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-state" => state,
      "dir" => assigns.dir,
      "role" => "presentation",
      "id" => tree_branch_part_id(assigns.id, "branch-content", pk)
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

  def ignore_branch_content(assigns) do
    pk = path_key(assigns.index_path)

    JS.ignore_attributes(BranchContent.ignored_attrs(),
      to: Selectors.css_id(tree_branch_part_id(assigns.id, "branch-content", pk))
    )
  end

  @spec branch_indicator(Branch.t()) :: map()
  def branch_indicator(assigns) do
    state = if assigns.expanded, do: "open", else: "closed"
    pk = path_key(assigns.index_path)

    %{
      "data-tree-view-node-indicator" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-state" => state,
      "data-disabled" => presence_attr(assigns.disabled),
      "dir" => assigns.dir,
      "id" => tree_branch_part_id(assigns.id, "branch-indicator", pk)
    }
  end

  def ignore_branch_indicator(assigns) do
    pk = path_key(assigns.index_path)

    JS.ignore_attributes(BranchIndicator.ignored_attrs(),
      to: Selectors.css_id(tree_branch_part_id(assigns.id, "branch-indicator", pk))
    )
  end

  @spec branch_text(Branch.t()) :: map()
  def branch_text(assigns) do
    pk = path_key(assigns.index_path)

    %{
      "data-tree-view-node-text" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "dir" => assigns.dir,
      "id" => tree_branch_part_id(assigns.id, "branch-text", pk)
    }
  end

  def ignore_branch_text(assigns) do
    pk = path_key(assigns.index_path)

    JS.ignore_attributes(BranchText.ignored_attrs(),
      to: Selectors.css_id(tree_branch_part_id(assigns.id, "branch-text", pk))
    )
  end

  @spec item_text(Item.t()) :: map()
  def item_text(assigns) do
    pk = path_key(assigns.index_path)

    %{
      "data-tree-view-node-text" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "id" => tree_branch_part_id(assigns.id, "item-text", pk)
    }
  end

  def ignore_item_text(assigns) do
    pk = path_key(assigns.index_path)

    JS.ignore_attributes(ItemText.ignored_attrs(),
      to: Selectors.css_id(tree_branch_part_id(assigns.id, "item-text", pk))
    )
  end

  @spec item_indicator(Item.t()) :: map()
  def item_indicator(assigns) do
    pk = path_key(assigns.index_path)

    base = %{
      "data-tree-view-node-indicator" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "data-disabled" => presence_attr(assigns.disabled),
      "dir" => assigns.dir,
      "id" => tree_branch_part_id(assigns.id, "item-indicator", pk),
      "aria-hidden" => "true"
    }

    base = if Map.get(assigns, :selected), do: Map.put(base, "data-selected", ""), else: base
    base = if Map.get(assigns, :focused), do: Map.put(base, "data-focus", ""), else: base

    if Map.get(assigns, :selected) do
      base
    else
      Map.put(base, "hidden", true)
    end
  end

  def ignore_item_indicator(assigns) do
    pk = path_key(assigns.index_path)

    JS.ignore_attributes(ItemIndicator.ignored_attrs(),
      to: Selectors.css_id(tree_branch_part_id(assigns.id, "item-indicator", pk))
    )
  end

  @spec branch_indent_guide(Branch.t()) :: map()
  def branch_indent_guide(assigns) do
    pk = path_key(assigns.index_path)

    %{
      "data-tree-view-indent-guide" => assigns.id,
      "data-value" => assigns.value,
      "data-path" => encode_index_path(assigns.index_path),
      "dir" => assigns.dir,
      "role" => "presentation",
      "id" => tree_branch_part_id(assigns.id, "branch-indent-guide", pk)
    }
  end

  def ignore_branch_indent_guide(assigns) do
    pk = path_key(assigns.index_path)

    JS.ignore_attributes(BranchIndentGuide.ignored_attrs(),
      to: Selectors.css_id(tree_branch_part_id(assigns.id, "branch-indent-guide", pk))
    )
  end

  defp encode_index_path(nil), do: nil
  defp encode_index_path([]), do: nil
  defp encode_index_path(path) when is_list(path), do: Enum.join(path, "/")
end
