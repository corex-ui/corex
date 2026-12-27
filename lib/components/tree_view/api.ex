defmodule Corex.TreeView.Api do
  @moduledoc false
  use Corex.Component, :api
  alias Corex.Spec.Commands

  @expanded "Corex.TreeView.set_expanded_value/2"
  @selected "Corex.TreeView.set_selected_value/2"

  def set_expanded_value(tree_view_id, value) when is_binary(tree_view_id) do
    Commands.dispatch(tree_view_id, "tree-view", :set_expanded_value, %{
      value: coerce_string_list(value, @expanded)
    })
  end

  def set_selected_value(tree_view_id, value) when is_binary(tree_view_id) do
    Commands.dispatch(tree_view_id, "tree-view", :set_selected_value, %{
      value: coerce_string_list(value, @selected)
    })
  end

  def set_expanded_value(socket, tree_view_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(tree_view_id) do
    Commands.push(socket, "tree-view", :set_expanded_value, %{
      id: tree_view_id,
      value: coerce_string_list(value, @expanded)
    })
  end

  def set_selected_value(socket, tree_view_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(tree_view_id) do
    Commands.push(socket, "tree-view", :set_selected_value, %{
      id: tree_view_id,
      value: coerce_string_list(value, @selected)
    })
  end

  def value(tree_view_id, opts) when is_binary(tree_view_id) and is_list(opts) do
    Commands.dispatch(tree_view_id, "tree-view", :value, respond_to_fields(opts))
  end

  def value(tree_view_id) when is_binary(tree_view_id), do: value(tree_view_id, [])

  def value(socket, tree_view_id, opts \\ [])
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(tree_view_id) and
             is_list(opts) do
    Commands.push(
      socket,
      "tree-view",
      :value,
      Map.merge(%{id: tree_view_id}, respond_to_fields(opts))
    )
  end

  def expanded_value(tree_view_id, opts) when is_binary(tree_view_id) and is_list(opts) do
    Commands.dispatch(
      tree_view_id,
      "tree-view",
      :expanded_value,
      respond_to_fields(opts)
    )
  end

  def expanded_value(tree_view_id) when is_binary(tree_view_id),
    do: expanded_value(tree_view_id, [])

  def expanded_value(socket, tree_view_id, opts \\ [])
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(tree_view_id) and
             is_list(opts) do
    Commands.push(
      socket,
      "tree-view",
      :expanded_value,
      Map.merge(%{id: tree_view_id}, respond_to_fields(opts))
    )
  end
end
