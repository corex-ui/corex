defmodule Corex.Combobox.Api do
  @moduledoc false

  alias Corex.Spec.Commands

  def set_value(combobox_id, value) when is_binary(combobox_id) do
    Commands.dispatch(combobox_id, "combobox", :set_value, %{
      value: Corex.Value.parse_string_list(value, "Corex.Combobox.set_value/2")
    })
  end

  def set_value(socket, combobox_id, value)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(combobox_id) do
    Commands.push(socket, "combobox", :set_value, %{
      id: combobox_id,
      value: Corex.Value.parse_string_list(value, "Corex.Combobox.set_value/2")
    })
  end

  def set_open(combobox_id, open) when is_binary(combobox_id) and is_boolean(open) do
    Commands.dispatch(combobox_id, "combobox", :set_open, %{open: open})
  end

  def set_open(socket, combobox_id, open)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(combobox_id) and
             is_boolean(open) do
    Commands.push(socket, "combobox", :set_open, %{id: combobox_id, open: open})
  end
end
