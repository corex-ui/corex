defmodule Corex.Carousel.Api do
  @moduledoc false

  alias Corex.Spec.Commands

  def play(carousel_id) when is_binary(carousel_id) do
    Commands.dispatch(carousel_id, "carousel", :play, %{})
  end

  def pause(carousel_id) when is_binary(carousel_id) do
    Commands.dispatch(carousel_id, "carousel", :pause, %{})
  end

  def play(socket, carousel_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(carousel_id) do
    Commands.push(socket, "carousel", :play, %{"id" => carousel_id})
  end

  def pause(socket, carousel_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(carousel_id) do
    Commands.push(socket, "carousel", :pause, %{"id" => carousel_id})
  end

  def scroll_next(carousel_id) when is_binary(carousel_id), do: scroll_next(carousel_id, false)

  def scroll_next(carousel_id, instant) when is_binary(carousel_id) and is_boolean(instant) do
    Commands.dispatch(carousel_id, "carousel", :scroll_next, scroll_detail(instant))
  end

  def scroll_next(socket, carousel_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(carousel_id) do
    scroll_next(socket, carousel_id, false)
  end

  def scroll_next(socket, carousel_id, instant)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(carousel_id) and
             is_boolean(instant) do
    Commands.push(
      socket,
      "carousel",
      :scroll_next,
      scroll_payload(carousel_id, instant)
    )
  end

  def scroll_prev(carousel_id) when is_binary(carousel_id), do: scroll_prev(carousel_id, false)

  def scroll_prev(carousel_id, instant) when is_binary(carousel_id) and is_boolean(instant) do
    Commands.dispatch(carousel_id, "carousel", :scroll_prev, scroll_detail(instant))
  end

  def scroll_prev(socket, carousel_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(carousel_id) do
    scroll_prev(socket, carousel_id, false)
  end

  def scroll_prev(socket, carousel_id, instant)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(carousel_id) and
             is_boolean(instant) do
    Commands.push(
      socket,
      "carousel",
      :scroll_prev,
      scroll_payload(carousel_id, instant)
    )
  end

  defp scroll_detail(false), do: %{}
  defp scroll_detail(true), do: %{instant: true}

  defp scroll_payload(carousel_id, instant) do
    base = %{"id" => carousel_id}
    if instant, do: Map.put(base, "instant", true), else: base
  end
end
