defmodule Corex.Spec.Data do
  @moduledoc """
  Generated component specs.

  Do not edit. Regenerate with:

      node assets/scripts/spec-gen.mjs

  Each entry maps a Zag part to the ownership class of every attribute the
  machine writes. See `Corex.Spec` for what the classes mean.
  """

  @specs %{
    "slider" => %{
      package: "@zag-js/slider",
      parts: %{
        "control" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure",
          "style" => "state"
        },
        "draggingIndicator" => %{
          "data-orientation" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "role" => "structure",
          "style" => "state"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure",
          "style" => "state"
        },
        "marker" => %{
          "data-disabled" => "state",
          "data-orientation" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "markerGroup" => %{
          "aria-hidden" => "structure",
          "data-orientation" => "props",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "range" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure",
          "style" => "state"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure",
          "style" => "state"
        },
        "thumb" => %{
          "aria-disabled" => "state",
          "aria-label" => "structure",
          "aria-labelledby" => "structure",
          "aria-orientation" => "structure",
          "aria-valuemax" => "state",
          "aria-valuemin" => "state",
          "aria-valuenow" => "state",
          "aria-valuetext" => "state",
          "data-disabled" => "state",
          "data-index" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "draggable" => "state",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "track" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure",
          "style" => "state"
        },
        "valueText" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure"
        }
      }
    },
    "toggle" => %{
      package: "@zag-js/toggle",
      parts: %{
        "indicator" => %{
          "data-disabled" => "state",
          "data-pressed" => "state",
          "data-state" => "state"
        },
        "root" => %{
          "aria-pressed" => "state",
          "data-disabled" => "state",
          "data-pressed" => "state",
          "data-state" => "state",
          "disabled" => "structure",
          "type" => "structure"
        }
      }
    }
  }

  @doc "Every generated spec, keyed by scope."
  @spec all() :: map()
  def all, do: @specs
end
