defmodule CorexWeb.Editable do
  use Phoenix.Component
  use E2eWeb.LiveCapture

  alias Corex.Editable
  alias Corex.Heroicon

  capture variants: [
            basic: %{
              class: "editable",
              value: "Click to edit"
            }
          ]

  defdelegate editable(assigns), to: Editable
  defdelegate heroicon(assigns), to: Heroicon
end
