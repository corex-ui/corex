defmodule Corex.Spec.Data do
  @moduledoc """
  Generated component specs.

  Do not edit. Regenerate with:

      node assets/scripts/spec-gen.mjs

  Each entry maps a Zag part to the ownership class of every attribute the
  machine writes. See `Corex.Spec` for what the classes mean.
  """

  @specs %{
    "accordion" => %{
      package: "@zag-js/accordion",
      parts: %{
        "item" => %{
          "data-accordion-item" => "props",
          "data-disabled" => "state",
          "data-orientation" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "id" => "structure"
        },
        "itemContent" => %{
          "aria-labelledby" => "structure",
          "data-accordion-item-content" => "props",
          "data-disabled" => "state",
          "data-orientation" => "props",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure"
        },
        "itemHeader" => %{
          "data-accordion-item-header" => "props",
          "data-disabled" => "state",
          "data-orientation" => "props",
          "data-state" => "state",
          "dir" => "structure"
        },
        "itemIndicator" => %{
          "aria-hidden" => "structure",
          "data-accordion-item-indicator" => "props",
          "data-disabled" => "state",
          "data-orientation" => "props",
          "data-state" => "state",
          "dir" => "structure"
        },
        "itemTrigger" => %{
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "data-accordion-item-trigger" => "props",
          "data-controls" => "props",
          "data-orientation" => "props",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "type" => "structure"
        },
        "root" => %{
          "data-accordion-root" => "props",
          "data-orientation" => "props",
          "dir" => "structure"
        }
      }
    },
    "angle-slider" => %{
      package: "@zag-js/angle-slider",
      parts: %{
        "control" => %{
          "data-angle-slider-control" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "hiddenInput" => %{
          "data-angle-slider-hidden-input" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "name" => "structure",
          "type" => "structure",
          "value" => "structure"
        },
        "label" => %{
          "data-angle-slider-label" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure"
        },
        "marker" => %{
          "data-angle-slider-marker" => "props",
          "data-disabled" => "state",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "markerGroup" => %{"data-angle-slider-marker-group" => "props", "dir" => "structure"},
        "root" => %{
          "data-angle-slider-root" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "dir" => "structure",
          "style" => "state"
        },
        "thumb" => %{
          "aria-label" => "structure",
          "aria-labelledby" => "structure",
          "aria-valuemax" => "state",
          "aria-valuemin" => "state",
          "aria-valuenow" => "state",
          "data-angle-slider-thumb" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "track" => %{},
        "valueText" => %{"data-angle-slider-value-text" => "props", "dir" => "structure"}
      }
    },
    "avatar" => %{
      package: "@zag-js/avatar",
      parts: %{
        "fallback" => %{
          "data-avatar-fallback" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state"
        },
        "image" => %{
          "data-avatar-image" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state"
        },
        "root" => %{"data-avatar-root" => "props", "data-status" => "props", "dir" => "structure"}
      }
    },
    "carousel" => %{
      package: "@zag-js/carousel",
      parts: %{
        "autoplayTrigger" => %{
          "aria-label" => "structure",
          "data-carousel-autoplay-trigger" => "props",
          "data-orientation" => "props",
          "type" => "structure"
        },
        "control" => %{"data-carousel-control" => "props", "data-orientation" => "props"},
        "indicator" => %{
          "aria-label" => "structure",
          "data-carousel-indicator" => "props",
          "data-current" => "state",
          "data-index" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "type" => "structure"
        },
        "indicatorGroup" => %{
          "data-carousel-indicator-group" => "props",
          "data-orientation" => "props",
          "dir" => "structure"
        },
        "item" => %{
          "aria-hidden" => "structure",
          "aria-label" => "structure",
          "aria-roledescription" => "state",
          "data-carousel-item" => "props",
          "data-index" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "nextTrigger" => %{
          "aria-controls" => "structure",
          "aria-label" => "structure",
          "data-carousel-next-trigger" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "type" => "structure"
        },
        "previousTrigger" => %{
          "aria-controls" => "structure",
          "aria-label" => "structure",
          "data-carousel-previous-trigger" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "type" => "structure"
        },
        "progressText" => %{"data-carousel-progress-text" => "props"},
        "root" => %{
          "aria-roledescription" => "state",
          "data-carousel-root" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "viewport" => %{
          "aria-live" => "state",
          "data-carousel-viewport" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure",
          "style" => "state"
        }
      }
    },
    "checkbox" => %{
      package: "@zag-js/checkbox",
      parts: %{
        "control" => %{
          "aria-hidden" => "structure",
          "data-checkbox-control" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-state" => "state",
          "dir" => "structure"
        },
        "hiddenInput" => %{
          "aria-invalid" => "state",
          "aria-labelledby" => "structure",
          "checked" => "structure",
          "data-checkbox-hidden-input" => "props",
          "disabled" => "structure",
          "form" => "structure",
          "id" => "structure",
          "name" => "structure",
          "required" => "structure",
          "style" => "state",
          "type" => "structure",
          "value" => "structure"
        },
        "indicator" => %{
          "data-checkbox-indicator" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state"
        },
        "label" => %{
          "data-checkbox-label" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-state" => "state",
          "dir" => "structure",
          "id" => "structure"
        },
        "root" => %{
          "data-checkbox-root" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-state" => "state",
          "dir" => "structure",
          "for" => "structure"
        }
      }
    },
    "clipboard" => %{
      package: "@zag-js/clipboard",
      parts: %{
        "control" => %{"data-clipboard-control" => "props"},
        "indicator" => %{"data-clipboard-indicator" => "props", "hidden" => "state"},
        "input" => %{
          "data-clipboard-input" => "props",
          "data-readonly" => "state",
          "id" => "structure",
          "readonly" => "structure",
          "value" => "structure"
        },
        "label" => %{"data-clipboard-label" => "props", "for" => "structure", "id" => "structure"},
        "root" => %{"data-clipboard-root" => "props"},
        "trigger" => %{
          "aria-label" => "structure",
          "data-clipboard-trigger" => "props",
          "type" => "structure"
        }
      }
    },
    "collapsible" => %{
      package: "@zag-js/collapsible",
      parts: %{
        "content" => %{
          "data-collapsible" => "props",
          "data-collapsible-content" => "props",
          "data-disabled" => "state",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "style" => "state"
        },
        "indicator" => %{
          "data-collapsible-indicator" => "props",
          "data-disabled" => "state",
          "data-state" => "state",
          "dir" => "structure"
        },
        "root" => %{
          "data-collapsible-root" => "props",
          "data-disabled" => "state",
          "data-state" => "state",
          "dir" => "structure"
        },
        "trigger" => %{
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "data-collapsible-trigger" => "props",
          "data-disabled" => "state",
          "data-state" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "type" => "structure"
        }
      }
    },
    "color-picker" => %{
      package: "@zag-js/color-picker",
      parts: %{
        "area" => %{
          "data-color-picker-area" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "role" => "structure",
          "style" => "state"
        },
        "areaBackground" => %{
          "data-color-picker-area-background" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "style" => "state"
        },
        "areaThumb" => %{
          "aria-disabled" => "state",
          "aria-invalid" => "state",
          "aria-label" => "structure",
          "aria-roledescription" => "state",
          "aria-valuemax" => "state",
          "aria-valuemin" => "state",
          "aria-valuenow" => "state",
          "aria-valuetext" => "state",
          "data-color-picker-area-thumb" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "channelInput" => %{
          "aria-invalid" => "state",
          "aria-label" => "structure",
          "autocomplete" => "structure",
          "data-channel" => "props",
          "data-color-picker-channel-input" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "max" => "structure",
          "min" => "structure",
          "readonly" => "structure",
          "spellcheck" => "structure",
          "step" => "structure",
          "style" => "state",
          "type" => "structure",
          "value" => "structure"
        },
        "channelSlider" => %{
          "data-channel" => "props",
          "data-color-picker-channel-slider" => "props",
          "data-orientation" => "props",
          "role" => "structure",
          "style" => "state"
        },
        "channelSliderLabel" => %{
          "data-channel" => "props",
          "data-color-picker-channel-slider-label" => "props",
          "style" => "state"
        },
        "channelSliderThumb" => %{
          "aria-disabled" => "state",
          "aria-invalid" => "state",
          "aria-label" => "structure",
          "aria-orientation" => "structure",
          "aria-valuemax" => "state",
          "aria-valuemin" => "state",
          "aria-valuenow" => "state",
          "aria-valuetext" => "state",
          "data-channel" => "props",
          "data-color-picker-channel-slider-thumb" => "props",
          "data-disabled" => "state",
          "data-orientation" => "props",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "channelSliderTrack" => %{
          "data-channel" => "props",
          "data-color-picker-channel-slider-track" => "props",
          "data-orientation" => "props",
          "role" => "structure",
          "style" => "state"
        },
        "channelSliderValueText" => %{
          "data-channel" => "props",
          "data-color-picker-channel-slider-value-text" => "props"
        },
        "content" => %{
          "aria-labelledby" => "structure",
          "data-align" => "props",
          "data-color-picker-content" => "props",
          "data-placement" => "state",
          "data-side" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "control" => %{
          "data-color-picker-control" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-state" => "state",
          "dir" => "structure"
        },
        "eyeDropperTrigger" => %{
          "aria-label" => "structure",
          "data-color-picker-eye-dropper-trigger" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-unsupported" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "type" => "structure"
        },
        "formatSelect" => %{
          "aria-label" => "structure",
          "data-color-picker-format-select" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "value" => "structure"
        },
        "formatTrigger" => %{
          "aria-label" => "structure",
          "data-color-picker-format-trigger" => "props",
          "dir" => "structure",
          "type" => "structure"
        },
        "gamutOverlay" => %{
          "aria-hidden" => "structure",
          "data-color-picker-gamut-overlay" => "props",
          "data-state" => "state",
          "preserveAspectRatio" => "structure",
          "style" => "state",
          "viewBox" => "structure",
          "xmlns" => "structure"
        },
        "hiddenInput" => %{
          "data-color-picker-hidden-input" => "props",
          "disabled" => "structure",
          "id" => "structure",
          "name" => "structure",
          "readonly" => "structure",
          "required" => "structure",
          "style" => "state",
          "tabindex" => "state",
          "type" => "structure",
          "value" => "structure"
        },
        "label" => %{
          "data-color-picker-label" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure"
        },
        "positioner" => %{
          "data-color-picker-positioner" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "root" => %{
          "data-color-picker-root" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "dir" => "structure",
          "style" => "state"
        },
        "swatch" => %{
          "data-color-picker-swatch" => "props",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "swatchGroup" => %{"data-color-picker-swatch-group" => "props", "role" => "structure"},
        "swatchIndicator" => %{
          "data-color-picker-swatch-indicator" => "props",
          "dir" => "structure",
          "hidden" => "state"
        },
        "swatchTrigger" => %{
          "aria-label" => "structure",
          "aria-pressed" => "state",
          "data-color-picker-swatch-trigger" => "props",
          "data-disabled" => "state",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "style" => "state",
          "type" => "structure"
        },
        "transparencyGrid" => %{
          "data-color-picker-transparency-grid" => "props",
          "style" => "state"
        },
        "trigger" => %{
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "aria-haspopup" => "structure",
          "aria-label" => "structure",
          "aria-labelledby" => "structure",
          "data-align" => "props",
          "data-color-picker-trigger" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-placement" => "state",
          "data-readonly" => "state",
          "data-side" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "style" => "state",
          "type" => "structure"
        },
        "valueText" => %{
          "data-color-picker-value-text" => "props",
          "data-disabled" => "state",
          "dir" => "structure"
        }
      }
    },
    "combobox" => %{
      package: "@zag-js/combobox",
      parts: %{
        "chip" => %{
          "aria-disabled" => "state",
          "data-combobox-chip" => "props",
          "data-disabled" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure",
          "tabindex" => "state"
        },
        "chipGroup" => %{
          "aria-labelledby" => "structure",
          "data-combobox-chip-group" => "props",
          "data-disabled" => "state",
          "dir" => "structure",
          "role" => "structure"
        },
        "chipRemoveTrigger" => %{
          "aria-label" => "structure",
          "data-combobox-chip-remove-trigger" => "props",
          "data-disabled" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "tabindex" => "state",
          "type" => "structure"
        },
        "clearTrigger" => %{
          "aria-controls" => "structure",
          "aria-label" => "structure",
          "data-combobox-clear-trigger" => "props",
          "data-invalid" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "hidden" => "state",
          "tabindex" => "state",
          "type" => "structure"
        },
        "content" => %{
          "data-align" => "props",
          "data-combobox-content" => "props",
          "data-placement" => "state",
          "data-side" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "control" => %{
          "data-combobox-control" => "props",
          "data-disabled" => "state",
          "data-focus" => "state",
          "data-invalid" => "state",
          "data-state" => "state",
          "dir" => "structure"
        },
        "empty" => %{
          "aria-atomic" => "state",
          "aria-live" => "state",
          "data-combobox-empty" => "props",
          "dir" => "structure",
          "role" => "structure"
        },
        "hiddenInput" => %{
          "aria-hidden" => "structure",
          "data-combobox-hidden-input" => "props",
          "disabled" => "structure",
          "form" => "structure",
          "id" => "structure",
          "name" => "structure",
          "required" => "structure",
          "style" => "state",
          "tabindex" => "state",
          "type" => "structure",
          "value" => "structure"
        },
        "input" => %{
          "aria-autocomplete" => "state",
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "aria-invalid" => "state",
          "aria-required" => "state",
          "autocapitalize" => "structure",
          "autocomplete" => "structure",
          "autocorrect" => "structure",
          "data-combobox-input" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-state" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "readonly" => "structure",
          "role" => "structure",
          "spellcheck" => "structure",
          "type" => "structure",
          "value" => "structure"
        },
        "item" => %{
          "aria-disabled" => "state",
          "aria-selected" => "state",
          "data-combobox-item" => "props",
          "data-disabled" => "state",
          "data-state" => "state",
          "data-type" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "tabindex" => "state"
        },
        "itemGroup" => %{
          "aria-labelledby" => "structure",
          "data-combobox-item-group" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "itemGroupLabel" => %{
          "data-combobox-item-group-label" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "itemIndicator" => %{
          "aria-hidden" => "structure",
          "data-combobox-item-indicator" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state"
        },
        "itemText" => %{
          "data-combobox-item-text" => "props",
          "data-disabled" => "state",
          "data-state" => "state",
          "dir" => "structure"
        },
        "label" => %{
          "data-combobox-label" => "props",
          "data-disabled" => "state",
          "data-focus" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure"
        },
        "list" => %{
          "aria-labelledby" => "structure",
          "data-combobox-list" => "props",
          "id" => "structure",
          "role" => "structure",
          "tabindex" => "state"
        },
        "positioner" => %{
          "data-combobox-positioner" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "root" => %{
          "data-combobox-root" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-state" => "state",
          "dir" => "structure"
        },
        "separator" => %{
          "aria-orientation" => "structure",
          "data-combobox-separator" => "props",
          "dir" => "structure",
          "role" => "structure"
        },
        "trigger" => %{
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "aria-haspopup" => "structure",
          "aria-label" => "structure",
          "data-combobox-trigger" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-state" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "tabindex" => "state",
          "type" => "structure"
        }
      }
    },
    "date-picker" => %{
      package: "@zag-js/date-picker",
      parts: %{
        "clearTrigger" => %{
          "aria-label" => "structure",
          "data-date-picker-clear-trigger" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "type" => "structure"
        },
        "content" => %{
          "aria-label" => "structure",
          "data-align" => "props",
          "data-date-picker-content" => "props",
          "data-placement" => "state",
          "data-side" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "control" => %{
          "data-date-picker-control" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-placeholder-shown" => "props",
          "dir" => "structure"
        },
        "input" => %{
          "aria-invalid" => "state",
          "autocomplete" => "structure",
          "autocorrect" => "structure",
          "data-date-picker-input" => "props",
          "data-index" => "props",
          "data-invalid" => "state",
          "data-placeholder-shown" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "name" => "structure",
          "placeholder" => "structure",
          "readonly" => "structure",
          "required" => "structure",
          "spellcheck" => "structure",
          "value" => "structure"
        },
        "label" => %{
          "data-date-picker-label" => "props",
          "data-disabled" => "state",
          "data-index" => "props",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-state" => "state",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure"
        },
        "monthSelect" => %{
          "aria-label" => "structure",
          "data-date-picker-month-select" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "value" => "structure"
        },
        "nextTrigger" => %{
          "aria-label" => "structure",
          "data-date-picker-next-trigger" => "props",
          "data-disabled" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "type" => "structure"
        },
        "positioner" => %{
          "data-date-picker-positioner" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "presetTrigger" => %{
          "aria-label" => "structure",
          "data-date-picker-preset-trigger" => "props",
          "type" => "structure"
        },
        "previousTrigger" => %{
          "aria-label" => "structure",
          "data-date-picker-previous-trigger" => "props",
          "data-disabled" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "type" => "structure"
        },
        "rangeText" => %{"data-date-picker-range-text" => "props", "dir" => "structure"},
        "root" => %{
          "data-date-picker-root" => "props",
          "data-disabled" => "state",
          "data-empty" => "props",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-state" => "state",
          "dir" => "structure"
        },
        "table" => %{
          "aria-disabled" => "state",
          "aria-label" => "structure",
          "aria-readonly" => "state",
          "data-columns" => "props",
          "data-date-picker-table" => "props",
          "data-view" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "tabindex" => "state"
        },
        "tableBody" => %{
          "data-date-picker-table-body" => "props",
          "data-disabled" => "state",
          "data-view" => "props"
        },
        "tableCell" => %{},
        "tableCellTrigger" => %{},
        "tableHead" => %{
          "aria-hidden" => "structure",
          "data-date-picker-table-head" => "props",
          "data-disabled" => "state",
          "data-view" => "props",
          "dir" => "structure"
        },
        "tableHeader" => %{
          "data-date-picker-table-header" => "props",
          "data-disabled" => "state",
          "data-view" => "props",
          "dir" => "structure"
        },
        "tableRow" => %{
          "aria-disabled" => "state",
          "data-date-picker-table-row" => "props",
          "data-disabled" => "state",
          "data-view" => "props"
        },
        "trigger" => %{
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "aria-haspopup" => "structure",
          "aria-label" => "structure",
          "data-align" => "props",
          "data-date-picker-trigger" => "props",
          "data-placeholder-shown" => "props",
          "data-placement" => "state",
          "data-side" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "type" => "structure"
        },
        "view" => %{
          "data-date-picker-view" => "props",
          "data-view" => "props",
          "hidden" => "state"
        },
        "viewControl" => %{
          "data-date-picker-view-control" => "props",
          "data-view" => "props",
          "dir" => "structure"
        },
        "viewTrigger" => %{
          "aria-description" => "state",
          "data-date-picker-view-trigger" => "props",
          "data-disabled" => "state",
          "data-view" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "type" => "structure"
        },
        "yearSelect" => %{
          "aria-label" => "structure",
          "data-date-picker-year-select" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "value" => "structure"
        }
      }
    },
    "dialog" => %{
      package: "@zag-js/dialog",
      parts: %{
        "backdrop" => %{
          "data-dialog-backdrop" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "style" => "state"
        },
        "closeTrigger" => %{
          "data-dialog-close-trigger" => "props",
          "dir" => "structure",
          "type" => "structure"
        },
        "content" => %{
          "aria-describedby" => "structure",
          "aria-label" => "structure",
          "aria-labelledby" => "structure",
          "aria-modal" => "state",
          "data-dialog-content" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "description" => %{
          "data-dialog-description" => "props",
          "dir" => "structure",
          "id" => "structure"
        },
        "positioner" => %{
          "data-dialog-positioner" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "title" => %{"data-dialog-title" => "props", "dir" => "structure", "id" => "structure"},
        "trigger" => %{
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "aria-haspopup" => "structure",
          "data-dialog-trigger" => "props",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure",
          "type" => "structure"
        }
      }
    },
    "editable" => %{
      package: "@zag-js/editable",
      parts: %{
        "input" => %{
          "data-disabled" => "state",
          "data-editable-input" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "value" => "structure"
        },
        "preview" => %{
          "data-disabled" => "state",
          "data-editable-preview" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "tabindex" => "state"
        }
      }
    },
    "file-upload" => %{
      package: "@zag-js/file-upload",
      parts: %{
        "clearTrigger" => %{
          "data-disabled" => "state",
          "data-file-upload-clear-trigger" => "props",
          "data-readonly" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "hidden" => "state",
          "type" => "structure"
        },
        "dropzone" => %{
          "aria-disabled" => "state",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-file-upload-dropzone" => "props",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "dir" => "structure",
          "role" => "structure",
          "tabindex" => "state"
        },
        "hiddenInput" => %{
          "aria-hidden" => "structure",
          "data-file-upload-hidden-input" => "props",
          "disabled" => "structure",
          "form" => "structure",
          "id" => "structure",
          "multiple" => "structure",
          "name" => "structure",
          "required" => "structure",
          "style" => "state",
          "tabindex" => "state",
          "type" => "structure"
        },
        "item" => %{
          "data-disabled" => "state",
          "data-file-upload-item" => "props",
          "data-type" => "props",
          "dir" => "structure"
        },
        "itemGroup" => %{
          "data-disabled" => "state",
          "data-file-upload-item-group" => "props",
          "data-type" => "props",
          "dir" => "structure"
        },
        "itemName" => %{
          "data-disabled" => "state",
          "data-file-upload-item-name" => "props",
          "data-type" => "props",
          "dir" => "structure"
        },
        "itemPreview" => %{
          "data-disabled" => "state",
          "data-file-upload-item-preview" => "props",
          "data-type" => "props",
          "dir" => "structure"
        },
        "itemPreviewImage" => %{
          "alt" => "structure",
          "data-disabled" => "state",
          "data-file-upload-item-preview-image" => "props",
          "data-type" => "props"
        },
        "itemRemoveTrigger" => %{
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-file-upload-item-remove-trigger" => "props",
          "data-readonly" => "state",
          "data-type" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "type" => "structure"
        },
        "itemSizeText" => %{
          "data-disabled" => "state",
          "data-file-upload-item-size-text" => "props",
          "data-type" => "props",
          "dir" => "structure"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-file-upload-label" => "props",
          "data-invalid" => "state",
          "data-required" => "state",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-file-upload-root" => "props",
          "data-readonly" => "state",
          "dir" => "structure"
        },
        "trigger" => %{
          "data-disabled" => "state",
          "data-file-upload-trigger" => "props",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "type" => "structure"
        }
      }
    },
    "floating-panel" => %{
      package: "@zag-js/floating-panel",
      parts: %{
        "body" => %{
          "data-floating-panel-body" => "props",
          "dir" => "structure",
          "hidden" => "state"
        },
        "closeTrigger" => %{
          "aria-label" => "structure",
          "data-floating-panel-close-trigger" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "type" => "structure"
        },
        "content" => %{
          "aria-labelledby" => "structure",
          "data-behind" => "props",
          "data-floating-panel-content" => "props",
          "data-state" => "state",
          "data-topmost" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "control" => %{
          "data-disabled" => "state",
          "data-floating-panel-control" => "props",
          "data-stage" => "props",
          "dir" => "structure"
        },
        "dragTrigger" => %{
          "data-disabled" => "state",
          "data-floating-panel-drag-trigger" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "header" => %{
          "data-behind" => "props",
          "data-floating-panel-header" => "props",
          "data-topmost" => "props",
          "dir" => "structure"
        },
        "positioner" => %{
          "data-floating-panel-positioner" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "resizeTrigger" => %{
          "aria-hidden" => "structure",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-floating-panel-resize-trigger" => "props",
          "data-placement" => "state",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "stageTrigger" => %{
          "aria-label" => "structure",
          "data-floating-panel-stage-trigger" => "props",
          "data-stage" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "hidden" => "state",
          "type" => "structure"
        },
        "title" => %{
          "data-floating-panel-title" => "props",
          "dir" => "structure",
          "id" => "structure"
        },
        "trigger" => %{
          "aria-controls" => "structure",
          "data-floating-panel-trigger" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "type" => "structure"
        }
      }
    },
    "listbox" => %{
      package: "@zag-js/listbox",
      parts: %{
        "content" => %{
          "data-disabled" => "state",
          "data-layout" => "props",
          "data-listbox-content" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure"
        },
        "empty" => %{
          "aria-atomic" => "state",
          "aria-live" => "state",
          "data-listbox-empty" => "props",
          "dir" => "structure",
          "role" => "structure"
        },
        "input" => %{
          "aria-autocomplete" => "state",
          "aria-controls" => "structure",
          "aria-haspopup" => "structure",
          "autocomplete" => "structure",
          "autocorrect" => "structure",
          "data-disabled" => "state",
          "data-listbox-input" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "enterkeyhint" => "structure",
          "spellcheck" => "structure"
        },
        "item" => %{
          "aria-disabled" => "state",
          "aria-selected" => "state",
          "data-disabled" => "state",
          "data-layout" => "props",
          "data-listbox-item" => "props",
          "data-orientation" => "props",
          "data-selected" => "state",
          "data-state" => "state",
          "data-type" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "itemGroup" => %{
          "aria-labelledby" => "structure",
          "data-disabled" => "state",
          "data-listbox-item-group" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "itemGroupLabel" => %{
          "data-listbox-item-group-label" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "itemIndicator" => %{
          "aria-hidden" => "structure",
          "data-listbox-item-indicator" => "props",
          "data-state" => "state",
          "hidden" => "state"
        },
        "itemText" => %{
          "data-disabled" => "state",
          "data-listbox-item-text" => "props",
          "data-state" => "state"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-listbox-label" => "props",
          "dir" => "structure",
          "id" => "structure"
        },
        "list" => %{
          "aria-disabled" => "state",
          "aria-labelledby" => "structure",
          "data-disabled" => "state",
          "data-layout" => "props",
          "data-listbox-list" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-listbox-root" => "props",
          "data-orientation" => "props",
          "dir" => "structure"
        },
        "valueText" => %{
          "data-disabled" => "state",
          "data-listbox-value-text" => "props",
          "dir" => "structure"
        }
      }
    },
    "marquee" => %{
      package: "@zag-js/marquee",
      parts: %{
        "content" => %{
          "data-index" => "props",
          "data-marquee-content" => "props",
          "data-orientation" => "props",
          "data-side" => "props",
          "dir" => "structure",
          "id" => "structure",
          "style" => "state"
        },
        "edge" => %{
          "data-marquee-edge" => "props",
          "data-orientation" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "item" => %{"data-marquee-item" => "props", "dir" => "structure", "style" => "state"},
        "root" => %{
          "aria-label" => "structure",
          "aria-live" => "state",
          "aria-roledescription" => "state",
          "data-marquee-root" => "props",
          "data-orientation" => "props",
          "data-playing" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "viewport" => %{
          "data-marquee-viewport" => "props",
          "data-orientation" => "props",
          "data-side" => "props",
          "style" => "state"
        }
      }
    },
    "menu" => %{
      package: "@zag-js/menu",
      parts: %{
        "arrow" => %{
          "data-menu-arrow" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "style" => "state"
        },
        "arrowTip" => %{
          "data-menu-arrow-tip" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "content" => %{
          "aria-label" => "structure",
          "aria-labelledby" => "structure",
          "data-align" => "props",
          "data-menu-content" => "props",
          "data-placement" => "state",
          "data-side" => "props",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "contextTrigger" => %{
          "data-menu-context-trigger" => "props",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure",
          "style" => "state"
        },
        "empty" => %{
          "aria-atomic" => "state",
          "aria-live" => "state",
          "data-menu-empty" => "props",
          "dir" => "structure",
          "role" => "structure"
        },
        "indicator" => %{
          "data-menu-indicator" => "props",
          "data-state" => "state",
          "dir" => "structure"
        },
        "input" => %{
          "aria-autocomplete" => "state",
          "aria-controls" => "structure",
          "autocomplete" => "structure",
          "autocorrect" => "structure",
          "data-highlighted" => "state",
          "data-menu-input" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "spellcheck" => "structure",
          "type" => "structure"
        },
        "item" => %{
          "data-menu-item" => "props",
          "data-value" => "props",
          "id" => "structure",
          "role" => "structure"
        },
        "itemGroup" => %{
          "aria-labelledby" => "structure",
          "data-menu-item-group" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "itemGroupLabel" => %{
          "data-menu-item-group-label" => "props",
          "dir" => "structure",
          "id" => "structure"
        },
        "itemIndicator" => %{"data-menu-item-indicator" => "props", "dir" => "structure"},
        "itemText" => %{"data-menu-item-text" => "props", "dir" => "structure"},
        "list" => %{
          "data-menu-list" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "positioner" => %{
          "data-menu-positioner" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "separator" => %{
          "aria-orientation" => "structure",
          "data-menu-separator" => "props",
          "dir" => "structure",
          "role" => "structure"
        },
        "trigger" => %{
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "aria-haspopup" => "structure",
          "data-align" => "props",
          "data-controls" => "props",
          "data-menu-trigger" => "props",
          "data-placement" => "state",
          "data-side" => "props",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure",
          "type" => "structure"
        },
        "triggerItem" => %{
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "aria-haspopup" => "structure",
          "data-controls" => "props",
          "data-menu-item" => "props",
          "data-menu-trigger" => "props",
          "data-state" => "state",
          "data-value" => "props",
          "id" => "structure",
          "role" => "structure",
          "type" => "structure"
        },
        "viewport" => %{
          "data-align" => "props",
          "data-menu-viewport" => "props",
          "data-side" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "style" => "state"
        }
      }
    },
    "number-input" => %{
      package: "@zag-js/number-input",
      parts: %{
        "control" => %{
          "aria-disabled" => "state",
          "aria-invalid" => "state",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-number-input-control" => "props",
          "data-readonly" => "state",
          "dir" => "structure",
          "role" => "structure"
        },
        "decrementTrigger" => %{
          "aria-controls" => "structure",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-number-input-decrement-trigger" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "style" => "state",
          "tabindex" => "state",
          "type" => "structure"
        },
        "hiddenInput" => %{
          "aria-hidden" => "structure",
          "data-number-input-hidden-input" => "props",
          "disabled" => "structure",
          "form" => "structure",
          "id" => "structure",
          "name" => "structure",
          "readonly" => "structure",
          "required" => "structure",
          "step" => "structure",
          "style" => "state",
          "tabindex" => "state",
          "type" => "structure",
          "value" => "structure"
        },
        "incrementTrigger" => %{
          "aria-controls" => "structure",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-number-input-increment-trigger" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "style" => "state",
          "tabindex" => "state",
          "type" => "structure"
        },
        "input" => %{
          "aria-invalid" => "state",
          "aria-roledescription" => "state",
          "autocomplete" => "structure",
          "autocorrect" => "structure",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-number-input-input" => "props",
          "data-readonly" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "inputmode" => "structure",
          "pattern" => "structure",
          "readonly" => "structure",
          "required" => "structure",
          "spellcheck" => "structure",
          "type" => "structure",
          "value" => "structure"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-number-input-label" => "props",
          "data-readonly" => "state",
          "data-required" => "state",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-number-input-root" => "props",
          "data-readonly" => "state",
          "dir" => "structure"
        },
        "scrubber" => %{
          "data-disabled" => "state",
          "data-number-input-scrubber" => "props",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "scrubberCursor" => %{
          "data-number-input-scrubber-cursor" => "props",
          "hidden" => "state",
          "style" => "state"
        },
        "valueText" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-number-input-value-text" => "props",
          "dir" => "structure"
        }
      }
    },
    "pagination" => %{
      package: "@zag-js/pagination",
      parts: %{
        "ellipsis" => %{
          "aria-hidden" => "structure",
          "data-index" => "props",
          "data-pagination-ellipsis" => "props",
          "dir" => "structure"
        },
        "firstTrigger" => %{
          "aria-disabled" => "state",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-pagination-first-trigger" => "props",
          "dir" => "structure",
          "type" => "structure"
        },
        "item" => %{
          "aria-disabled" => "state",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-index" => "props",
          "data-pagination-item" => "props",
          "dir" => "structure",
          "id" => "structure",
          "type" => "structure"
        },
        "lastTrigger" => %{
          "aria-disabled" => "state",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-pagination-last-trigger" => "props",
          "dir" => "structure",
          "type" => "structure"
        },
        "nextTrigger" => %{
          "aria-disabled" => "state",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-pagination-next-trigger" => "props",
          "dir" => "structure",
          "type" => "structure"
        },
        "previousTrigger" => %{
          "aria-disabled" => "state",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-pagination-previous-trigger" => "props",
          "dir" => "structure",
          "type" => "structure"
        },
        "root" => %{
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-pagination-root" => "props",
          "dir" => "structure"
        }
      }
    },
    "password-input" => %{
      package: "@zag-js/password-input",
      parts: %{
        "control" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-password-input-control" => "props",
          "data-readonly" => "state"
        },
        "indicator" => %{
          "aria-hidden" => "structure",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-password-input-indicator" => "props",
          "data-readonly" => "state",
          "data-state" => "state"
        },
        "input" => %{
          "aria-invalid" => "state",
          "autocapitalize" => "structure",
          "autocomplete" => "structure",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-password-input-input" => "props",
          "data-readonly" => "state",
          "data-state" => "state",
          "disabled" => "structure",
          "id" => "structure",
          "name" => "structure",
          "readonly" => "structure",
          "required" => "structure",
          "spellcheck" => "structure",
          "type" => "structure"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-password-input-label" => "props",
          "data-readonly" => "state",
          "data-required" => "state",
          "for" => "structure"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-password-input-root" => "props",
          "data-readonly" => "state",
          "dir" => "structure"
        },
        "visibilityTrigger" => %{
          "aria-controls" => "structure",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-password-input-visibility-trigger" => "props",
          "data-readonly" => "state",
          "data-state" => "state",
          "disabled" => "structure",
          "type" => "structure"
        }
      }
    },
    "pin-input" => %{
      package: "@zag-js/pin-input",
      parts: %{
        "control" => %{
          "aria-labelledby" => "structure",
          "data-pin-input-control" => "props",
          "dir" => "structure",
          "role" => "structure"
        },
        "hiddenInput" => %{
          "aria-hidden" => "structure",
          "data-pin-input-hidden-input" => "props",
          "disabled" => "structure",
          "form" => "structure",
          "id" => "structure",
          "maxlength" => "structure",
          "minlength" => "structure",
          "name" => "structure",
          "pattern" => "structure",
          "readonly" => "structure",
          "required" => "structure",
          "style" => "state",
          "tabindex" => "state",
          "type" => "structure",
          "value" => "structure"
        },
        "input" => %{
          "aria-invalid" => "state",
          "aria-label" => "structure",
          "autocapitalize" => "structure",
          "autocomplete" => "structure",
          "data-disabled" => "state",
          "data-filled" => "props",
          "data-index" => "props",
          "data-invalid" => "state",
          "data-pin-input-input" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "enterkeyhint" => "structure",
          "id" => "structure",
          "inputmode" => "structure",
          "readonly" => "structure",
          "required" => "structure",
          "tabindex" => "state",
          "type" => "structure",
          "value" => "structure"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-pin-input-label" => "props",
          "data-readonly" => "state",
          "data-required" => "state",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-filled" => "props",
          "data-invalid" => "state",
          "data-pin-input-root" => "props",
          "data-readonly" => "state",
          "dir" => "structure"
        }
      }
    },
    "radio-group" => %{
      package: "@zag-js/radio-group",
      parts: %{
        "hiddenInput" => %{},
        "item" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-radio-group-item" => "props",
          "data-readonly" => "state",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure"
        },
        "itemControl" => %{
          "aria-hidden" => "structure",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-radio-group-item-control" => "props",
          "data-readonly" => "state",
          "data-state" => "state",
          "dir" => "structure"
        },
        "itemText" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-radio-group-item-text" => "props",
          "data-readonly" => "state",
          "data-state" => "state",
          "dir" => "structure",
          "id" => "structure"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-radio-group-label" => "props",
          "data-required" => "state",
          "dir" => "structure",
          "id" => "structure"
        },
        "root" => %{
          "aria-disabled" => "state",
          "aria-labelledby" => "structure",
          "aria-orientation" => "structure",
          "aria-readonly" => "state",
          "aria-required" => "state",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-radio-group-root" => "props",
          "data-required" => "state",
          "dir" => "structure",
          "role" => "structure"
        }
      }
    },
    "select" => %{
      package: "@zag-js/select",
      parts: %{
        "clearTrigger" => %{
          "aria-label" => "structure",
          "data-invalid" => "state",
          "data-select-clear-trigger" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "hidden" => "state",
          "type" => "structure"
        },
        "content" => %{
          "data-align" => "props",
          "data-placement" => "state",
          "data-select-content" => "props",
          "data-side" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "control" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-select-control" => "props",
          "data-state" => "state",
          "dir" => "structure"
        },
        "empty" => %{
          "aria-atomic" => "state",
          "aria-live" => "state",
          "data-select-empty" => "props",
          "dir" => "structure",
          "role" => "structure"
        },
        "indicator" => %{
          "aria-hidden" => "structure",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-select-indicator" => "props",
          "data-state" => "state",
          "dir" => "structure"
        },
        "input" => %{
          "aria-autocomplete" => "state",
          "aria-controls" => "structure",
          "autocomplete" => "structure",
          "autocorrect" => "structure",
          "data-select-input" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "role" => "structure",
          "spellcheck" => "structure",
          "type" => "structure"
        },
        "item" => %{
          "aria-disabled" => "state",
          "aria-selected" => "state",
          "data-disabled" => "state",
          "data-select-item" => "props",
          "data-state" => "state",
          "data-type" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "itemGroup" => %{
          "aria-labelledby" => "structure",
          "data-disabled" => "state",
          "data-select-item-group" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "itemGroupLabel" => %{
          "data-select-item-group-label" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure"
        },
        "itemIndicator" => %{
          "aria-hidden" => "structure",
          "data-select-item-indicator" => "props",
          "data-state" => "state",
          "hidden" => "state"
        },
        "itemText" => %{
          "data-disabled" => "state",
          "data-select-item-text" => "props",
          "data-state" => "state"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-select-label" => "props",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure"
        },
        "list" => %{
          "aria-labelledby" => "structure",
          "data-select-list" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "tabindex" => "state"
        },
        "positioner" => %{
          "data-select-positioner" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-select-root" => "props",
          "data-state" => "state",
          "dir" => "structure"
        },
        "scrollArrow" => %{
          "aria-hidden" => "structure",
          "data-placement" => "state",
          "data-select-scroll-arrow" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state"
        },
        "trigger" => %{
          "aria-controls" => "structure",
          "aria-expanded" => "state",
          "aria-haspopup" => "structure",
          "aria-invalid" => "state",
          "aria-labelledby" => "structure",
          "aria-required" => "state",
          "data-align" => "props",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-placeholder-shown" => "props",
          "data-placement" => "state",
          "data-readonly" => "state",
          "data-select-trigger" => "props",
          "data-side" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "role" => "structure",
          "type" => "structure"
        },
        "valueText" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-select-value-text" => "props",
          "dir" => "structure"
        }
      }
    },
    "signature-pad" => %{
      package: "@zag-js/signature-pad",
      parts: %{
        "clearTrigger" => %{
          "aria-label" => "structure",
          "data-readonly" => "state",
          "data-signature-pad-clear-trigger" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "hidden" => "state",
          "type" => "structure"
        },
        "control" => %{
          "aria-disabled" => "state",
          "aria-invalid" => "state",
          "aria-label" => "structure",
          "aria-roledescription" => "state",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-signature-pad-control" => "props",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "guide" => %{
          "data-disabled" => "state",
          "data-signature-pad-guide" => "props",
          "dir" => "structure"
        },
        "hiddenInput" => %{
          "data-signature-pad-hidden-input" => "props",
          "disabled" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "name" => "structure",
          "readonly" => "structure",
          "required" => "structure",
          "type" => "structure",
          "value" => "structure"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-required" => "state",
          "data-signature-pad-label" => "props",
          "dir" => "structure",
          "for" => "structure"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-signature-pad-root" => "props",
          "dir" => "structure"
        },
        "segment" => %{"data-signature-pad-segment" => "props", "style" => "state"},
        "segmentPath" => %{"data-signature-pad-segment-path" => "props"}
      }
    },
    "slider" => %{
      package: "@zag-js/slider",
      parts: %{
        "control" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-readonly" => "state",
          "data-slider-control" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "draggingIndicator" => %{
          "data-orientation" => "props",
          "data-slider-dragging-indicator" => "props",
          "data-state" => "state",
          "dir" => "structure",
          "hidden" => "state",
          "role" => "structure",
          "style" => "state"
        },
        "hiddenInput" => %{
          "data-slider-hidden-input" => "props",
          "disabled" => "structure",
          "form" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "name" => "structure",
          "type" => "structure",
          "value" => "structure"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-readonly" => "state",
          "data-slider-label" => "props",
          "dir" => "structure",
          "for" => "structure",
          "id" => "structure",
          "style" => "state"
        },
        "marker" => %{
          "data-disabled" => "state",
          "data-orientation" => "props",
          "data-slider-marker" => "props",
          "data-state" => "state",
          "data-value" => "props",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "markerGroup" => %{
          "aria-hidden" => "structure",
          "data-orientation" => "props",
          "data-slider-marker-group" => "props",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "range" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-readonly" => "state",
          "data-slider-range" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-readonly" => "state",
          "data-slider-root" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "thumb" => %{
          "aria-disabled" => "state",
          "aria-invalid" => "state",
          "aria-labelledby" => "structure",
          "aria-orientation" => "structure",
          "aria-readonly" => "state",
          "aria-valuemax" => "state",
          "aria-valuemin" => "state",
          "aria-valuenow" => "state",
          "aria-valuetext" => "state",
          "data-disabled" => "state",
          "data-index" => "props",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-readonly" => "state",
          "data-slider-thumb" => "props",
          "dir" => "structure",
          "draggable" => "state",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "track" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-readonly" => "state",
          "data-slider-track" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "valueText" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-orientation" => "props",
          "data-readonly" => "state",
          "data-slider-value-text" => "props",
          "dir" => "structure"
        }
      }
    },
    "switch" => %{
      package: "@zag-js/switch",
      parts: %{
        "control" => %{
          "aria-hidden" => "structure",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-state" => "state",
          "data-switch-control" => "props",
          "dir" => "structure"
        },
        "hiddenInput" => %{
          "aria-invalid" => "state",
          "aria-labelledby" => "structure",
          "checked" => "structure",
          "data-switch-hidden-input" => "props",
          "disabled" => "structure",
          "form" => "structure",
          "id" => "structure",
          "name" => "structure",
          "required" => "structure",
          "role" => "structure",
          "style" => "state",
          "type" => "structure",
          "value" => "structure"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-state" => "state",
          "data-switch-label" => "props",
          "dir" => "structure",
          "id" => "structure"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-state" => "state",
          "data-switch-root" => "props",
          "dir" => "structure",
          "for" => "structure"
        },
        "thumb" => %{
          "aria-hidden" => "structure",
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-state" => "state",
          "data-switch-thumb" => "props",
          "dir" => "structure"
        }
      }
    },
    "tabs" => %{
      package: "@zag-js/tabs",
      parts: %{
        "content" => %{
          "aria-labelledby" => "structure",
          "data-activation-direction" => "props",
          "data-orientation" => "props",
          "data-tabs-content" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "tabindex" => "state"
        },
        "indicator" => %{
          "data-activation-direction" => "props",
          "data-orientation" => "props",
          "data-tabs-indicator" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "style" => "state"
        },
        "list" => %{
          "aria-orientation" => "structure",
          "data-activation-direction" => "props",
          "data-orientation" => "props",
          "data-tabs-list" => "props",
          "dir" => "structure",
          "role" => "structure"
        },
        "root" => %{
          "data-activation-direction" => "props",
          "data-orientation" => "props",
          "data-tabs-root" => "props",
          "dir" => "structure"
        },
        "trigger" => %{
          "aria-selected" => "state",
          "data-activation-direction" => "props",
          "data-orientation" => "props",
          "data-tabs-trigger" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "tabindex" => "state",
          "type" => "structure"
        }
      }
    },
    "tags-input" => %{
      package: "@zag-js/tags-input",
      parts: %{
        "clearTrigger" => %{
          "aria-label" => "structure",
          "data-readonly" => "state",
          "data-tags-input-clear-trigger" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "hidden" => "state",
          "type" => "structure"
        },
        "control" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-tags-input-control" => "props",
          "dir" => "structure",
          "tabindex" => "state"
        },
        "hiddenInput" => %{
          "data-tags-input-hidden-input" => "props",
          "disabled" => "structure",
          "form" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "name" => "structure",
          "readonly" => "structure",
          "required" => "structure",
          "type" => "structure",
          "value" => "structure"
        },
        "input" => %{
          "aria-invalid" => "state",
          "autocapitalize" => "structure",
          "autocomplete" => "structure",
          "autocorrect" => "structure",
          "data-empty" => "props",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-tags-input-input" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "enterkeyhint" => "structure",
          "id" => "structure",
          "value" => "structure"
        },
        "item" => %{
          "data-disabled" => "state",
          "data-tags-input-item" => "props",
          "data-value" => "props",
          "dir" => "structure"
        },
        "itemInput" => %{
          "aria-label" => "structure",
          "data-tags-input-item-input" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "tabindex" => "state",
          "value" => "structure"
        },
        "itemPreview" => %{
          "data-disabled" => "state",
          "data-tags-input-item-preview" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure"
        },
        "itemRemoveTrigger" => %{
          "aria-disabled" => "state",
          "aria-label" => "structure",
          "data-disabled" => "state",
          "data-tags-input-item-remove-trigger" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "tabindex" => "state",
          "type" => "structure"
        },
        "itemText" => %{
          "data-disabled" => "state",
          "data-tags-input-item-text" => "props",
          "dir" => "structure"
        },
        "label" => %{
          "data-disabled" => "state",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-required" => "state",
          "data-tags-input-label" => "props",
          "dir" => "structure",
          "for" => "structure"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-empty" => "props",
          "data-invalid" => "state",
          "data-readonly" => "state",
          "data-tags-input-root" => "props",
          "dir" => "structure"
        }
      }
    },
    "timer" => %{
      package: "@zag-js/timer",
      parts: %{
        "actionTrigger" => %{
          "data-timer-action-trigger" => "props",
          "hidden" => "state",
          "type" => "structure"
        },
        "area" => %{
          "aria-atomic" => "state",
          "aria-label" => "structure",
          "data-timer-area" => "props",
          "id" => "structure",
          "role" => "structure"
        },
        "control" => %{"data-timer-control" => "props"},
        "item" => %{"data-timer-item" => "props", "data-type" => "props", "style" => "state"},
        "itemLabel" => %{"data-timer-item-label" => "props", "data-type" => "props"},
        "itemValue" => %{"data-timer-item-value" => "props", "data-type" => "props"},
        "root" => %{"data-timer-root" => "props"},
        "separator" => %{"aria-hidden" => "structure", "data-timer-separator" => "props"}
      }
    },
    "toast" => %{
      package: "@zag-js/toast",
      parts: %{
        "actionTrigger" => %{"data-toast-action-trigger" => "props", "type" => "structure"},
        "closeTrigger" => %{
          "aria-label" => "structure",
          "data-toast-close-trigger" => "props",
          "type" => "structure"
        },
        "content" => %{
          "data-sibling" => "props",
          "data-stack" => "props",
          "data-state" => "state",
          "data-toast-content" => "props"
        },
        "description" => %{"data-toast-description" => "props", "id" => "structure"},
        "group" => %{
          "aria-label" => "structure",
          "data-align" => "props",
          "data-placement" => "state",
          "data-side" => "props",
          "data-toast-group" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "root" => %{
          "aria-labelledby" => "structure",
          "data-align" => "props",
          "data-placement" => "state",
          "data-sibling" => "props",
          "data-side" => "props",
          "data-stack" => "props",
          "data-state" => "state",
          "data-toast-root" => "props",
          "data-type" => "props",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "title" => %{"data-toast-title" => "props", "id" => "structure"}
      }
    },
    "toggle" => %{
      package: "@zag-js/toggle",
      parts: %{
        "indicator" => %{
          "data-disabled" => "state",
          "data-pressed" => "state",
          "data-toggle-indicator" => "props"
        },
        "root" => %{
          "aria-pressed" => "state",
          "data-disabled" => "state",
          "data-pressed" => "state",
          "data-toggle-root" => "props",
          "disabled" => "structure",
          "type" => "structure"
        }
      }
    },
    "toggle-group" => %{
      package: "@zag-js/toggle-group",
      parts: %{
        "item" => %{
          "aria-pressed" => "state",
          "data-disabled" => "state",
          "data-orientation" => "props",
          "data-pressed" => "state",
          "data-toggle-group-item" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "id" => "structure",
          "tabindex" => "state",
          "type" => "structure"
        },
        "root" => %{
          "data-disabled" => "state",
          "data-orientation" => "props",
          "data-toggle-group-root" => "props",
          "dir" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        }
      }
    },
    "tooltip" => %{
      package: "@zag-js/tooltip",
      parts: %{
        "arrow" => %{
          "data-state" => "state",
          "data-tooltip-arrow" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "arrowTip" => %{
          "data-tooltip-arrow-tip" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "content" => %{
          "data-align" => "props",
          "data-placement" => "state",
          "data-side" => "props",
          "data-state" => "state",
          "data-tooltip-content" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "id" => "structure",
          "role" => "structure",
          "style" => "state"
        },
        "positioner" => %{
          "data-tooltip-positioner" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "trigger" => %{
          "aria-describedby" => "structure",
          "data-expanded" => "state",
          "data-state" => "state",
          "data-tooltip-trigger" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure"
        },
        "viewport" => %{
          "data-align" => "props",
          "data-side" => "props",
          "data-state" => "state",
          "data-tooltip-viewport" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "style" => "state"
        }
      }
    },
    "tree-view" => %{
      package: "@zag-js/tree-view",
      parts: %{
        "cell" => %{
          "data-tree-view-cell" => "props",
          "data-value" => "props",
          "role" => "structure"
        },
        "indentGuide" => %{"data-depth" => "props", "data-tree-view-indent-guide" => "props"},
        "label" => %{"data-tree-view-label" => "props", "dir" => "structure", "id" => "structure"},
        "node" => %{
          "aria-expanded" => "state",
          "aria-level" => "state",
          "aria-posinset" => "state",
          "aria-selected" => "state",
          "aria-setsize" => "state",
          "data-branch" => "props",
          "data-depth" => "props",
          "data-focus" => "state",
          "data-path" => "props",
          "data-state" => "state",
          "data-tree-view-node" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "id" => "structure",
          "role" => "structure",
          "style" => "state",
          "tabindex" => "state"
        },
        "nodeCheckbox" => %{
          "aria-checked" => "state",
          "aria-label" => "structure",
          "data-state" => "state",
          "data-tree-view-node-checkbox" => "props",
          "role" => "structure",
          "tabindex" => "state"
        },
        "nodeExpandTrigger" => %{
          "aria-hidden" => "structure",
          "data-state" => "state",
          "data-tree-view-node-expand-trigger" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "disabled" => "structure",
          "role" => "structure",
          "tabindex" => "state"
        },
        "nodeGroup" => %{
          "data-depth" => "props",
          "data-path" => "props",
          "data-state" => "state",
          "data-tree-view-node-group" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "style" => "state"
        },
        "nodeGroupContent" => %{
          "data-depth" => "props",
          "data-path" => "props",
          "data-state" => "state",
          "data-tree-view-node-group-content" => "props",
          "data-value" => "props",
          "dir" => "structure",
          "hidden" => "state",
          "role" => "structure"
        },
        "nodeIndicator" => %{
          "aria-hidden" => "structure",
          "data-focus" => "state",
          "data-state" => "state",
          "data-tree-view-node-indicator" => "props",
          "data-type" => "props",
          "hidden" => "state"
        },
        "nodeRenameInput" => %{
          "aria-label" => "structure",
          "data-tree-view-node-rename-input" => "props",
          "hidden" => "state",
          "id" => "structure",
          "type" => "structure"
        },
        "nodeText" => %{
          "data-focus" => "state",
          "data-state" => "state",
          "data-tree-view-node-text" => "props",
          "dir" => "structure"
        },
        "root" => %{"data-tree-view-root" => "props", "dir" => "structure"},
        "tree" => %{
          "aria-label" => "structure",
          "aria-labelledby" => "structure",
          "data-tree-view-tree" => "props",
          "dir" => "structure",
          "role" => "structure",
          "tabindex" => "state"
        }
      }
    }
  }

  @doc "Every generated spec, keyed by scope."
  @spec all() :: map()
  def all, do: @specs
end
