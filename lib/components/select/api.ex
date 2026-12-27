defmodule Corex.Select.Api do
  @moduledoc false
  use Corex.Component, :api
  alias Corex.Spec.Commands

  def set_value(select_id, value) when is_binary(select_id) do
    Commands.dispatch(select_id, "select", :set_value, %{
      value: coerce_string_list(List.wrap(value), "Corex.Select.set_value/2")
    })
  end

  def set_value(socket, select_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(select_id) do
    Commands.push(socket, "select", :set_value, %{
      id: select_id,
      value: coerce_string_list(List.wrap(value), "Corex.Select.set_value/2")
    })
  end

  def set_open(select_id, open) when is_binary(select_id) and is_boolean(open) do
    Commands.dispatch(select_id, "select", :set_open, %{open: open})
  end

  def set_open(socket, select_id, open)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(select_id) and
             is_boolean(open) do
    Commands.push(socket, "select", :set_open, %{id: select_id, open: open})
  end
end
