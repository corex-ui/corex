defmodule Corex.Menu.Api do
  @moduledoc false

  alias Corex.Spec.Commands

  def set_open(menu_id, open) when is_binary(menu_id) do
    Commands.dispatch(menu_id, "menu", :set_open, %{open: open})
  end

  def set_open(socket, menu_id, open)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(menu_id) do
    Commands.push(socket, "menu", :set_open, %{id: menu_id, open: open})
  end
end
