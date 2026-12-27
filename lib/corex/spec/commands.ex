defmodule Corex.Spec.Commands do
  @moduledoc false

  alias Corex.Selectors
  alias Corex.Spec
  alias Phoenix.LiveView
  alias Phoenix.LiveView.JS

  @spec event(String.t() | atom(), String.t() | atom()) :: String.t()
  def event(scope, command) do
    "corex:#{scope_name(scope)}:#{command_name(command)}"
  end

  @spec dispatch(String.t(), String.t() | atom(), String.t() | atom(), map()) :: JS.t()
  def dispatch(id, scope, command, detail \\ %{}) when is_binary(id) and is_map(detail) do
    fetch!(scope, command)

    JS.dispatch(event(scope, command),
      to: Selectors.css_id(id),
      detail: detail,
      bubbles: false
    )
  end

  @spec push(LiveView.Socket.t(), String.t() | atom(), String.t() | atom(), map()) ::
          LiveView.Socket.t()
  def push(socket, scope, command, payload)
      when is_struct(socket, LiveView.Socket) and is_map(payload) do
    fetch!(scope, command)
    LiveView.push_event(socket, event(scope, command), stringify_keys(payload))
  end

  @spec response(String.t() | atom(), String.t() | atom()) :: String.t()
  def response(scope, command) do
    event(scope, command) <> "-response"
  end

  @spec fetch!(String.t() | atom(), String.t() | atom()) :: map()
  def fetch!(scope, command) do
    spec = Spec.fetch!(scope)
    name = command |> to_string() |> String.replace("-", "_")

    case Map.fetch(spec.commands, name) do
      {:ok, entry} -> entry
      :error -> raise ArgumentError, "no command #{inspect(name)} for #{scope_name(scope)}"
    end
  end

  defp scope_name(scope), do: scope |> to_string() |> String.replace("_", "-")

  defp command_name(command), do: command |> to_string() |> String.replace("_", "-")

  defp stringify_keys(payload) do
    Map.new(payload, fn
      {key, value} when is_atom(key) -> {Atom.to_string(key), value}
      {key, value} -> {key, value}
    end)
  end
end
