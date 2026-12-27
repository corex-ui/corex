defmodule Corex.Toast do
  @moduledoc ~S'''
  Toast notifications for Phoenix LiveView. Behavior follows [Zag.js Toast](https://zagjs.com/components/react/toast).
  Replace layout flash groups with `<.toast_group>` and drive toasts from LiveView or the client API.

  ## Anatomy

  ```heex
  <.toast_group id="layout-toast" flash={%{}} class="toast">
    <:loading>
      <.heroicon name="hero-arrow-path" />
    </:loading>
  </.toast_group>
  ```

  Events, forms, API, and styling live in the [toast guide](components/toast.html).
  '''
  @doc type: :component
  use Phoenix.Component

  import Corex.Api.Doc

  alias Corex.Flash
  alias Corex.Selectors
  alias Corex.Spec.Commands
  alias Corex.Toast.Connect
  alias Corex.Toast.Payload, as: ToastPayload
  alias Corex.Toast.Translation
  alias Phoenix.LiveView.JS

  defp toast_duration_dispatch_string(:infinity), do: "Infinity"
  defp toast_duration_dispatch_string(v), do: v

  defp toast_dispatch_type_string(:info), do: "info"
  defp toast_dispatch_type_string(:success), do: "success"
  defp toast_dispatch_type_string(:error), do: "error"
  defp toast_dispatch_type_string(_), do: nil

  defp toast_dispatch_type_str(type, fallback) do
    case toast_dispatch_type_string(type) do
      nil -> fallback
      s -> s
    end
  end

  defp assign_toast_dispatch_strings(assigns, type_fallback) do
    assigns
    |> assign(:type_str, toast_dispatch_type_str(assigns.type, type_fallback))
    |> assign(:duration_str, toast_duration_dispatch_string(assigns.duration))
  end

  @doc type: :component
  @doc """
  Renders a toast group (toaster) that manages multiple toast notifications.

  This component should be rendered once in your layout.

  ## Anatomy

  ```heex
   <.toast_group id="layout-toast" class="toast" flash={@flash}>
    <:loading>
      <.heroicon name="hero-arrow-path" />
    </:loading>
  </.toast_group>
  ```

  ## Flash Messages
  You can use the `flash` attribute to display flash messages as toasts.
  Optional `flash_info` and `flash_error` accept maps with atom keys `title`, `type`, and `duration` for defaults when rendering info and error flashes.
  The description comes from the Phoenix flash message.

  ```heex
  <.toast_group
  id="layout-toast"
  class="toast"
  flash={@flash}
  flash_info={%{title: "Success", type: :success, duration: 5000}}
  flash_error={%{title: "Error", type: :error, duration: :infinity}}/>
  ```

  """
  attr(:id, :string, required: true, doc: "The id of the toast group")

  attr(:placement, :string,
    default: "bottom-end",
    values: ~W(top-start top top-end bottom-start bottom bottom-end),
    doc: "Where toasts appear on screen"
  )

  attr(:overlap, :boolean, default: true, doc: "Whether toasts can overlap")
  attr(:max, :integer, default: 5, doc: "Maximum number of visible toasts")
  attr(:gap, :integer, default: nil, doc: "Gap between toasts in pixels")
  attr(:offset, :string, default: nil, doc: "Offset from viewport edge")
  attr(:pause_on_page_idle, :boolean, default: false, doc: "Pause duration when page is idle")
  attr(:flash, :map, default: %{}, doc: "The map of flash messages to display as toasts")

  attr(:flash_info, :any,
    default: nil,
    doc:
      "Defaults for `:info` flashes: [`Corex.Flash.Info`](Corex.Flash.Info.html), map, or omit for translation defaults"
  )

  attr(:flash_error, :any,
    default: nil,
    doc:
      "Defaults for `:error` flashes: [`Corex.Flash.Error`](Corex.Flash.Error.html), map, or omit for translation defaults"
  )

  attr(:translation, Corex.Toast.Translation,
    default: nil,
    doc: "Override default titles for info/error flash messages"
  )

  slot :loading,
    doc: "the loading spinner icon to display when duration is infinity" do
    attr(:class, :string, required: false)
  end

  slot(:close,
    doc: "content placed in each toast close button (hidden template, cloned in the client)"
  )

  attr(:rest, :global)

  def toast_group(assigns) do
    info_flash = Phoenix.Flash.get(assigns.flash, :info)
    error_flash = Phoenix.Flash.get(assigns.flash, :error)

    translation = Translation.resolve(assigns[:translation])

    flash_info =
      Map.get(assigns, :flash_info) ||
        %Flash.Info{title: translation.info, type: :info, duration: 5000}

    flash_error =
      Map.get(assigns, :flash_error) ||
        %Flash.Error{title: translation.error, type: :error, duration: 5000}

    assigns =
      assigns
      |> assign_new(:loading, fn -> [] end)
      |> assign_new(:close, fn -> [] end)
      |> assign(:info_flash, info_flash)
      |> assign(:error_flash, error_flash)
      |> assign(:flash_info, flash_info)
      |> assign(:flash_error, flash_error)

    ~H"""
    <div
      id={@id}
      phx-hook="Toast"
      data-placement={@placement}
      data-max={@max}
      data-gap={@gap}
      data-offset={@offset}
      data-overlap={@overlap}
      data-flash-info={@info_flash}
      data-flash-info-title={@flash_info.title}
      data-flash-error={@error_flash}
      data-flash-error-title={@flash_error.title}
      data-flash-info-duration={@flash_info.duration}
      data-flash-error-duration={@flash_error.duration}
      {@rest}
    >
      <div
        {Connect.group(%{id: @id})}
      >
      </div>
      <div data-toast-item-template hidden>
        <span data-toast-ghost-before></span>
        <div data-toast-content>
          <div data-toast-progressbar></div>
          <div data-toast-header>
            <div data-toast-loading-spinner style="display: none;"></div>
            <div data-toast-title></div>
            <button type="button" data-toast-close-trigger></button>
          </div>
          <div data-toast-description></div>
          <div data-toast-actions>
            <button type="button" data-toast-action-trigger hidden></button>
          </div>
        </div>
        <span data-toast-ghost-after></span>
      </div>
      <div :if={@loading != []} id={"#{@id}-loading-icon"} data-loading-icon-template style="display: none;">
        {render_slot(@loading)}
      </div>
      <div :if={@close != []} id={"#{@id}-close-icon"} data-close-icon-template style="display: none;">
        {render_slot(@close)}
      </div>
      <div
        :if={@info_flash}
        phx-mounted={create(@id, @flash_info.title, @info_flash, @flash_info.type, [duration: @flash_info.duration])}
      >
      </div>
      <div
        :if={@error_flash}
        phx-mounted={create(@id, @flash_error.title, @error_flash, @flash_error.type, [duration: @flash_error.duration])}
      >
      </div>
    </div>

    """
  end

  @doc type: :component
  @doc """
  Renders a div that creates a toast notification when a client error occurs.

  This component should be placed in your layout and will automatically
  create a toast when Phoenix LiveView detects a client-side connection error.

  ## Anatomy

      <.toast_client_error
        toast_group_id="layout-toast"
        title="We can't find the internet"
        description="Attempting to reconnect"
        type={:loading}
        duration={:infinity}
      />
  """
  attr(:id, :string, default: "client-error-toast")
  attr(:toast_group_id, :string, required: true)
  attr(:title, :string, required: true)
  attr(:description, :string, default: nil)
  attr(:type, :atom, default: :info, values: [:info, :success, :error])
  attr(:duration, :any, default: :infinity)

  def toast_client_error(assigns) do
    assigns = assign_toast_dispatch_strings(assigns, "info")

    ~H"""
    <div
      id={@id}
      phx-disconnected={
        JS.remove_attribute("hidden", to: Selectors.css_id(@id))
        |> JS.dispatch("corex:toast:create",
          to: Selectors.css_id(@toast_group_id),
          detail: %{
            group_id: @toast_group_id,
            title: @title,
            description: @description,
            type: @type_str,
            duration: @duration_str,
            loading: true
          }
        )
      }
      phx-connected={JS.set_attribute({"hidden", ""}, to: Selectors.css_id(@id))}
      hidden
    >
    </div>
    """
  end

  @doc type: :component
  @doc """
  Renders a div that creates a toast notification when a server error occurs.

  This component should be placed in your layout and will automatically
  create a toast when Phoenix LiveView detects a server-side connection error.

  ## Anatomy

      <.toast_server_error
        toast_group_id="layout-toast"
        title="Something went wrong!"
        description="Attempting to reconnect"
        type={:error}
        duration={:infinity}
      />
  """
  attr(:id, :string, default: "server-error-toast")
  attr(:toast_group_id, :string, required: true)
  attr(:title, :string, required: true)
  attr(:description, :string, default: nil)
  attr(:type, :atom, default: :error, values: [:info, :success, :error])
  attr(:duration, :any, default: :infinity)

  def toast_server_error(assigns) do
    assigns = assign_toast_dispatch_strings(assigns, "error")

    ~H"""
    <div
      id={@id}
      phx-disconnected={
        JS.remove_attribute("hidden", to: Selectors.css_id(@id))
        |> JS.dispatch("corex:toast:create",
          to: Selectors.css_id(@toast_group_id),
          detail: %{
            group_id: @toast_group_id,
            title: @title,
            description: @description,
            type: @type_str,
            duration: @duration_str,
            loading: true
          }
        )
      }
      phx-connected={JS.set_attribute({"hidden", ""}, to: Selectors.css_id(@id))}
      hidden
    >
    </div>
    """
  end

  @doc type: :component
  @doc """
  Renders a div that creates a toast notification when the connection is restored.

  This component should be placed in your layout and will automatically
  create a toast when Phoenix LiveView detects that the connection has been restored.

  ## Anatomy

      <.toast_connected
        toast_group_id="layout-toast"
        title="Connection restored"
        description="You're back online"
        type={:success}
      />
  """
  attr(:id, :string, default: "connected-toast")
  attr(:toast_group_id, :string, required: true)
  attr(:title, :string, required: true)
  attr(:description, :string, default: nil)
  attr(:type, :atom, default: :success, values: [:info, :success, :error])
  attr(:duration, :any, default: 5000)

  def toast_connected(assigns) do
    assigns = assign_toast_dispatch_strings(assigns, "success")

    ~H"""
    <div
      id={@id}
      phx-connected={
        JS.dispatch("corex:toast:create",
          to: Selectors.css_id(@toast_group_id),
          detail: %{
            group_id: @toast_group_id,
            title: @title,
            description: @description,
            type: @type_str,
            duration: @duration_str
          }
        )
      }
      hidden
    >
    </div>
    """
  end

  @doc type: :component
  @doc """
  Renders a div that creates a toast notification when the connection is lost.

  This component should be placed in your layout and will automatically
  create a toast when Phoenix LiveView detects that the connection has been lost.

  ## Anatomy

      <.toast_disconnected
        toast_group_id="layout-toast"
        title="Connection lost"
        description="Attempting to reconnect"
        type={:info}
        duration={:infinity}
      />
  """
  attr(:id, :string, default: "disconnected-toast")
  attr(:toast_group_id, :string, required: true)
  attr(:title, :string, required: true)
  attr(:description, :string, default: nil)
  attr(:type, :atom, default: :info, values: [:info, :success, :error])
  attr(:duration, :any, default: :infinity)

  def toast_disconnected(assigns) do
    assigns = assign_toast_dispatch_strings(assigns, "info")

    ~H"""
    <div
      id={@id}
      phx-disconnected={
        JS.dispatch("corex:toast:create",
          to: Selectors.css_id(@toast_group_id),
          detail: %{
            group_id: @toast_group_id,
            title: @title,
            description: @description,
            type: @type_str,
            duration: @duration_str,
            loading: true
          }
        )
      }
      hidden
    >
    </div>
    """
  end

  api_doc(
    "Append a toast from `phx-click`. Dispatches `corex:toast:create` on the toast group host (`id`). Optional keyword `opts`: `:id`, `:duration`, `:loading`, `:priority`. Prefer `create/6` when you need `:action`."
  )

  @spec create(
          String.t(),
          term(),
          term(),
          term(),
          keyword()
        ) :: Phoenix.LiveView.JS.t()
  @spec create(
          Phoenix.LiveView.Socket.t(),
          String.t(),
          term(),
          term(),
          term(),
          keyword()
        ) :: Phoenix.LiveView.Socket.t()
  def create(toast_group_id, title, description, type, opts)
      when is_binary(toast_group_id) and is_list(opts) do
    detail =
      title
      |> ToastPayload.create_detail(description, type, opts)
      |> Map.put(:group_id, toast_group_id)

    Commands.dispatch(toast_group_id, "toast", :create, detail)
  end

  api_doc(
    "Append a toast from `handle_event` (`toast_create`). Payload includes `group_id` plus Zag fields assembled from the same arguments. Use this path for `:action` (client `create/5` ignores it)."
  )

  def create(socket, toast_group_id, title, description, type, opts \\ [])
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(toast_group_id) and
             is_list(opts) do
    data = ToastPayload.create_server_data(toast_group_id, title, description, type, opts)
    Commands.push(socket, "toast", :create, data)
  end

  api_doc(
    "Patch an existing toast from `phx-click`. Dispatches `corex:toast:update` with `detail.id` and optional fields from `attrs` (map or keyword list)."
  )

  @spec update(String.t(), String.t(), keyword()) :: Phoenix.LiveView.JS.t()
  @spec update(Phoenix.LiveView.Socket.t(), String.t(), String.t(), keyword()) ::
          Phoenix.LiveView.Socket.t()
  def update(toast_group_id, toast_id, attrs)
      when is_binary(toast_group_id) and is_binary(toast_id) and (is_map(attrs) or is_list(attrs)) do
    detail =
      toast_id
      |> ToastPayload.update_detail(attrs)
      |> Map.put(:group_id, toast_group_id)

    Commands.dispatch(toast_group_id, "toast", :update, detail)
  end

  api_doc("Patch an existing toast from `handle_event` (`toast_update`).")

  def update(socket, toast_group_id, toast_id, attrs)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(toast_group_id) and
             is_binary(toast_id) and
             (is_map(attrs) or is_list(attrs)) do
    data = ToastPayload.update_server_data(toast_group_id, toast_id, attrs)
    Commands.push(socket, "toast", :update, data)
  end

  api_doc(
    "Remove a toast immediately from `phx-click`. Dispatches `corex:toast:remove` with `detail.id`."
  )

  @spec remove(String.t(), String.t()) :: Phoenix.LiveView.JS.t()
  @spec remove(Phoenix.LiveView.Socket.t(), String.t(), String.t()) :: Phoenix.LiveView.Socket.t()
  def remove(toast_group_id, toast_id) when is_binary(toast_group_id) and is_binary(toast_id) do
    Commands.dispatch(toast_group_id, "toast", :remove, %{
      group_id: toast_group_id,
      id: toast_id
    })
  end

  api_doc("Remove a toast immediately from `handle_event` (`toast_remove`).")

  def remove(socket, toast_group_id, toast_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(toast_group_id) and
             is_binary(toast_id) do
    Commands.push(socket, "toast", :remove, %{
      group_id: toast_group_id,
      id: toast_id
    })
  end

  api_doc(
    "Begin dismiss animation from `phx-click`. Dispatches `corex:toast:dismiss` with `detail.id`."
  )

  @spec dismiss(String.t(), String.t()) :: Phoenix.LiveView.JS.t()
  @spec dismiss(Phoenix.LiveView.Socket.t(), String.t(), String.t()) ::
          Phoenix.LiveView.Socket.t()
  def dismiss(toast_group_id, toast_id) when is_binary(toast_group_id) and is_binary(toast_id) do
    Commands.dispatch(toast_group_id, "toast", :dismiss, %{
      group_id: toast_group_id,
      id: toast_id
    })
  end

  api_doc("Begin dismiss animation from `handle_event` (`toast_dismiss`).")

  def dismiss(socket, toast_group_id, toast_id)
      when is_struct(socket, Phoenix.LiveView.Socket) and is_binary(toast_group_id) and
             is_binary(toast_id) do
    Commands.push(socket, "toast", :dismiss, %{
      group_id: toast_group_id,
      id: toast_id
    })
  end
end
