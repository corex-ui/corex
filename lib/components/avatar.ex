defmodule Corex.Avatar do
  @moduledoc ~S'''
  Avatar image with fallback for Phoenix LiveView. Behavior follows [Zag.js Avatar](https://zagjs.com/components/react/avatar).

  ## Anatomy

  ```heex
  <.avatar id="avatar-1" src="" class="avatar">
    <:fallback>
      <span class="font-semibold">AB</span>
    </:fallback>
  </.avatar>
  ```

  Events, forms, API, and styling live in the [avatar guide](components/avatar.html).
  '''
  @doc type: :component
  use Phoenix.Component

  use Corex.Component, :api

  import Corex.Api.Doc

  alias Corex.Avatar.Connect
  alias Corex.Spec.Commands

  attr(:id, :string, required: false, doc: "The id of the avatar")
  attr(:src, :string, default: nil, doc: "Image source URL")
  attr(:alt, :string, default: "", doc: "Alternative text for the image")
  attr(:dir, :string, default: nil, values: [nil, "ltr", "rtl"], doc: "Direction")

  attr(:pending, :boolean,
    default: false,
    doc:
      "When true, renders only the loading UI (`:loading` slot or `avatar_skeleton/1`), without the Avatar hook."
  )

  attr(:on_status_change, :string,
    default: nil,
    doc: "Server event when image load status changes"
  )

  attr(:on_status_change_client, :string,
    default: nil,
    doc: "Client event when image load status changes"
  )

  attr(:rest, :global)

  slot :loading,
    required: false,
    doc: "Custom loading content when `pending` is true. Overrides default `avatar_skeleton/1`." do
    attr(:class, :string, required: false)
  end

  slot :fallback,
    required: false,
    doc: "Content for the fallback part when the image is absent or not yet shown." do
    attr(:class, :string, required: false)
  end

  slot :value,
    required: false,
    doc:
      "Optional replacement for `:fallback` inner content. Use `:let={value}`  -  `value` is the image `src` (or `nil`)." do
    attr(:class, :string, required: false)
  end

  def avatar(assigns) do
    assigns =
      assigns
      |> Corex.FormField.require_id!("Corex component (avatar)")
      |> assign_new(:dir, fn -> nil end)

    ~H"""
    <div :if={@pending} id={@id} {@rest}>
      <div :if={@loading != []}>
        {render_slot(@loading)}
      </div>
      <.avatar_skeleton :if={@loading == []} id={@id} {@rest} />
    </div>

    <div
      :if={not @pending}
      id={@id}
      phx-hook="Avatar"
      dir={@dir}
      data-src={@src}
      {Corex.Hook.loading()}
      {@rest}
      {Connect.props(%{
        id: @id,
        dir: @dir,
        on_status_change: @on_status_change,
        on_status_change_client: @on_status_change_client
      })}
    >
      <div
        {Connect.root(%{id: @id, dir: @dir})}
      >
        <span
          {Connect.fallback(%{id: @id, dir: @dir})}
        >
          {if @value != [], do: render_slot(@value, @src), else: render_slot(@fallback)}
        </span>
        <img
          :if={@src}
          alt={@alt}
          {Connect.image(%{id: @id, src: @src, dir: @dir})}
        />
        <span
          :if={@src}
          {Connect.skeleton(%{id: @id})}
        />
      </div>
    </div>
    """
  end

  @doc type: :component
  @doc """
  Static loading placeholder for use with `<.async_result>` or when `pending` is true without a `:loading` slot.
  """

  attr(:rest, :global)

  def avatar_skeleton(assigns) do
    ~H"""
    <div {@rest}>
      <div data-avatar-root data-loading>
        <span data-avatar-fallback aria-hidden="true"></span>
        <span data-avatar-skeleton></span>
      </div>
    </div>
    """
  end

  api_doc("Set the image `src` from a control (`phx-click`).")

  @spec set_src(String.t(), String.t()) :: Phoenix.LiveView.JS.t()
  @spec set_src(Phoenix.LiveView.Socket.t(), String.t(), String.t()) ::
          Phoenix.LiveView.Socket.t()
  def set_src(avatar_id, src) when is_binary(avatar_id) and is_binary(src) do
    Commands.dispatch(avatar_id, "avatar", :set_src, %{src: src})
  end

  api_doc("Set `src` from `handle_event`.")

  def set_src(socket, avatar_id, src)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(avatar_id) and is_binary(src) do
    Commands.push(socket, "avatar", :set_src, %{id: avatar_id, src: src})
  end

  @doc false
  @spec loaded(String.t()) :: Phoenix.LiveView.JS.t()
  @spec loaded(String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec loaded(Phoenix.LiveView.Socket.t(), String.t(), keyword()) :: Phoenix.LiveView.Socket.t()
  def loaded(avatar_id) when is_binary(avatar_id), do: loaded(avatar_id, [])

  api_doc(
    "Read image load status from `phx-click`. Optional `respond_to:` `:server` (default), `:client`, or `:both`."
  )

  def loaded(avatar_id, opts) when is_binary(avatar_id) and is_list(opts) do
    Commands.dispatch(avatar_id, "avatar", :loaded, respond_to_fields(opts))
  end

  api_doc(
    "Read load status from `handle_event`. Same `respond_to` behavior as [`loaded/2`](#loaded/2)."
  )

  def loaded(socket, avatar_id, opts \\ [])
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(avatar_id) and is_list(opts) do
    attrs =
      opts
      |> respond_to_fields()
      |> Map.new(fn {k, v} -> {to_string(k), v} end)

    Commands.push(socket, "avatar", :loaded, Map.merge(%{"id" => avatar_id}, attrs))
  end
end
