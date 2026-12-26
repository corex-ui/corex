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

  alias Corex.Spec

  alias Corex.Avatar.Anatomy.{Fallback, Image, Props, Root, Skeleton}

  @spec props(Props.t()) :: map()
  def props(assigns) do
    %{
      "id" => assigns.id,
      "data-on-status-change" => assigns.on_status_change,
      "data-on-status-change-client" => assigns.on_status_change_client,
      "data-dir" => assigns.dir
    }
    |> drop_nil("data-dir")
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    %{
      "data-avatar-root" => assigns.id,
      "id" => Spec.id("avatar", :root, assigns),
      "dir" => Map.get(assigns, :dir)
    }
    |> drop_nil("dir")
  end

  @spec image(Image.t()) :: map()
  def image(assigns) do
    %{
      "data-avatar-image" => assigns.id,
      "id" => Spec.id("avatar", :image, assigns),
      "dir" => Map.get(assigns, :dir)
    }
    |> drop_nil("dir")
    |> maybe_put("src", assigns.src)
  end

  @spec fallback(Fallback.t()) :: map()
  def fallback(assigns) do
    %{
      "data-avatar-fallback" => assigns.id,
      "id" => Spec.id("avatar", :fallback, assigns),
      "dir" => Map.get(assigns, :dir)
    }
    |> drop_nil("dir")
  end

  @spec skeleton(Skeleton.t()) :: map()
  def skeleton(assigns) do
    %{
      "data-avatar-skeleton" => assigns.id,
      "id" => Spec.id("avatar", :skeleton, assigns)
    }
  end

  defp drop_nil(map, key) do
    case Map.get(map, key) do
      nil -> Map.delete(map, key)
      _ -> map
    end
  end
end
