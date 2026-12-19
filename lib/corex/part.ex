defmodule Corex.Part do
  @moduledoc false

  @renames %{
    {"pagination", "prev-trigger"} => "previous-trigger",
    {"carousel", "prev-trigger"} => "previous-trigger",
    {"date-picker", "prev-trigger"} => "previous-trigger",
    {"tree-view", "branch"} => "node-group",
    {"tree-view", "branch-control"} => "node",
    {"tree-view", "branch-text"} => "node-text",
    {"tree-view", "branch-indicator"} => "node-indicator",
    {"tree-view", "branch-content"} => "node-group-content",
    {"tree-view", "branch-indent-guide"} => "indent-guide",
    {"tree-view", "item"} => "node",
    {"tree-view", "item-text"} => "node-text",
    {"tree-view", "item-indicator"} => "node-indicator"
  }

  @doc """
  The single Zag v2 part attribute. The value is the machine id.
  """
  @spec attr(String.t(), String.t(), String.t()) :: %{String.t() => String.t()}
  def attr(scope, part, id) when is_binary(scope) and is_binary(part) and is_binary(id) do
    part = Map.get(@renames, {scope, part}, part)
    %{"data-#{scope}-#{part}" => id}
  end
end
