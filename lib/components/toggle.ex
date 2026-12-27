defmodule Corex.Toggle do
  @moduledoc ~S'''
  Toggle button for Phoenix LiveView. Behavior follows [Zag.js Toggle](https://zagjs.com/components/react/toggle).

  ## Anatomy

  ```heex
  <.toggle id="toggle-1" class="toggle">
    lorem
  </.toggle>
  ```

  Events, forms, API, and styling live in the [toggle guide](components/toggle.html).
  '''
  @doc type: :component
  use Phoenix.Component

  import Corex.Api.Doc

  alias Corex.Spec.Commands
  alias Corex.Toggle.Connect

  attr(:id, :string, required: false)

  attr(:pressed, :boolean,
    default: nil,
    doc: "Initial or pressed state"
  )

  attr(:disabled, :boolean, default: false)

  attr(:dir, :string,
    default: nil,
    values: [nil, "ltr", "rtl"],
    doc: "When nil, derived from document"
  )

  attr(:on_pressed_change, :string, default: nil)
  attr(:on_pressed_change_client, :string, default: nil)

  attr(:rest, :global)

  slot(:inner_block, required: false)

  slot :indicator, required: false do
    attr(:class, :string, required: false)
  end

  def toggle(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (toggle)")
      |> assign_new(:dir, fn -> "ltr" end)

    ~H"""
    <div
      id={@id}
      phx-hook="Toggle"
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        pressed: @pressed,
        disabled: @disabled,
        dir: @dir,
        on_pressed_change: @on_pressed_change,
        on_pressed_change_client: @on_pressed_change_client
      })}
    >
      <button
        {Connect.root(%{id: @id, dir: @dir, pressed: @pressed, disabled: @disabled})}
      >
        <span
          :if={@indicator != []}
          class={Map.get(Enum.at(@indicator, 0), :class)}
          {Connect.indicator(%{id: @id, dir: @dir, pressed: @pressed, disabled: @disabled})}
        >
          {render_slot(@indicator)}
        </span>
        {render_slot(@inner_block)}
      </button>
    </div>
    """
  end

  api_doc("Set pressed state from a control (`phx-click`).")

  @spec set_pressed(String.t(), boolean()) :: Phoenix.LiveView.JS.t()
  @spec set_pressed(Phoenix.LiveView.Socket.t(), String.t(), boolean()) ::
          Phoenix.LiveView.Socket.t()
  def set_pressed(toggle_id, pressed) when is_binary(toggle_id) and is_boolean(pressed) do
    Commands.dispatch(toggle_id, "toggle", :set_pressed, %{pressed: pressed})
  end

  api_doc("Set pressed state from `handle_event`.")

  def set_pressed(socket, toggle_id, pressed)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(toggle_id) and
             is_boolean(pressed) do
    Commands.push(socket, "toggle", :set_pressed, %{
      id: toggle_id,
      pressed: pressed
    })
  end

  api_doc("Flip pressed state from a control (`phx-click`).")

  @spec toggle_pressed(String.t()) :: Phoenix.LiveView.JS.t()
  @spec toggle_pressed(Phoenix.LiveView.Socket.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def toggle_pressed(toggle_id) when is_binary(toggle_id) do
    Commands.dispatch(toggle_id, "toggle", :toggle_pressed, %{})
  end

  api_doc("Flip pressed state from `handle_event`.")

  def toggle_pressed(socket, toggle_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(toggle_id) do
    Commands.push(socket, "toggle", :toggle_pressed, %{id: toggle_id})
  end
end
