defmodule Corex.Accordion.Api do
  @moduledoc false
  use Corex.Component, :api
  alias Corex.Spec.Commands

  def set_value(accordion_id, value) when is_binary(accordion_id) do
    Commands.dispatch(accordion_id, "accordion", :set_value, %{
      value: parse_string_list(value, "Corex.Accordion.set_value/2")
    })
  end

  def set_value(socket, accordion_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(accordion_id) do
    Commands.push(socket, "accordion", :set_value, %{
      id: accordion_id,
      value: parse_string_list(value, "Corex.Accordion.set_value/2")
    })
  end

  def value(accordion_id, opts) when is_binary(accordion_id) and is_list(opts) do
    Commands.dispatch(accordion_id, "accordion", :value, respond_to_fields(opts))
  end

  def value(socket, accordion_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(accordion_id),
      do: value(socket, accordion_id, [])

  def value(accordion_id) when is_binary(accordion_id), do: value(accordion_id, [])

  def value(socket, accordion_id, opts)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(accordion_id) and
             is_list(opts) do
    Commands.push(
      socket,
      "accordion",
      :value,
      Map.merge(%{id: accordion_id}, respond_to_fields(opts))
    )
  end

  def focused(accordion_id, opts) when is_binary(accordion_id) and is_list(opts) do
    Commands.dispatch(accordion_id, "accordion", :focused, respond_to_fields(opts))
  end

  def focused(socket, accordion_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(accordion_id),
      do: focused(socket, accordion_id, [])

  def focused(accordion_id) when is_binary(accordion_id), do: focused(accordion_id, [])

  def focused(socket, accordion_id, opts)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(accordion_id) and
             is_list(opts) do
    Commands.push(
      socket,
      "accordion",
      :focused,
      Map.merge(%{id: accordion_id}, respond_to_fields(opts))
    )
  end

  def item_state(accordion_id, item_value, opts)
      when is_binary(accordion_id) and is_binary(item_value) and is_list(opts) do
    disabled = Keyword.get(opts, :disabled, false)

    Commands.dispatch(
      accordion_id,
      "accordion",
      :item_state,
      Map.merge(
        %{value: validate_item_value!(item_value), disabled: disabled},
        respond_to_fields(opts)
      )
    )
  end

  def item_state(socket, accordion_id, item_value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(accordion_id) and
             is_binary(item_value) do
    item_state(socket, accordion_id, item_value, [])
  end

  def item_state(accordion_id, item_value)
      when is_binary(accordion_id) and is_binary(item_value) do
    item_state(accordion_id, item_value, [])
  end

  def item_state(socket, accordion_id, item_value, opts)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(accordion_id) and
             is_binary(item_value) and is_list(opts) do
    disabled = Keyword.get(opts, :disabled, false)

    Commands.push(
      socket,
      "accordion",
      :item_state,
      Map.merge(
        %{
          id: accordion_id,
          value: validate_item_value!(item_value),
          disabled: disabled
        },
        respond_to_fields(opts)
      )
    )
  end

  defp validate_item_value!(v) when is_binary(v) and byte_size(v) > 0, do: v

  defp validate_item_value!(_),
    do: raise(ArgumentError, "accordion item value must be a non-empty string")
end
