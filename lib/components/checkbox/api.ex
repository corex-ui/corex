defmodule Corex.Checkbox.Api do
  @moduledoc false
  alias Corex.Spec.Commands

  def set_checked(checkbox_id, checked) when is_binary(checkbox_id) and is_boolean(checked) do
    Commands.dispatch(checkbox_id, "checkbox", :set_checked, %{checked: checked})
  end

  def set_checked(socket, checkbox_id, checked)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(checkbox_id) and
             is_boolean(checked) do
    Commands.push(socket, "checkbox", :set_checked, %{id: checkbox_id, checked: checked})
  end

  def set_checked_many(socket, checkbox_ids, checked)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_list(checkbox_ids) and
             is_boolean(checked) do
    ids = Enum.filter(checkbox_ids, &is_binary/1)
    Commands.push(socket, "checkbox", :set_checked_many, %{ids: ids, checked: checked})
  end

  def toggle_checked(checkbox_id) when is_binary(checkbox_id) do
    Commands.dispatch(checkbox_id, "checkbox", :toggle_checked)
  end

  def toggle_checked(socket, checkbox_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(checkbox_id) do
    Commands.push(socket, "checkbox", :toggle_checked, %{id: checkbox_id})
  end
end
