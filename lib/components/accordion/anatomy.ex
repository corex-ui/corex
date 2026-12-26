defmodule Corex.Accordion.Anatomy do
  @moduledoc false

  defmodule Props do
    @moduledoc false
    @enforce_keys [:id]

    defstruct [
      :id,
      value: [],
      controlled: false,
      collapsible: true,
      multiple: true,
      orientation: "vertical",
      dir: nil,
      on_value_change: nil,
      on_value_change_client: nil,
      on_focus_change: nil,
      on_focus_change_client: nil,
      animation: "js",
      animation_options: %Corex.Animation.Height{}
    ]

    @type t :: %__MODULE__{
            id: String.t(),
            value: list(String.t()),
            controlled: boolean(),
            collapsible: boolean(),
            multiple: boolean(),
            orientation: String.t(),
            dir: String.t() | nil,
            on_value_change: String.t(),
            on_value_change_client: String.t(),
            on_focus_change: String.t(),
            on_focus_change_client: String.t(),
            animation: String.t(),
            animation_options: Corex.Animation.Height.t()
          }
  end

  defmodule Root do
    @moduledoc false
    defstruct [:id, orientation: "vertical", dir: nil]

    @type t :: %__MODULE__{
            id: String.t(),
            orientation: String.t(),
            dir: String.t() | nil
          }
  end

  defmodule Item do
    @moduledoc false
    defstruct [
      :id,
      orientation: "vertical",
      dir: nil,
      values: [],
      value: nil,
      disabled: false,
      animation: "instant",
      label: nil,
      data: %{}
    ]

    @type t :: %__MODULE__{
            id: String.t(),
            data: map(),
            orientation: String.t(),
            dir: String.t() | nil,
            value: String.t() | nil,
            disabled: boolean(),
            values: list(String.t()),
            animation: String.t(),
            label: String.t() | nil
          }
  end

  defmodule ItemTrigger do
    @moduledoc false
  end

  defmodule ItemContent do
    @moduledoc false
  end

  defmodule ItemIndicator do
    @moduledoc false
  end
end
