defmodule Corex.Optimistic do
  @moduledoc """
  Apply a change on the client first, then confirm or roll it back.

  LiveView has no built-in way to say "I applied your change but the server
  refused it". Without one, a component either waits for a round trip before
  showing anything (laggy) or shows the change and lets it silently diverge
  (wrong). This module adds the missing half of the contract:

    * the client applies the change immediately and keeps the value it had
      before, tagged with a `ref`
    * the server answers `{:ok, ref}` to keep it, or `{:error, ref, reason}` to
      roll it back
    * a reply that never arrives leaves the client value in place, which is the
      same as the current behaviour

  ## Server side

      def handle_event("rename", %{"value" => value}, socket) do
        ref = Corex.Optimistic.ref()

        case Items.rename(socket.assigns.item, value) do
          {:ok, item} -> {:noreply, Corex.Optimistic.confirm(socket, ref, item)}
          {:error, reason} -> {:noreply, Corex.Optimistic.reject(socket, ref, reason)}
        end
      end

  ## Client side

  Any Corex hook accepts `corex:<scope>:apply` with `{ref, props}` and
  `corex:<scope>:settle` with `{ref, ok, reason}`. Components that expose a
  value (slider, toggle, checkbox, select, combobox, tags input, editable) wire
  it in `Corex.Optimistic.Client`.
  """

  alias Phoenix.LiveView
  alias Phoenix.LiveView.JS

  @prefix "optimistic"

  @doc "A ref the server echoes back so the client can match the reply."
  @spec ref() :: String.t()
  def ref do
    "#{@prefix}-#{System.unique_integer([:positive, :monotonic])}"
  end

  @doc """
  Tells the client to keep the value it applied optimistically.

  `payload` is optional extra data for the page, such as the saved record.
  """
  @spec confirm(Phoenix.LiveView.Socket.t(), String.t(), map()) ::
          Phoenix.LiveView.Socket.t()
  def confirm(socket, ref, payload \\ %{}) when is_binary(ref) do
    LiveView.push_event(socket, "corex:optimistic:settle", %{
      ref: ref,
      ok: true,
      payload: payload
    })
  end

  @doc """
  Tells the client to restore the value it had before the change.
  """
  @spec reject(Phoenix.LiveView.Socket.t(), String.t(), term()) :: Phoenix.LiveView.Socket.t()
  def reject(socket, ref, reason) when is_binary(ref) do
    LiveView.push_event(socket, "corex:optimistic:settle", %{
      ref: ref,
      ok: false,
      reason: reason
    })
  end

  @doc """
  Applies a change on the client without waiting for the server.

  Use it when the same interaction also pushes an event the server will
  confirm, so the user sees the result immediately.
  """
  @spec apply(String.t(), map()) :: Phoenix.LiveView.JS.t()
  def apply(component_id, props) when is_binary(component_id) and is_map(props) do
    JS.dispatch("corex:optimistic:apply",
      to: Corex.Selectors.css_id(component_id),
      detail: %{ref: ref(), props: props},
      bubbles: false
    )
  end
end
