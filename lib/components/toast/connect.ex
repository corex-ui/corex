defmodule Corex.Toast.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "toast",
    parts: [
      :group
    ]

  alias Corex.Spec.Connect

  @spec group(map()) :: map()
  def group(assigns) do
    Connect.part("toast", :group, assigns, %{
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    })
    |> put_dir_attr_from_assigns(assigns)
  end
end
