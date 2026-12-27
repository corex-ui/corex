defmodule Corex.Part do
  @moduledoc false

  @doc """
  The single Zag v2 part attribute. The value is the machine id.
  """
  @spec attr(String.t(), String.t(), String.t()) :: %{String.t() => String.t()}
  def attr(scope, part, id) when is_binary(scope) and is_binary(part) and is_binary(id) do
    %{"data-#{scope}-#{part}" => id}
  end
end
