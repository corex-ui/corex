defmodule Corex.Avatar.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "avatar",
    parts: [
      :root,
      :image,
      :fallback,
      skeleton: {"avatar:{{id}}:skeleton", ["id", "hidden", "data-state", "style"]}
    ]

  alias Corex.Spec.Connect

  @spec props(map()) :: map()
  def props(assigns) do
    %{
      "id" => Map.get(assigns, :id),
      "data-on-status-change" => Map.get(assigns, :on_status_change),
      "data-on-status-change-client" => Map.get(assigns, :on_status_change_client),
      "data-dir" => Map.get(assigns, :dir)
    }
    |> drop_nil("data-dir")
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("avatar", :root, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
    |> drop_nil("dir")
  end

  @spec image(map()) :: map()
  def image(assigns) do
    Connect.part("avatar", :image, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
    |> drop_nil("dir")
    |> maybe_put("src", Map.get(assigns, :src))
  end

  @spec fallback(map()) :: map()
  def fallback(assigns) do
    Connect.part("avatar", :fallback, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
    |> drop_nil("dir")
  end

  @spec skeleton(map()) :: map()
  def skeleton(assigns) do
    Connect.part("avatar", :skeleton, assigns)
  end

  defp drop_nil(map, key) do
    case Map.get(map, key) do
      nil -> Map.delete(map, key)
      _ -> map
    end
  end
end
