defmodule Corex.Toast.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "toast",
    parts: [
      group: "toast:{{id}}:group"
    ]

  alias Corex.Toast.Anatomy.Group

  @spec group(Group.t()) :: map()
  def group(assigns) do
    %{
      "data-toast-group" => assigns.id,
      "id" => "toast:#{assigns.id}:group",
      "data-orientation" => Map.get(assigns, :orientation, "vertical")
    }
    |> put_dir_attr_from_assigns(assigns)
  end
end
