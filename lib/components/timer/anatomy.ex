defmodule Corex.Timer.Anatomy do
  @moduledoc false

  defmodule Props do
    @moduledoc false
    @enforce_keys [:id]

    defstruct [
      :id,
      countdown: false,
      start_ms: 0,
      target_ms: nil,
      auto_start: true,
      interval: 1000,
      on_tick: nil,
      on_tick_client: nil,
      on_complete: nil,
      on_complete_client: nil,
      dir: nil,
      orientation: "horizontal",
      collapse_leading_zeros: nil,
      segments: nil,
      translation: nil
    ]

    @type t :: %__MODULE__{
            id: String.t(),
            countdown: boolean(),
            start_ms: non_neg_integer(),
            target_ms: non_neg_integer() | nil,
            auto_start: boolean(),
            interval: non_neg_integer(),
            on_tick: String.t() | nil,
            on_tick_client: String.t() | nil,
            on_complete: String.t() | nil,
            on_complete_client: String.t() | nil,
            dir: String.t() | nil,
            orientation: String.t(),
            collapse_leading_zeros: boolean() | nil,
            segments: list(atom()) | nil,
            translation: Corex.Timer.Translation.t() | nil
          }
  end

  defmodule Root do
    @moduledoc false
    defstruct [:id, dir: nil, orientation: "horizontal"]

    @type t :: %__MODULE__{
            id: String.t(),
            dir: String.t() | nil,
            orientation: String.t()
          }

    @ignored_attrs ["data-orientation", "id", "data-scope", "data-part"]
    def ignored_attrs, do: @ignored_attrs
  end

  defmodule Area do
    @moduledoc false
    defstruct [:id, dir: nil, orientation: "horizontal"]

    @type t :: %__MODULE__{
            id: String.t(),
            dir: String.t() | nil,
            orientation: String.t()
          }

    @ignored_attrs [
      "data-timer-area",
      "data-orientation",
      "id",
      "role",
      "aria-label",
      "aria-atomic",
            "data-part"
    ]

    def ignored_attrs, do: @ignored_attrs
  end

  defmodule Control do
    @moduledoc false
    defstruct [:id, dir: nil, orientation: "horizontal"]

    @type t :: %__MODULE__{
            id: String.t(),
            dir: String.t() | nil,
            orientation: String.t()
          }

    @ignored_attrs ["data-orientation", "id", "data-scope", "data-part"]
    def ignored_attrs, do: @ignored_attrs
  end

  defmodule Item do
    @moduledoc false
    defstruct [:id, :type, :value, dir: nil, orientation: "horizontal", hidden: false]

    @type t :: %__MODULE__{
            id: String.t(),
            type: String.t() | nil,
            value: non_neg_integer() | nil,
            dir: String.t() | nil,
            orientation: String.t(),
            hidden: boolean()
          }

    @ignored_attrs [
      "data-timer-item",
      "id",
      "data-type",
      "style",
      "data-orientation",
                  "data-value",
      "data-plain",
      "data-state",
      "hidden",
      "aria-hidden"
    ]

    def ignored_attrs, do: @ignored_attrs
  end

  defmodule ItemLabel do
    @moduledoc false
    defstruct [:id, :type, dir: nil, orientation: "horizontal"]

    @type t :: %__MODULE__{
            id: String.t(),
            type: String.t() | nil,
            dir: String.t() | nil,
            orientation: String.t()
          }

    @ignored_attrs [
      "data-timer-item-label",
      "id",
      "data-type",
      "data-orientation",
                  "aria-labelledby",
      "aria-label"
    ]

    def ignored_attrs, do: @ignored_attrs
  end

  defmodule Segment do
    @moduledoc false
    defstruct [:id, :type, hidden: false]

    @type t :: %__MODULE__{
            id: String.t(),
            type: String.t() | nil,
            hidden: boolean()
          }

    @ignored_attrs ["hidden", "id", "data-type"]
    def ignored_attrs, do: @ignored_attrs
  end

  defmodule Separator do
    @moduledoc false
    defstruct [:id, dir: nil, orientation: "horizontal", hidden: false]

    @type t :: %__MODULE__{
            id: String.t(),
            dir: String.t() | nil,
            orientation: String.t(),
            hidden: boolean()
          }

    @ignored_attrs [
      "data-timer-separator",
      "id",
      "aria-hidden",
      "data-orientation",
      "hidden",
            "data-part"
    ]

    def ignored_attrs, do: @ignored_attrs
  end

  defmodule ActionTrigger do
    @moduledoc false
    defstruct [:action, :id, hidden: false, dir: nil, orientation: "horizontal"]

    @type t :: %__MODULE__{
            action: String.t() | nil,
            id: String.t(),
            hidden: boolean(),
            dir: String.t() | nil,
            orientation: String.t()
          }

    @ignored_attrs [
      "data-timer-action-trigger",
      "hidden",
      "type",
      "aria-label",
      "data-action",
      "data-orientation",
      "id",
      "disabled",
      "data-disabled",
                  "tabindex",
      "tabIndex"
    ]

    def ignored_attrs, do: @ignored_attrs
  end
end
