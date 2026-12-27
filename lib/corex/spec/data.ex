defmodule Corex.Spec.Data do
  @moduledoc """
  Generated component specs.

  Do not edit. Regenerate with:

      node assets/scripts/spec-gen.mjs

  Each entry maps a Zag part to attribute ownership, the default id template,
  and first-paint structure values. Props and commands are generated from the
  Zag TypeScript types and the command table. See `Corex.Spec` for what the
  classes mean.
  """

  @specs %{
    "accordion" => %{
      package: "@zag-js/accordion",
      parts: %{
        "item" => %{
          attrs: %{
            "data-accordion-item" => "props",
            "data-disabled" => "state",
            "data-orientation" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:item:{{value}}"
        },
        "itemContent" => %{
          attrs: %{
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
          id: "{{id}}:content:{{value}}",
          paint: %{"role" => "region"}
        },
        "itemHeader" => %{
          attrs: %{
            "data-accordion-item-header" => "props",
            "data-disabled" => "state",
            "data-orientation" => "props",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:item-header:{{value}}"
        },
        "itemIndicator" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-accordion-item-indicator" => "props",
            "data-disabled" => "state",
            "data-orientation" => "props",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:item-indicator:{{value}}"
        },
        "itemTrigger" => %{
          attrs: %{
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
          id: "{{id}}:trigger:{{value}}",
          paint: %{"aria-expanded" => "false", "type" => "button"}
        },
        "root" => %{
          attrs: %{
            "data-accordion-root" => "props",
            "data-orientation" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        }
      },
      props: %{
        "collapsible" => %{
          attr: "collapsible",
          kind: "boolean",
          assign: "collapsible",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "hiddenUntilFound" => %{
          attr: "hiddenUntilFound",
          kind: "boolean",
          assign: "hidden_until_found",
          default: false
        },
        "multiple" => %{attr: "multiple", kind: "boolean", assign: "multiple", default: false},
        "orientation" => %{attr: "orientation", kind: "string", assign: "orientation"},
        "value" => %{
          attr: "value",
          kind: "stringList",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: []
        }
      },
      commands: %{
        "focused" => %{query: ["focusedValue"]},
        "item_state" => %{query: ["itemState"]},
        "set_value" => %{api: "setValue", payload: ["value"]},
        "value" => %{query: ["value"]}
      }
    },
    "angle-slider" => %{
      package: "@zag-js/angle-slider",
      parts: %{
        "control" => %{
          attrs: %{
            "data-angle-slider-control" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "dir" => "structure",
            "role" => "structure",
            "style" => "state"
          },
          id: "{{id}}:control",
          paint: %{"role" => "presentation"}
        },
        "hiddenInput" => %{
          attrs: %{
            "data-angle-slider-hidden-input" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "id" => "structure",
            "name" => "structure",
            "type" => "structure",
            "value" => "structure"
          },
          id: "{{id}}:input",
          paint: %{"type" => "hidden"}
        },
        "label" => %{
          attrs: %{
            "data-angle-slider-label" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "dir" => "structure",
            "for" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "marker" => %{
          attrs: %{
            "data-angle-slider-marker" => "props",
            "data-disabled" => "state",
            "data-state" => "state",
            "data-value" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:marker:{{value}}"
        },
        "markerGroup" => %{
          attrs: %{"data-angle-slider-marker-group" => "props", "dir" => "structure"},
          id: "{{id}}:marker-group"
        },
        "root" => %{
          attrs: %{
            "data-angle-slider-root" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:root"
        },
        "thumb" => %{
          attrs: %{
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
          id: "{{id}}:thumb",
          paint: %{"role" => "slider"}
        },
        "track" => %{attrs: %{}, id: "{{id}}:track"},
        "valueText" => %{
          attrs: %{"data-angle-slider-value-text" => "props", "dir" => "structure"},
          id: "{{id}}:value-text"
        }
      },
      props: %{
        "aria-label" => %{attr: "aria-label", kind: "string", assign: "aria_label"},
        "aria-labelledby" => %{attr: "aria-labelledby", kind: "string", assign: "aria_labelledby"},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "step" => %{attr: "step", kind: "number", assign: "step", default: 1},
        "value" => %{
          attr: "value",
          kind: "number",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: 0
        }
      },
      commands: %{
        "set_value" => %{api: "setValue", payload: ["value"]},
        "value" => %{query: ["value"]}
      }
    },
    "avatar" => %{
      package: "@zag-js/avatar",
      parts: %{
        "fallback" => %{
          attrs: %{
            "data-avatar-fallback" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "hidden" => "state"
          },
          id: "{{id}}:fallback"
        },
        "image" => %{
          attrs: %{
            "data-avatar-image" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "hidden" => "state"
          },
          id: "{{id}}:image"
        },
        "root" => %{
          attrs: %{"data-avatar-root" => "props", "data-status" => "props", "dir" => "structure"},
          id: "{{id}}:root"
        }
      },
      props: %{
        "dir" => %{attr: "dir", kind: "string", assign: "dir"}
      },
      commands: %{
        "loaded" => %{query: ["loaded"]},
        "set_src" => %{api: "setSrc", payload: ["src"]}
      }
    },
    "carousel" => %{
      package: "@zag-js/carousel",
      parts: %{
        "autoplayTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-carousel-autoplay-trigger" => "props",
            "data-orientation" => "props",
            "type" => "structure"
          },
          id: "{{id}}:autoplay-trigger",
          paint: %{"type" => "button"}
        },
        "control" => %{
          attrs: %{"data-carousel-control" => "props", "data-orientation" => "props"},
          id: "{{id}}:control"
        },
        "indicator" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-carousel-indicator" => "props",
            "data-current" => "state",
            "data-index" => "props",
            "data-orientation" => "props",
            "dir" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:indicator:{{index}}",
          paint: %{"type" => "button"}
        },
        "indicatorGroup" => %{
          attrs: %{
            "data-carousel-indicator-group" => "props",
            "data-orientation" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:indicator-group"
        },
        "item" => %{
          attrs: %{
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
          id: "{{id}}:item:{{index}}",
          paint: %{"role" => "group"}
        },
        "nextTrigger" => %{
          attrs: %{
            "aria-controls" => "structure",
            "aria-label" => "structure",
            "data-carousel-next-trigger" => "props",
            "data-orientation" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "id" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:next-trigger",
          paint: %{"type" => "button"}
        },
        "previousTrigger" => %{
          attrs: %{
            "aria-controls" => "structure",
            "aria-label" => "structure",
            "data-carousel-previous-trigger" => "props",
            "data-orientation" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "id" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:previous-trigger",
          paint: %{"type" => "button"}
        },
        "progressText" => %{
          attrs: %{"data-carousel-progress-text" => "props"},
          id: "{{id}}:progress-text"
        },
        "root" => %{
          attrs: %{
            "aria-roledescription" => "state",
            "data-carousel-root" => "props",
            "data-orientation" => "props",
            "dir" => "structure",
            "role" => "structure",
            "style" => "state"
          },
          id: "{{id}}:root",
          paint: %{"role" => "region"}
        },
        "viewport" => %{
          attrs: %{
            "aria-live" => "state",
            "data-carousel-viewport" => "props",
            "data-orientation" => "props",
            "dir" => "structure",
            "id" => "structure",
            "style" => "state"
          },
          id: "{{id}}:viewport"
        }
      },
      props: %{
        "allowMouseDrag" => %{
          attr: "allowMouseDrag",
          kind: "boolean",
          assign: "allow_mouse_drag",
          default: false
        },
        "autoSize" => %{attr: "autoSize", kind: "boolean", assign: "auto_size", default: false},
        "count" => %{attr: "count", kind: "number", assign: "count", default: 0},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "loop" => %{attr: "loop", kind: "boolean", assign: "loop", default: false},
        "orientation" => %{attr: "orientation", kind: "string", assign: "orientation"},
        "page" => %{
          attr: "page",
          kind: "number",
          assign: "page",
          default_attr: "defaultPage",
          control: true,
          default: 1
        },
        "playing" => %{
          attr: "playing",
          kind: "boolean",
          assign: "playing",
          default_attr: "defaultPlaying",
          control: true,
          default: false
        },
        "slidesPerMove" => %{attr: "slidesPerMove", kind: "string", assign: "slides_per_move"},
        "slidesPerPage" => %{
          attr: "slidesPerPage",
          kind: "number",
          assign: "slides_per_page",
          default: 0
        },
        "snapType" => %{attr: "snapType", kind: "string", assign: "snap_type"},
        "spacing" => %{attr: "spacing", kind: "string", assign: "spacing"}
      },
      commands: %{
        "pause" => %{api: "pause", payload: []},
        "play" => %{api: "play", payload: []},
        "scroll_next" => %{api: "scrollNext", payload: ["instant"]},
        "scroll_prev" => %{api: "scrollPrev", payload: ["instant"]}
      }
    },
    "checkbox" => %{
      package: "@zag-js/checkbox",
      parts: %{
        "control" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-checkbox-control" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:control"
        },
        "hiddenInput" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"type" => "checkbox"}
        },
        "indicator" => %{
          attrs: %{
            "data-checkbox-indicator" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-state" => "state",
            "dir" => "structure",
            "hidden" => "state"
          },
          id: "{{id}}:indicator"
        },
        "label" => %{
          attrs: %{
            "data-checkbox-label" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-state" => "state",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "root" => %{
          attrs: %{
            "data-checkbox-root" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-state" => "state",
            "dir" => "structure",
            "for" => "structure"
          },
          id: "{{id}}:root"
        }
      },
      props: %{
        "checked" => %{
          attr: "checked",
          kind: "checked",
          assign: "checked",
          default_attr: "defaultChecked",
          control: true,
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "value" => %{attr: "value", kind: "string", assign: "value"}
      },
      commands: %{
        "set_checked" => %{api: "setChecked", payload: ["checked"]},
        "set_checked_many" => %{api: "setChecked", payload: ["ids", "checked"]},
        "toggle_checked" => %{api: "toggleChecked", payload: []}
      }
    },
    "clipboard" => %{
      package: "@zag-js/clipboard",
      parts: %{
        "control" => %{attrs: %{"data-clipboard-control" => "props"}, id: "{{id}}:control"},
        "indicator" => %{
          attrs: %{"data-clipboard-indicator" => "props", "hidden" => "state"},
          id: "{{id}}:indicator"
        },
        "input" => %{
          attrs: %{
            "data-clipboard-input" => "props",
            "data-readonly" => "state",
            "id" => "structure",
            "readonly" => "structure",
            "value" => "structure"
          },
          id: "{{id}}:input"
        },
        "label" => %{
          attrs: %{"data-clipboard-label" => "props", "for" => "structure", "id" => "structure"},
          id: "{{id}}:label"
        },
        "root" => %{attrs: %{"data-clipboard-root" => "props"}, id: "{{id}}:root"},
        "trigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-clipboard-trigger" => "props",
            "type" => "structure"
          },
          id: "{{id}}:trigger",
          paint: %{"type" => "button"}
        }
      },
      props: %{
        "timeout" => %{attr: "timeout", kind: "number", assign: "timeout", default: 0},
        "value" => %{
          attr: "value",
          kind: "string",
          assign: "value",
          default_attr: "defaultValue",
          control: true
        }
      },
      commands: %{
        "copy" => %{api: "copy", payload: []},
        "set_value" => %{api: "setValue", payload: ["value"]}
      }
    },
    "collapsible" => %{
      package: "@zag-js/collapsible",
      parts: %{
        "content" => %{
          attrs: %{
            "data-collapsible" => "props",
            "data-collapsible-content" => "props",
            "data-disabled" => "state",
            "data-state" => "state",
            "dir" => "structure",
            "hidden" => "state",
            "id" => "structure",
            "style" => "state"
          },
          id: "{{id}}:content"
        },
        "indicator" => %{
          attrs: %{
            "data-collapsible-indicator" => "props",
            "data-disabled" => "state",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:indicator"
        },
        "root" => %{
          attrs: %{
            "data-collapsible-root" => "props",
            "data-disabled" => "state",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "trigger" => %{
          attrs: %{
            "aria-controls" => "structure",
            "aria-expanded" => "state",
            "data-collapsible-trigger" => "props",
            "data-disabled" => "state",
            "data-state" => "state",
            "dir" => "structure",
            "disabled" => "structure",
            "id" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:trigger",
          paint: %{"aria-expanded" => "false", "type" => "button"}
        }
      },
      props: %{
        "collapsedHeight" => %{
          attr: "collapsedHeight",
          kind: "string",
          assign: "collapsed_height"
        },
        "collapsedWidth" => %{attr: "collapsedWidth", kind: "string", assign: "collapsed_width"},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "hiddenUntilFound" => %{
          attr: "hiddenUntilFound",
          kind: "boolean",
          assign: "hidden_until_found",
          default: false
        },
        "open" => %{
          attr: "open",
          kind: "boolean",
          assign: "open",
          default_attr: "defaultOpen",
          control: true,
          default: false
        }
      },
      commands: %{
        "open" => %{query: ["open", "disabled"]},
        "set_open" => %{api: "setOpen", payload: ["open"]}
      }
    },
    "color-picker" => %{
      package: "@zag-js/color-picker",
      parts: %{
        "area" => %{
          attrs: %{
            "data-color-picker-area" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "role" => "structure",
            "style" => "state"
          },
          id: "{{id}}:area",
          paint: %{"role" => "group"}
        },
        "areaBackground" => %{
          attrs: %{
            "data-color-picker-area-background" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "style" => "state"
          },
          id: "{{id}}:area-background"
        },
        "areaThumb" => %{
          attrs: %{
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
          id: "{{id}}:area-thumb",
          paint: %{"role" => "slider"}
        },
        "channelInput" => %{
          attrs: %{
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
          id: "{{id}}:channel-input:{{channel}}:{{qualifier}}",
          paint: %{"type" => "number"}
        },
        "channelSlider" => %{
          attrs: %{
            "data-channel" => "props",
            "data-color-picker-channel-slider" => "props",
            "data-orientation" => "props",
            "role" => "structure",
            "style" => "state"
          },
          id: "{{id}}:channel-slider:{{channel}}",
          paint: %{"role" => "presentation"}
        },
        "channelSliderLabel" => %{
          attrs: %{
            "data-channel" => "props",
            "data-color-picker-channel-slider-label" => "props",
            "style" => "state"
          },
          id: "{{id}}:channel-slider-label:{{channel}}"
        },
        "channelSliderThumb" => %{
          attrs: %{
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
          id: "{{id}}:slider-thumb:{{channel}}",
          paint: %{"aria-orientation" => "horizontal", "role" => "slider"}
        },
        "channelSliderTrack" => %{
          attrs: %{
            "data-channel" => "props",
            "data-color-picker-channel-slider-track" => "props",
            "data-orientation" => "props",
            "role" => "structure",
            "style" => "state"
          },
          id: "{{id}}:channel-slider-track:{{channel}}",
          paint: %{"role" => "group"}
        },
        "channelSliderValueText" => %{
          attrs: %{
            "data-channel" => "props",
            "data-color-picker-channel-slider-value-text" => "props"
          },
          id: "{{id}}:channel-slider-value-text:{{channel}}"
        },
        "content" => %{
          attrs: %{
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
          id: "{{id}}:content",
          paint: %{"role" => "dialog"}
        },
        "control" => %{
          attrs: %{
            "data-color-picker-control" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:control"
        },
        "eyeDropperTrigger" => %{
          attrs: %{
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
          id: "{{id}}:eye-dropper-trigger",
          paint: %{"type" => "button"}
        },
        "formatSelect" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-color-picker-format-select" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "value" => "structure"
          },
          id: "{{id}}:format-select"
        },
        "formatTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-color-picker-format-trigger" => "props",
            "dir" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:format-trigger",
          paint: %{"type" => "button"}
        },
        "gamutOverlay" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-color-picker-gamut-overlay" => "props",
            "data-state" => "state",
            "preserveAspectRatio" => "structure",
            "style" => "state",
            "viewBox" => "structure",
            "xmlns" => "structure"
          },
          id: "{{id}}:gamut-overlay"
        },
        "hiddenInput" => %{
          attrs: %{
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
          id: "{{id}}:hidden-input",
          paint: %{"type" => "text"}
        },
        "label" => %{
          attrs: %{
            "data-color-picker-label" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "dir" => "structure",
            "for" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "positioner" => %{
          attrs: %{
            "data-color-picker-positioner" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:positioner"
        },
        "root" => %{
          attrs: %{
            "data-color-picker-root" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:root"
        },
        "swatch" => %{
          attrs: %{
            "data-color-picker-swatch" => "props",
            "data-state" => "state",
            "data-value" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:swatch:{{variant}}:{{value}}"
        },
        "swatchGroup" => %{
          attrs: %{"data-color-picker-swatch-group" => "props", "role" => "structure"},
          id: "{{id}}:swatch-group",
          paint: %{"role" => "group"}
        },
        "swatchIndicator" => %{
          attrs: %{
            "data-color-picker-swatch-indicator" => "props",
            "dir" => "structure",
            "hidden" => "state"
          },
          id: "{{id}}:swatch-indicator:{{value}}"
        },
        "swatchTrigger" => %{
          attrs: %{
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
          id: "{{id}}:swatch-trigger:{{value}}",
          paint: %{"type" => "button"}
        },
        "transparencyGrid" => %{
          attrs: %{"data-color-picker-transparency-grid" => "props", "style" => "state"},
          id: "{{id}}:transparency-grid:{{variant}}"
        },
        "trigger" => %{
          attrs: %{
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
          id: "{{id}}:trigger",
          paint: %{"aria-expanded" => "false", "aria-haspopup" => "dialog", "type" => "button"}
        },
        "valueText" => %{
          attrs: %{
            "data-color-picker-value-text" => "props",
            "data-disabled" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:value-text"
        }
      },
      props: %{
        "closeOnSelect" => %{
          attr: "closeOnSelect",
          kind: "boolean",
          assign: "close_on_select",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "format" => %{
          attr: "format",
          kind: "string",
          assign: "format",
          default_attr: "defaultFormat",
          control: true
        },
        "inline" => %{attr: "inline", kind: "boolean", assign: "inline", default: false},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "locale" => %{attr: "locale", kind: "string", assign: "locale"},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "open" => %{
          attr: "open",
          kind: "boolean",
          assign: "open",
          default_attr: "defaultOpen",
          control: true,
          default: false
        },
        "parentId" => %{attr: "parentId", kind: "string", assign: "parent_id"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "value" => %{
          attr: "value",
          kind: "string",
          assign: "value",
          default_attr: "defaultValue",
          control: true
        }
      },
      commands: %{
        "set_value" => %{api: "setValue", payload: ["value"]}
      }
    },
    "combobox" => %{
      package: "@zag-js/combobox",
      parts: %{
        "chip" => %{
          attrs: %{
            "aria-disabled" => "state",
            "data-combobox-chip" => "props",
            "data-disabled" => "state",
            "data-value" => "props",
            "dir" => "structure",
            "id" => "structure",
            "tabindex" => "state"
          },
          id: "{{id}}:chip:{{value}}"
        },
        "chipGroup" => %{
          attrs: %{
            "aria-labelledby" => "structure",
            "data-combobox-chip-group" => "props",
            "data-disabled" => "state",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:chip-group",
          paint: %{"role" => "toolbar"}
        },
        "chipRemoveTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-combobox-chip-remove-trigger" => "props",
            "data-disabled" => "state",
            "data-value" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "tabindex" => "state",
            "type" => "structure"
          },
          id: "{{id}}:chip-remove-trigger",
          paint: %{"type" => "button"}
        },
        "clearTrigger" => %{
          attrs: %{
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
          id: "{{id}}:clear-trigger",
          paint: %{"type" => "button"}
        },
        "content" => %{
          attrs: %{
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
          id: "{{id}}:content",
          paint: %{"role" => "presentation"}
        },
        "control" => %{
          attrs: %{
            "data-combobox-control" => "props",
            "data-disabled" => "state",
            "data-focus" => "state",
            "data-invalid" => "state",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:control"
        },
        "empty" => %{
          attrs: %{
            "aria-atomic" => "state",
            "aria-live" => "state",
            "data-combobox-empty" => "props",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:empty",
          paint: %{"role" => "status"}
        },
        "hiddenInput" => %{
          attrs: %{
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
          id: "{{id}}:hidden-input",
          paint: %{"type" => "text"}
        },
        "input" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"aria-expanded" => "false", "role" => "combobox", "type" => "text"}
        },
        "item" => %{
          attrs: %{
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
          id: "{{id}}:option:{{value}}",
          paint: %{"aria-selected" => "false", "role" => "option"}
        },
        "itemGroup" => %{
          attrs: %{
            "aria-labelledby" => "structure",
            "data-combobox-item-group" => "props",
            "dir" => "structure",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:optgroup:{{group_id}}",
          paint: %{"role" => "group"}
        },
        "itemGroupLabel" => %{
          attrs: %{
            "data-combobox-item-group-label" => "props",
            "dir" => "structure",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:optgroup-label:{{group_id}}",
          paint: %{"role" => "presentation"}
        },
        "itemIndicator" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-combobox-item-indicator" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "hidden" => "state"
          },
          id: "{{id}}:item-indicator:{{value}}"
        },
        "itemText" => %{
          attrs: %{
            "data-combobox-item-text" => "props",
            "data-disabled" => "state",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:item-text:{{value}}"
        },
        "label" => %{
          attrs: %{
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
          id: "{{id}}:label"
        },
        "list" => %{
          attrs: %{
            "aria-labelledby" => "structure",
            "data-combobox-list" => "props",
            "id" => "structure",
            "role" => "structure",
            "tabindex" => "state"
          },
          id: "{{id}}:list",
          paint: %{"role" => "listbox"}
        },
        "positioner" => %{
          attrs: %{
            "data-combobox-positioner" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:positioner"
        },
        "root" => %{
          attrs: %{
            "data-combobox-root" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "separator" => %{
          attrs: %{
            "aria-orientation" => "structure",
            "data-combobox-separator" => "props",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:separator",
          paint: %{"aria-orientation" => "horizontal", "role" => "separator"}
        },
        "trigger" => %{
          attrs: %{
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
          },
          id: "{{id}}:trigger",
          paint: %{"aria-expanded" => "false", "aria-haspopup" => "listbox", "type" => "button"}
        }
      },
      props: %{
        "allowCustomValue" => %{
          attr: "allowCustomValue",
          kind: "boolean",
          assign: "allow_custom_value",
          default: false
        },
        "autoFocus" => %{attr: "autoFocus", kind: "boolean", assign: "auto_focus", default: false},
        "autoHighlight" => %{
          attr: "autoHighlight",
          kind: "boolean",
          assign: "auto_highlight",
          default: false
        },
        "closeOnSelect" => %{
          attr: "closeOnSelect",
          kind: "boolean",
          assign: "close_on_select",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "highlightedValue" => %{
          attr: "highlightedValue",
          kind: "string",
          assign: "highlighted_value",
          default_attr: "defaultHighlightedValue",
          control: true
        },
        "inline" => %{attr: "inline", kind: "boolean", assign: "inline", default: false},
        "inputValue" => %{
          attr: "inputValue",
          kind: "string",
          assign: "input_value",
          default_attr: "defaultInputValue",
          control: true
        },
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "loading" => %{attr: "loading", kind: "boolean", assign: "loading", default: false},
        "loopFocus" => %{attr: "loopFocus", kind: "boolean", assign: "loopFocus", default: false},
        "maxSelected" => %{
          attr: "maxSelected",
          kind: "number",
          assign: "max_selected",
          default: 0
        },
        "multiple" => %{attr: "multiple", kind: "boolean", assign: "multiple", default: false},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "open" => %{
          attr: "open",
          kind: "boolean",
          assign: "open",
          default_attr: "defaultOpen",
          control: true,
          default: false
        },
        "openOnClick" => %{
          attr: "openOnClick",
          kind: "boolean",
          assign: "open_on_click",
          default: false
        },
        "openOnKeyPress" => %{
          attr: "openOnKeyPress",
          kind: "boolean",
          assign: "open_on_key_press",
          default: false
        },
        "pageSize" => %{attr: "pageSize", kind: "number", assign: "page_size", default: 0},
        "placeholder" => %{attr: "placeholder", kind: "string", assign: "placeholder"},
        "popupType" => %{attr: "popupType", kind: "string", assign: "popup_type"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "selectionBehavior" => %{
          attr: "selectionBehavior",
          kind: "string",
          assign: "selection_behavior"
        },
        "value" => %{
          attr: "value",
          kind: "stringList",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: []
        }
      },
      commands: %{
        "set_open" => %{api: "setOpen", payload: ["open"]},
        "set_value" => %{api: "setValue", payload: ["value"]}
      }
    },
    "date-picker" => %{
      package: "@zag-js/date-picker",
      parts: %{
        "clearTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-date-picker-clear-trigger" => "props",
            "dir" => "structure",
            "hidden" => "state",
            "type" => "structure"
          },
          id: "{{id}}:clear-trigger",
          paint: %{"type" => "button"}
        },
        "content" => %{
          attrs: %{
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
          id: "{{id}}:content",
          paint: %{"role" => "application"}
        },
        "control" => %{
          attrs: %{
            "data-date-picker-control" => "props",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-placeholder-shown" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:control"
        },
        "input" => %{
          attrs: %{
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
          id: "{{id}}:input:{{index}}"
        },
        "label" => %{
          attrs: %{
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
          id: "{{id}}:label:{{index}}"
        },
        "monthSelect" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-date-picker-month-select" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "id" => "structure",
            "value" => "structure"
          },
          id: "{{id}}:month-select"
        },
        "nextTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-date-picker-next-trigger" => "props",
            "data-disabled" => "state",
            "dir" => "structure",
            "disabled" => "structure",
            "id" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:next:{{value}}",
          paint: %{"type" => "button"}
        },
        "positioner" => %{
          attrs: %{
            "data-date-picker-positioner" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:positioner"
        },
        "presetTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-date-picker-preset-trigger" => "props",
            "type" => "structure"
          },
          id: "{{id}}:preset-trigger",
          paint: %{"type" => "button"}
        },
        "previousTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-date-picker-previous-trigger" => "props",
            "data-disabled" => "state",
            "dir" => "structure",
            "disabled" => "structure",
            "id" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:previous:{{value}}",
          paint: %{"type" => "button"}
        },
        "rangeText" => %{
          attrs: %{"data-date-picker-range-text" => "props", "dir" => "structure"},
          id: "{{id}}:range-text"
        },
        "root" => %{
          attrs: %{
            "data-date-picker-root" => "props",
            "data-disabled" => "state",
            "data-empty" => "props",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "table" => %{
          attrs: %{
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
          id: "{{id}}:table:{{value}}",
          paint: %{"role" => "grid"}
        },
        "tableBody" => %{
          attrs: %{
            "data-date-picker-table-body" => "props",
            "data-disabled" => "state",
            "data-view" => "props"
          },
          id: "{{id}}:table-body"
        },
        "tableCell" => %{attrs: %{}, id: "{{id}}:table-cell"},
        "tableCellTrigger" => %{attrs: %{}, id: "{{id}}:table-cell-trigger"},
        "tableHead" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-date-picker-table-head" => "props",
            "data-disabled" => "state",
            "data-view" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:table-head"
        },
        "tableHeader" => %{
          attrs: %{
            "data-date-picker-table-header" => "props",
            "data-disabled" => "state",
            "data-view" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:table-header"
        },
        "tableRow" => %{
          attrs: %{
            "aria-disabled" => "state",
            "data-date-picker-table-row" => "props",
            "data-disabled" => "state",
            "data-view" => "props"
          },
          id: "{{id}}:table-row"
        },
        "trigger" => %{
          attrs: %{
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
          id: "{{id}}:trigger",
          paint: %{"aria-expanded" => "false", "aria-haspopup" => "grid", "type" => "button"}
        },
        "view" => %{
          attrs: %{
            "data-date-picker-view" => "props",
            "data-view" => "props",
            "hidden" => "state"
          },
          id: "{{id}}:view"
        },
        "viewControl" => %{
          attrs: %{
            "data-date-picker-view-control" => "props",
            "data-view" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:view-control"
        },
        "viewTrigger" => %{
          attrs: %{
            "aria-description" => "state",
            "data-date-picker-view-trigger" => "props",
            "data-disabled" => "state",
            "data-view" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "id" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:view:{{value}}",
          paint: %{"type" => "button"}
        },
        "yearSelect" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-date-picker-year-select" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "id" => "structure",
            "value" => "structure"
          },
          id: "{{id}}:year-select"
        }
      },
      props: %{
        "allowOutsideDaySelection" => %{
          attr: "allowOutsideDaySelection",
          kind: "boolean",
          assign: "allow_outside_day_selection",
          default: false
        },
        "allowUnavailableInRange" => %{
          attr: "allowUnavailableInRange",
          kind: "boolean",
          assign: "allow_unavailable_in_range",
          default: false
        },
        "closeOnSelect" => %{
          attr: "closeOnSelect",
          kind: "boolean",
          assign: "close_on_select",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "fixedWeeks" => %{
          attr: "fixedWeeks",
          kind: "boolean",
          assign: "fixed_weeks",
          default: false
        },
        "focusedValue" => %{
          attr: "focusedValue",
          kind: "string",
          assign: "focused_value",
          default_attr: "defaultFocusedValue",
          control: true
        },
        "inline" => %{attr: "inline", kind: "boolean", assign: "inline", default: false},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "locale" => %{attr: "locale", kind: "string", assign: "locale"},
        "maxSelectedDates" => %{
          attr: "maxSelectedDates",
          kind: "number",
          assign: "max_selected_dates",
          default: 0
        },
        "maxView" => %{attr: "maxView", kind: "string", assign: "max_view"},
        "minView" => %{attr: "minView", kind: "string", assign: "min_view"},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "numOfMonths" => %{
          attr: "numOfMonths",
          kind: "number",
          assign: "num_of_months",
          default: 0
        },
        "open" => %{
          attr: "open",
          kind: "boolean",
          assign: "open",
          default_attr: "defaultOpen",
          control: true,
          default: false
        },
        "openOnClick" => %{
          attr: "openOnClick",
          kind: "boolean",
          assign: "open_on_click",
          default: false
        },
        "parentId" => %{attr: "parentId", kind: "string", assign: "parent_id"},
        "placeholder" => %{attr: "placeholder", kind: "string", assign: "placeholder"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "selectionMode" => %{attr: "selectionMode", kind: "string", assign: "selection_mode"},
        "showWeekNumbers" => %{
          attr: "showWeekNumbers",
          kind: "boolean",
          assign: "show_week_numbers",
          default: false
        },
        "startOfWeek" => %{
          attr: "startOfWeek",
          kind: "number",
          assign: "start_of_week",
          default: 0
        },
        "timeZone" => %{attr: "timeZone", kind: "string", assign: "time_zone"},
        "value" => %{
          attr: "value",
          kind: "stringList",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: []
        },
        "view" => %{
          attr: "view",
          kind: "string",
          assign: "view",
          default_attr: "defaultView",
          control: true
        }
      },
      commands: %{
        "set_value" => %{api: "setValue", payload: ["value"]}
      }
    },
    "dialog" => %{
      package: "@zag-js/dialog",
      parts: %{
        "backdrop" => %{
          attrs: %{
            "data-dialog-backdrop" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "hidden" => "state",
            "style" => "state"
          },
          id: "{{id}}:backdrop"
        },
        "closeTrigger" => %{
          attrs: %{
            "data-dialog-close-trigger" => "props",
            "dir" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:close-trigger",
          paint: %{"type" => "button"}
        },
        "content" => %{
          attrs: %{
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
          id: "{{id}}:content",
          paint: %{"role" => "dialog"}
        },
        "description" => %{
          attrs: %{
            "data-dialog-description" => "props",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:description"
        },
        "positioner" => %{
          attrs: %{"data-dialog-positioner" => "props", "dir" => "structure", "style" => "state"},
          id: "{{id}}:positioner"
        },
        "title" => %{
          attrs: %{"data-dialog-title" => "props", "dir" => "structure", "id" => "structure"},
          id: "{{id}}:title"
        },
        "trigger" => %{
          attrs: %{
            "aria-controls" => "structure",
            "aria-expanded" => "state",
            "aria-haspopup" => "structure",
            "data-dialog-trigger" => "props",
            "data-state" => "state",
            "data-value" => "props",
            "dir" => "structure",
            "id" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:trigger",
          paint: %{"aria-expanded" => "false", "aria-haspopup" => "dialog", "type" => "button"}
        }
      },
      props: %{
        "aria-label" => %{attr: "aria-label", kind: "string", assign: "aria_label"},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "modal" => %{attr: "modal", kind: "string", assign: "modal"},
        "open" => %{
          attr: "open",
          kind: "boolean",
          assign: "open",
          default_attr: "defaultOpen",
          control: true,
          default: false
        },
        "parentId" => %{attr: "parentId", kind: "string", assign: "parent_id"},
        "role" => %{attr: "role", kind: "string", assign: "role"},
        "triggerValue" => %{
          attr: "triggerValue",
          kind: "string",
          assign: "trigger_value",
          default_attr: "defaultTriggerValue",
          control: true
        }
      },
      commands: %{
        "set_open" => %{api: "setOpen", payload: ["open"]}
      }
    },
    "editable" => %{
      package: "@zag-js/editable",
      parts: %{
        "input" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-editable-input" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "hidden" => "state",
            "id" => "structure",
            "value" => "structure"
          },
          id: "{{id}}:input"
        },
        "preview" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-editable-preview" => "props",
            "data-value" => "props",
            "dir" => "structure",
            "hidden" => "state",
            "id" => "structure",
            "role" => "structure",
            "tabindex" => "state"
          },
          id: "{{id}}:preview",
          paint: %{"role" => "button"}
        }
      },
      props: %{
        "activationMode" => %{attr: "activationMode", kind: "string", assign: "activation_mode"},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "editingValue" => %{
          attr: "editingValue",
          kind: "string",
          assign: "editing_value",
          default_attr: "defaultEditingValue",
          control: true
        }
      },
      commands: %{
        "set_value" => %{api: "setValue", payload: ["value"]}
      }
    },
    "file-upload" => %{
      package: "@zag-js/file-upload",
      parts: %{
        "clearTrigger" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-file-upload-clear-trigger" => "props",
            "data-readonly" => "state",
            "dir" => "structure",
            "disabled" => "structure",
            "hidden" => "state",
            "type" => "structure"
          },
          id: "{{id}}:clear-trigger",
          paint: %{"type" => "button"}
        },
        "dropzone" => %{
          attrs: %{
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
          id: "{{id}}:dropzone",
          paint: %{"role" => "button"}
        },
        "hiddenInput" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"type" => "file"}
        },
        "item" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-file-upload-item" => "props",
            "data-type" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:item"
        },
        "itemGroup" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-file-upload-item-group" => "props",
            "data-type" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:item-group:{{group_id}}"
        },
        "itemName" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-file-upload-item-name" => "props",
            "data-type" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:item-name"
        },
        "itemPreview" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-file-upload-item-preview" => "props",
            "data-type" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:item-preview"
        },
        "itemPreviewImage" => %{
          attrs: %{
            "alt" => "structure",
            "data-disabled" => "state",
            "data-file-upload-item-preview-image" => "props",
            "data-type" => "props"
          },
          id: "{{id}}:item-preview-image"
        },
        "itemRemoveTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-disabled" => "state",
            "data-file-upload-item-remove-trigger" => "props",
            "data-readonly" => "state",
            "data-type" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:item-remove-trigger",
          paint: %{"type" => "button"}
        },
        "itemSizeText" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-file-upload-item-size-text" => "props",
            "data-type" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:item-size-text"
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-file-upload-label" => "props",
            "data-invalid" => "state",
            "data-required" => "state",
            "dir" => "structure",
            "for" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-file-upload-root" => "props",
            "data-readonly" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "trigger" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-file-upload-trigger" => "props",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "dir" => "structure",
            "disabled" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:trigger",
          paint: %{"type" => "button"}
        }
      },
      props: %{
        "allowDrop" => %{attr: "allowDrop", kind: "boolean", assign: "allow_drop", default: false},
        "capture" => %{attr: "capture", kind: "string", assign: "capture"},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "directory" => %{attr: "directory", kind: "boolean", assign: "directory", default: false},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "locale" => %{attr: "locale", kind: "string", assign: "locale"},
        "maxFiles" => %{attr: "maxFiles", kind: "number", assign: "max_files", default: 0},
        "maxFileSize" => %{
          attr: "maxFileSize",
          kind: "number",
          assign: "max_file_size",
          default: 0
        },
        "minFileSize" => %{
          attr: "minFileSize",
          kind: "number",
          assign: "min_file_size",
          default: 0
        },
        "multiple" => %{attr: "multiple", kind: "boolean", assign: "multiple", default: false},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "pageDropBehavior" => %{
          attr: "pageDropBehavior",
          kind: "string",
          assign: "page_drop_behavior"
        },
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false}
      },
      commands: %{
        "clear_files" => %{api: "clearFiles", payload: []},
        "clear_rejected" => %{api: "clearRejectedFiles", payload: []},
        "open" => %{api: "openFilePicker", payload: []}
      }
    },
    "floating-panel" => %{
      package: "@zag-js/floating-panel",
      parts: %{
        "body" => %{
          attrs: %{
            "data-floating-panel-body" => "props",
            "dir" => "structure",
            "hidden" => "state"
          },
          id: "{{id}}:body"
        },
        "closeTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-floating-panel-close-trigger" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:close-trigger",
          paint: %{"type" => "button"}
        },
        "content" => %{
          attrs: %{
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
          id: "{{id}}:content",
          paint: %{"role" => "dialog"}
        },
        "control" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-floating-panel-control" => "props",
            "data-stage" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:control"
        },
        "dragTrigger" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-floating-panel-drag-trigger" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:drag-trigger"
        },
        "header" => %{
          attrs: %{
            "data-behind" => "props",
            "data-floating-panel-header" => "props",
            "data-topmost" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:header"
        },
        "positioner" => %{
          attrs: %{
            "data-floating-panel-positioner" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:positioner"
        },
        "resizeTrigger" => %{
          attrs: %{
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
          id: "{{id}}:resize-trigger",
          paint: %{"role" => "button"}
        },
        "stageTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-floating-panel-stage-trigger" => "props",
            "data-stage" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "hidden" => "state",
            "type" => "structure"
          },
          id: "{{id}}:stage-trigger",
          paint: %{"type" => "button"}
        },
        "title" => %{
          attrs: %{
            "data-floating-panel-title" => "props",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:title"
        },
        "trigger" => %{
          attrs: %{
            "aria-controls" => "structure",
            "data-floating-panel-trigger" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "disabled" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:trigger",
          paint: %{"type" => "button"}
        }
      },
      props: %{
        "allowOverflow" => %{
          attr: "allowOverflow",
          kind: "boolean",
          assign: "allow_overflow",
          default: false
        },
        "closeOnEscape" => %{
          attr: "closeOnEscapeKeyDown",
          kind: "boolean",
          assign: "close_on_escape",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "draggable" => %{attr: "draggable", kind: "boolean", assign: "draggable", default: false},
        "gridSize" => %{attr: "gridSize", kind: "number", assign: "grid_size", default: 0},
        "lockAspectRatio" => %{
          attr: "lockAspectRatio",
          kind: "boolean",
          assign: "lock_aspect_ratio",
          default: false
        },
        "open" => %{
          attr: "open",
          kind: "boolean",
          assign: "open",
          default_attr: "defaultOpen",
          control: true,
          default: false
        },
        "persistRect" => %{
          attr: "persistRect",
          kind: "boolean",
          assign: "persist_rect",
          default: false
        },
        "resizable" => %{attr: "resizable", kind: "boolean", assign: "resizable", default: false},
        "strategy" => %{attr: "strategy", kind: "string", assign: "strategy"}
      },
      commands: %{
        "set_open" => %{api: "setOpen", payload: ["open"]}
      }
    },
    "listbox" => %{
      package: "@zag-js/listbox",
      parts: %{
        "content" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-layout" => "props",
            "data-listbox-content" => "props",
            "data-orientation" => "props",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:content"
        },
        "empty" => %{
          attrs: %{
            "aria-atomic" => "state",
            "aria-live" => "state",
            "data-listbox-empty" => "props",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:empty",
          paint: %{"role" => "status"}
        },
        "input" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"aria-haspopup" => "listbox"}
        },
        "item" => %{
          attrs: %{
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
          id: "{{id}}:item:{{value}}",
          paint: %{"aria-selected" => "false", "role" => "option"}
        },
        "itemGroup" => %{
          attrs: %{
            "aria-labelledby" => "structure",
            "data-disabled" => "state",
            "data-listbox-item-group" => "props",
            "data-orientation" => "props",
            "dir" => "structure",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:item-group:{{group_id}}",
          paint: %{"role" => "group"}
        },
        "itemGroupLabel" => %{
          attrs: %{
            "data-listbox-item-group-label" => "props",
            "dir" => "structure",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:item-group-label:{{group_id}}",
          paint: %{"role" => "presentation"}
        },
        "itemIndicator" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-listbox-item-indicator" => "props",
            "data-state" => "state",
            "hidden" => "state"
          },
          id: "{{id}}:item-indicator:{{value}}"
        },
        "itemText" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-listbox-item-text" => "props",
            "data-state" => "state"
          },
          id: "{{id}}:item-text:{{value}}"
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-listbox-label" => "props",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "list" => %{
          attrs: %{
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
          id: "{{id}}:list",
          paint: %{"role" => "listbox"}
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-listbox-root" => "props",
            "data-orientation" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "valueText" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-listbox-value-text" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:value-text"
        }
      },
      props: %{
        "deselectable" => %{
          attr: "deselectable",
          kind: "boolean",
          assign: "deselectable",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "disallowSelectAll" => %{
          attr: "disallowSelectAll",
          kind: "boolean",
          assign: "disallow_select_all",
          default: false
        },
        "highlightedValue" => %{
          attr: "highlightedValue",
          kind: "string",
          assign: "highlighted_value",
          default_attr: "defaultHighlightedValue",
          control: true
        },
        "loopFocus" => %{attr: "loopFocus", kind: "boolean", assign: "loopFocus", default: false},
        "orientation" => %{attr: "orientation", kind: "string", assign: "orientation"},
        "pageSize" => %{attr: "pageSize", kind: "number", assign: "page_size", default: 0},
        "selectionMode" => %{attr: "selectionMode", kind: "string", assign: "selection_mode"},
        "selectOnHighlight" => %{
          attr: "selectOnHighlight",
          kind: "boolean",
          assign: "select_on_highlight",
          default: false
        },
        "typeahead" => %{attr: "typeahead", kind: "boolean", assign: "typeahead", default: false},
        "value" => %{
          attr: "value",
          kind: "stringList",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: []
        }
      },
      commands: %{
        "set_value" => %{api: "setValue", payload: ["value"]},
        "value" => %{query: ["value"]}
      }
    },
    "marquee" => %{
      package: "@zag-js/marquee",
      parts: %{
        "content" => %{
          attrs: %{
            "data-index" => "props",
            "data-marquee-content" => "props",
            "data-orientation" => "props",
            "data-side" => "props",
            "dir" => "structure",
            "id" => "structure",
            "style" => "state"
          },
          id: "{{id}}:content:{{index}}"
        },
        "edge" => %{
          attrs: %{
            "data-marquee-edge" => "props",
            "data-orientation" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:edge"
        },
        "item" => %{
          attrs: %{"data-marquee-item" => "props", "dir" => "structure", "style" => "state"},
          id: "{{id}}:item"
        },
        "root" => %{
          attrs: %{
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
          id: "{{id}}:root",
          paint: %{"role" => "region"}
        },
        "viewport" => %{
          attrs: %{
            "data-marquee-viewport" => "props",
            "data-orientation" => "props",
            "data-side" => "props",
            "style" => "state"
          },
          id: "{{id}}:viewport"
        }
      },
      props: %{
        "autoFill" => %{attr: "autoFill", kind: "boolean", assign: "auto_fill", default: false},
        "delay" => %{attr: "delay", kind: "number", assign: "delay", default: 0},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "loopCount" => %{attr: "loopCount", kind: "number", assign: "loop_count", default: 0},
        "pauseOnInteraction" => %{
          attr: "pauseOnInteraction",
          kind: "boolean",
          assign: "pause_on_interaction",
          default: false
        },
        "playing" => %{
          attr: "playing",
          kind: "boolean",
          assign: "playing",
          default_attr: "defaultPlaying",
          control: true,
          default: false
        },
        "reverse" => %{attr: "reverse", kind: "boolean", assign: "reverse", default: false},
        "side" => %{attr: "side", kind: "string", assign: "side"},
        "spacing" => %{attr: "spacing", kind: "string", assign: "spacing"},
        "speed" => %{attr: "speed", kind: "number", assign: "speed", default: 0}
      },
      commands: %{
        "pause" => %{api: "pause", payload: []},
        "resume" => %{api: "resume", payload: []},
        "toggle_pause" => %{api: "togglePause", payload: []}
      }
    },
    "menu" => %{
      package: "@zag-js/menu",
      parts: %{
        "arrow" => %{
          attrs: %{
            "data-menu-arrow" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:arrow"
        },
        "arrowTip" => %{
          attrs: %{"data-menu-arrow-tip" => "props", "dir" => "structure", "style" => "state"},
          id: "{{id}}:arrow-tip"
        },
        "content" => %{
          attrs: %{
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
          id: "{{id}}:content",
          paint: %{"role" => "menu"}
        },
        "contextTrigger" => %{
          attrs: %{
            "data-menu-context-trigger" => "props",
            "data-state" => "state",
            "data-value" => "props",
            "dir" => "structure",
            "id" => "structure",
            "style" => "state"
          },
          id: "{{id}}:context-trigger"
        },
        "empty" => %{
          attrs: %{
            "aria-atomic" => "state",
            "aria-live" => "state",
            "data-menu-empty" => "props",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:empty",
          paint: %{"role" => "status"}
        },
        "indicator" => %{
          attrs: %{
            "data-menu-indicator" => "props",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:indicator"
        },
        "input" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"role" => "searchbox", "type" => "text"}
        },
        "item" => %{
          attrs: %{
            "data-menu-item" => "props",
            "data-value" => "props",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:{{value}}",
          paint: %{"role" => "menuitem"}
        },
        "itemGroup" => %{
          attrs: %{
            "aria-labelledby" => "structure",
            "data-menu-item-group" => "props",
            "dir" => "structure",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:group:{{group_id}}",
          paint: %{"role" => "group"}
        },
        "itemGroupLabel" => %{
          attrs: %{
            "data-menu-item-group-label" => "props",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:group-label:{{group_id}}"
        },
        "itemIndicator" => %{
          attrs: %{"data-menu-item-indicator" => "props", "dir" => "structure"},
          id: "{{id}}:item-indicator:{{value}}"
        },
        "itemText" => %{
          attrs: %{"data-menu-item-text" => "props", "dir" => "structure"},
          id: "{{id}}:item-text:{{value}}"
        },
        "list" => %{
          attrs: %{
            "data-menu-list" => "props",
            "dir" => "structure",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:list",
          paint: %{"role" => "presentation"}
        },
        "positioner" => %{
          attrs: %{"data-menu-positioner" => "props", "dir" => "structure", "style" => "state"},
          id: "{{id}}:positioner"
        },
        "separator" => %{
          attrs: %{
            "aria-orientation" => "structure",
            "data-menu-separator" => "props",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:separator",
          paint: %{"aria-orientation" => "horizontal", "role" => "separator"}
        },
        "trigger" => %{
          attrs: %{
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
          id: "{{id}}:trigger",
          paint: %{"aria-expanded" => "false", "aria-haspopup" => "menu", "type" => "button"}
        },
        "triggerItem" => %{
          attrs: %{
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
          id: "{{id}}:trigger-item"
        },
        "viewport" => %{
          attrs: %{
            "data-align" => "props",
            "data-menu-viewport" => "props",
            "data-side" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "hidden" => "state",
            "style" => "state"
          },
          id: "{{id}}:viewport"
        }
      },
      props: %{
        "aria-label" => %{attr: "aria-label", kind: "string", assign: "aria_label"},
        "autoHighlight" => %{attr: "autoHighlight", kind: "string", assign: "auto_highlight"},
        "closeOnSelect" => %{
          attr: "closeOnSelect",
          kind: "boolean",
          assign: "close_on_select",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "highlightedValue" => %{
          attr: "highlightedValue",
          kind: "string",
          assign: "highlighted_value",
          default_attr: "defaultHighlightedValue",
          control: true
        },
        "loopFocus" => %{attr: "loopFocus", kind: "boolean", assign: "loopFocus", default: false},
        "modal" => %{attr: "modal", kind: "boolean", assign: "modal", default: false},
        "open" => %{
          attr: "open",
          kind: "boolean",
          assign: "open",
          default_attr: "defaultOpen",
          control: true,
          default: false
        },
        "pageSize" => %{attr: "pageSize", kind: "number", assign: "page_size", default: 0},
        "parentId" => %{attr: "parentId", kind: "string", assign: "parent_id"},
        "popupType" => %{attr: "popupType", kind: "string", assign: "popup_type"},
        "triggerValue" => %{
          attr: "triggerValue",
          kind: "string",
          assign: "trigger_value",
          default_attr: "defaultTriggerValue",
          control: true
        },
        "typeahead" => %{attr: "typeahead", kind: "boolean", assign: "typeahead", default: false}
      },
      commands: %{
        "set_open" => %{api: "setOpen", payload: ["open"]}
      }
    },
    "number-input" => %{
      package: "@zag-js/number-input",
      parts: %{
        "control" => %{
          attrs: %{
            "aria-disabled" => "state",
            "aria-invalid" => "state",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-number-input-control" => "props",
            "data-readonly" => "state",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:control",
          paint: %{"role" => "group"}
        },
        "decrementTrigger" => %{
          attrs: %{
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
          id: "{{id}}:decrement-trigger",
          paint: %{"type" => "button"}
        },
        "hiddenInput" => %{
          attrs: %{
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
          id: "{{id}}:hidden-input",
          paint: %{"type" => "number"}
        },
        "incrementTrigger" => %{
          attrs: %{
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
          id: "{{id}}:increment-trigger",
          paint: %{"type" => "button"}
        },
        "input" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"type" => "text"}
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-number-input-label" => "props",
            "data-readonly" => "state",
            "data-required" => "state",
            "dir" => "structure",
            "for" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-number-input-root" => "props",
            "data-readonly" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "scrubber" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-number-input-scrubber" => "props",
            "dir" => "structure",
            "role" => "structure",
            "style" => "state"
          },
          id: "{{id}}:scrubber",
          paint: %{"role" => "presentation"}
        },
        "scrubberCursor" => %{
          attrs: %{
            "data-number-input-scrubber-cursor" => "props",
            "hidden" => "state",
            "style" => "state"
          },
          id: "{{id}}:scrubber-cursor"
        },
        "valueText" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-number-input-value-text" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:value-text"
        }
      },
      props: %{
        "allowMouseWheel" => %{
          attr: "allowMouseWheel",
          kind: "boolean",
          assign: "allow_mouse_wheel",
          default: false
        },
        "allowOutOfRange" => %{
          attr: "allowOutOfRange",
          kind: "boolean",
          assign: "allow_out_of_range",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "focusInputOnChange" => %{
          attr: "focusInputOnChange",
          kind: "boolean",
          assign: "focus_input_on_change",
          default: false
        },
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "inputMode" => %{attr: "inputMode", kind: "string", assign: "input_mode"},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "largeStep" => %{attr: "largeStep", kind: "number", assign: "large_step", default: 0},
        "locale" => %{attr: "locale", kind: "string", assign: "locale"},
        "max" => %{attr: "max", kind: "number", assign: "max", default: 100},
        "min" => %{attr: "min", kind: "number", assign: "min", default: 0},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "pattern" => %{attr: "pattern", kind: "string", assign: "pattern"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "scrubberDirection" => %{
          attr: "scrubberDirection",
          kind: "string",
          assign: "scrubber_direction"
        },
        "scrubberPixelSensitivity" => %{
          attr: "scrubberPixelSensitivity",
          kind: "number",
          assign: "scrubber_pixel_sensitivity",
          default: 0
        },
        "scrubberTeleportDistance" => %{
          attr: "scrubberTeleportDistance",
          kind: "number",
          assign: "scrubber_teleport_distance",
          default: 0
        },
        "smallStep" => %{attr: "smallStep", kind: "number", assign: "small_step", default: 0},
        "snapOnStep" => %{
          attr: "snapOnStep",
          kind: "boolean",
          assign: "snap_on_step",
          default: false
        },
        "spinOnPress" => %{
          attr: "spinOnPress",
          kind: "boolean",
          assign: "spin_on_press",
          default: false
        },
        "step" => %{attr: "step", kind: "number", assign: "step", default: 1},
        "value" => %{
          attr: "value",
          kind: "number",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: 0
        }
      },
      commands: %{
        "clear_value" => %{api: "clearValue", payload: []},
        "decrement" => %{api: "decrement", payload: []},
        "focus" => %{api: "focus", payload: []},
        "increment" => %{api: "increment", payload: []},
        "set_to_max" => %{api: "setToMax", payload: []},
        "set_to_min" => %{api: "setToMin", payload: []},
        "set_value" => %{api: "setValue", payload: ["value"]},
        "state" => %{query: ["value", "focused"]}
      }
    },
    "pagination" => %{
      package: "@zag-js/pagination",
      parts: %{
        "ellipsis" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-index" => "props",
            "data-pagination-ellipsis" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:ellipsis:{{index}}"
        },
        "firstTrigger" => %{
          attrs: %{
            "aria-disabled" => "state",
            "aria-label" => "structure",
            "data-disabled" => "state",
            "data-pagination-first-trigger" => "props",
            "dir" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:first-trigger",
          paint: %{"type" => "button"}
        },
        "item" => %{
          attrs: %{
            "aria-disabled" => "state",
            "aria-label" => "structure",
            "data-disabled" => "state",
            "data-index" => "props",
            "data-pagination-item" => "props",
            "dir" => "structure",
            "id" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:item:{{value}}",
          paint: %{"type" => "button"}
        },
        "lastTrigger" => %{
          attrs: %{
            "aria-disabled" => "state",
            "aria-label" => "structure",
            "data-disabled" => "state",
            "data-pagination-last-trigger" => "props",
            "dir" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:last-trigger",
          paint: %{"type" => "button"}
        },
        "nextTrigger" => %{
          attrs: %{
            "aria-disabled" => "state",
            "aria-label" => "structure",
            "data-disabled" => "state",
            "data-pagination-next-trigger" => "props",
            "dir" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:next-trigger",
          paint: %{"type" => "button"}
        },
        "previousTrigger" => %{
          attrs: %{
            "aria-disabled" => "state",
            "aria-label" => "structure",
            "data-disabled" => "state",
            "data-pagination-previous-trigger" => "props",
            "dir" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:previous-trigger",
          paint: %{"type" => "button"}
        },
        "root" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-disabled" => "state",
            "data-pagination-root" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        }
      },
      props: %{
        "boundaryCount" => %{
          attr: "boundaryCount",
          kind: "number",
          assign: "boundary_count",
          default: 0
        },
        "count" => %{attr: "count", kind: "number", assign: "count", default: 0},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "page" => %{
          attr: "page",
          kind: "number",
          assign: "page",
          default_attr: "defaultPage",
          control: true,
          default: 1
        },
        "pageSize" => %{
          attr: "pageSize",
          kind: "number",
          assign: "page_size",
          default_attr: "defaultPageSize",
          control: true,
          default: 0
        },
        "siblingCount" => %{
          attr: "siblingCount",
          kind: "number",
          assign: "sibling_count",
          default: 0
        },
        "type" => %{attr: "type", kind: "string", assign: "type"}
      },
      commands: %{
        "go_to_first_page" => %{api: "goToFirstPage", payload: []},
        "go_to_last_page" => %{api: "goToLastPage", payload: []},
        "go_to_next_page" => %{api: "goToNextPage", payload: []},
        "go_to_prev_page" => %{api: "goToPreviousPage", payload: []},
        "set_page" => %{api: "setPage", payload: ["page"]},
        "set_page_size" => %{api: "setPageSize", payload: ["pageSize"]}
      }
    },
    "password-input" => %{
      package: "@zag-js/password-input",
      parts: %{
        "control" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-password-input-control" => "props",
            "data-readonly" => "state"
          },
          id: "{{id}}:control"
        },
        "indicator" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-password-input-indicator" => "props",
            "data-readonly" => "state",
            "data-state" => "state"
          },
          id: "{{id}}:indicator"
        },
        "input" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"type" => "password"}
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-password-input-label" => "props",
            "data-readonly" => "state",
            "data-required" => "state",
            "for" => "structure"
          },
          id: "{{id}}:label"
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-password-input-root" => "props",
            "data-readonly" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "visibilityTrigger" => %{
          attrs: %{
            "aria-controls" => "structure",
            "aria-label" => "structure",
            "data-disabled" => "state",
            "data-password-input-visibility-trigger" => "props",
            "data-readonly" => "state",
            "data-state" => "state",
            "disabled" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:visibility-trigger",
          paint: %{"type" => "button"}
        }
      },
      props: %{
        "autoComplete" => %{attr: "autoComplete", kind: "string", assign: "auto_complete"},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "ignorePasswordManagers" => %{
          attr: "ignorePasswordManagers",
          kind: "boolean",
          assign: "ignore_password_managers",
          default: false
        },
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "visible" => %{
          attr: "visible",
          kind: "boolean",
          assign: "visible",
          default_attr: "defaultVisible",
          control: true,
          default: false
        }
      },
      commands: %{
        "focus" => %{api: "focus", payload: []},
        "set_visible" => %{api: "setVisible", payload: ["visible"]},
        "toggle_visible" => %{api: "toggleVisible", payload: []}
      }
    },
    "pin-input" => %{
      package: "@zag-js/pin-input",
      parts: %{
        "control" => %{
          attrs: %{
            "aria-labelledby" => "structure",
            "data-pin-input-control" => "props",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:control",
          paint: %{"role" => "group"}
        },
        "hiddenInput" => %{
          attrs: %{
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
          id: "{{id}}:hidden",
          paint: %{"type" => "text"}
        },
        "input" => %{
          attrs: %{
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
          id: "{{id}}:{{index}}",
          paint: %{"type" => "tel"}
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-pin-input-label" => "props",
            "data-readonly" => "state",
            "data-required" => "state",
            "dir" => "structure",
            "for" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-filled" => "props",
            "data-invalid" => "state",
            "data-pin-input-root" => "props",
            "data-readonly" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        }
      },
      props: %{
        "autoFocus" => %{attr: "autoFocus", kind: "boolean", assign: "auto_focus", default: false},
        "autoSubmit" => %{
          attr: "autoSubmit",
          kind: "boolean",
          assign: "auto_submit",
          default: false
        },
        "count" => %{attr: "count", kind: "number", assign: "count", default: 0},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "inputMode" => %{attr: "inputMode", kind: "string", assign: "input_mode"},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "mask" => %{attr: "mask", kind: "boolean", assign: "mask", default: false},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "otp" => %{attr: "otp", kind: "boolean", assign: "otp", default: false},
        "pattern" => %{attr: "pattern", kind: "string", assign: "pattern"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "validationType" => %{attr: "validationType", kind: "string", assign: "validation_type"},
        "value" => %{
          attr: "value",
          kind: "stringList",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: []
        }
      },
      commands: %{
        "clear" => %{api: "clearValue", payload: []},
        "set_value" => %{api: "setValue", payload: ["value"]},
        "value" => %{query: ["value"]}
      }
    },
    "radio-group" => %{
      package: "@zag-js/radio-group",
      parts: %{
        "hiddenInput" => %{
          attrs: %{
            "aria-invalid" => "state",
            "aria-labelledby" => "structure",
            "checked" => "structure",
            "data-radio-group-hidden-input" => "props",
            "disabled" => "structure",
            "form" => "structure",
            "id" => "structure",
            "name" => "structure",
            "required" => "structure",
            "style" => "state",
            "type" => "structure",
            "value" => "structure"
          },
          id: "{{id}}:radio-input:{{value}}",
          paint: %{"type" => "radio"}
        },
        "item" => %{
          attrs: %{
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
          id: "{{id}}:radio:{{value}}"
        },
        "itemControl" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-orientation" => "props",
            "data-radio-group-item-control" => "props",
            "data-readonly" => "state",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:item-control:{{value}}"
        },
        "itemText" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-orientation" => "props",
            "data-radio-group-item-text" => "props",
            "data-readonly" => "state",
            "data-state" => "state",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:radio-label:{{value}}"
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-orientation" => "props",
            "data-radio-group-label" => "props",
            "data-required" => "state",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "root" => %{
          attrs: %{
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
          },
          id: "{{id}}:root",
          paint: %{"aria-orientation" => "vertical", "role" => "radiogroup"}
        }
      },
      props: %{
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "orientation" => %{attr: "orientation", kind: "string", assign: "orientation"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "value" => %{
          attr: "value",
          kind: "string",
          assign: "value",
          default_attr: "defaultValue",
          control: true
        }
      },
      commands: %{
        "clear_value" => %{api: "clearValue", payload: []},
        "focus" => %{api: "focus", payload: []},
        "set_value" => %{api: "setValue", payload: ["value"]},
        "value" => %{query: ["value"]}
      }
    },
    "select" => %{
      package: "@zag-js/select",
      parts: %{
        "clearTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-invalid" => "state",
            "data-select-clear-trigger" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "hidden" => "state",
            "type" => "structure"
          },
          id: "{{id}}:clear-trigger",
          paint: %{"type" => "button"}
        },
        "content" => %{
          attrs: %{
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
          id: "{{id}}:content",
          paint: %{"role" => "presentation"}
        },
        "control" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-select-control" => "props",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:control"
        },
        "empty" => %{
          attrs: %{
            "aria-atomic" => "state",
            "aria-live" => "state",
            "data-select-empty" => "props",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:empty",
          paint: %{"role" => "status"}
        },
        "hiddenSelect" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "aria-labelledby" => "structure",
            "disabled" => "structure",
            "form" => "structure",
            "id" => "structure",
            "name" => "structure",
            "required" => "structure",
            "style" => "state",
            "tabindex" => "state",
            "value" => "structure"
          },
          id: "{{id}}:select"
        },
        "indicator" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-select-indicator" => "props",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:indicator"
        },
        "input" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"role" => "searchbox", "type" => "text"}
        },
        "item" => %{
          attrs: %{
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
          id: "{{id}}:option:{{value}}",
          paint: %{"aria-selected" => "false", "role" => "option"}
        },
        "itemGroup" => %{
          attrs: %{
            "aria-labelledby" => "structure",
            "data-disabled" => "state",
            "data-select-item-group" => "props",
            "dir" => "structure",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:optgroup:{{group_id}}",
          paint: %{"role" => "group"}
        },
        "itemGroupLabel" => %{
          attrs: %{
            "data-select-item-group-label" => "props",
            "dir" => "structure",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:optgroup-label:{{group_id}}",
          paint: %{"role" => "presentation"}
        },
        "itemIndicator" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-select-item-indicator" => "props",
            "data-state" => "state",
            "hidden" => "state"
          },
          id: "{{id}}:item-indicator:{{value}}"
        },
        "itemText" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-select-item-text" => "props",
            "data-state" => "state"
          },
          id: "{{id}}:item-text:{{value}}"
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-select-label" => "props",
            "dir" => "structure",
            "for" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "list" => %{
          attrs: %{
            "aria-labelledby" => "structure",
            "data-select-list" => "props",
            "dir" => "structure",
            "id" => "structure",
            "role" => "structure",
            "tabindex" => "state"
          },
          id: "{{id}}:list",
          paint: %{"role" => "listbox"}
        },
        "positioner" => %{
          attrs: %{"data-select-positioner" => "props", "dir" => "structure", "style" => "state"},
          id: "{{id}}:positioner"
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-select-root" => "props",
            "data-state" => "state",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "scrollArrow" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-placement" => "state",
            "data-select-scroll-arrow" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "hidden" => "state"
          },
          id: "{{id}}:scroll-arrow"
        },
        "trigger" => %{
          attrs: %{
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
          id: "{{id}}:trigger",
          paint: %{
            "aria-expanded" => "false",
            "aria-haspopup" => "listbox",
            "role" => "combobox",
            "type" => "button"
          }
        },
        "valueText" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-select-value-text" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:value-text"
        }
      },
      props: %{
        "alignItemWithTrigger" => %{
          attr: "alignItemWithTrigger",
          kind: "boolean",
          assign: "align_item_with_trigger",
          default: false
        },
        "autoComplete" => %{attr: "autoComplete", kind: "string", assign: "auto_complete"},
        "closeOnSelect" => %{
          attr: "closeOnSelect",
          kind: "boolean",
          assign: "close_on_select",
          default: false
        },
        "deselectable" => %{
          attr: "deselectable",
          kind: "boolean",
          assign: "deselectable",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "highlightedValue" => %{
          attr: "highlightedValue",
          kind: "string",
          assign: "highlighted_value",
          default_attr: "defaultHighlightedValue",
          control: true
        },
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "loopFocus" => %{attr: "loopFocus", kind: "boolean", assign: "loopFocus", default: false},
        "maxSelected" => %{
          attr: "maxSelected",
          kind: "number",
          assign: "max_selected",
          default: 0
        },
        "multiple" => %{attr: "multiple", kind: "boolean", assign: "multiple", default: false},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "open" => %{
          attr: "open",
          kind: "boolean",
          assign: "open",
          default_attr: "defaultOpen",
          control: true,
          default: false
        },
        "pageSize" => %{attr: "pageSize", kind: "number", assign: "page_size", default: 0},
        "popupType" => %{attr: "popupType", kind: "string", assign: "popup_type"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "value" => %{
          attr: "value",
          kind: "stringList",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: []
        }
      },
      commands: %{
        "set_open" => %{api: "setOpen", payload: ["open"]},
        "set_value" => %{api: "setValue", payload: ["value"]}
      }
    },
    "signature-pad" => %{
      package: "@zag-js/signature-pad",
      parts: %{
        "clearTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-readonly" => "state",
            "data-signature-pad-clear-trigger" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "hidden" => "state",
            "type" => "structure"
          },
          id: "{{id}}:clear-trigger",
          paint: %{"type" => "button"}
        },
        "control" => %{
          attrs: %{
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
          id: "{{id}}:control",
          paint: %{"role" => "application"}
        },
        "guide" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-signature-pad-guide" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:guide"
        },
        "hiddenInput" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"type" => "text"}
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-required" => "state",
            "data-signature-pad-label" => "props",
            "dir" => "structure",
            "for" => "structure"
          },
          id: "{{id}}:label"
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-signature-pad-root" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "segment" => %{
          attrs: %{"data-signature-pad-segment" => "props", "style" => "state"},
          id: "{{id}}:segment"
        },
        "segmentPath" => %{
          attrs: %{"data-signature-pad-segment-path" => "props"},
          id: "{{id}}:segment-path"
        }
      },
      props: %{
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "paths" => %{
          attr: "paths",
          kind: "stringList",
          assign: "paths",
          default_attr: "defaultPaths",
          control: true,
          default: []
        },
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false}
      },
      commands: %{
        "clear" => %{api: "clear", payload: []}
      }
    },
    "slider" => %{
      package: "@zag-js/slider",
      parts: %{
        "control" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-orientation" => "props",
            "data-readonly" => "state",
            "data-slider-control" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:control"
        },
        "draggingIndicator" => %{
          attrs: %{
            "data-orientation" => "props",
            "data-slider-dragging-indicator" => "props",
            "data-state" => "state",
            "dir" => "structure",
            "hidden" => "state",
            "role" => "structure",
            "style" => "state"
          },
          id: "{{id}}:dragging-indicator",
          paint: %{"role" => "presentation"}
        },
        "hiddenInput" => %{
          attrs: %{
            "data-slider-hidden-input" => "props",
            "disabled" => "structure",
            "form" => "structure",
            "hidden" => "state",
            "id" => "structure",
            "name" => "structure",
            "type" => "structure",
            "value" => "structure"
          },
          id: "{{id}}:input:{{index}}",
          paint: %{"type" => "text"}
        },
        "label" => %{
          attrs: %{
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
          id: "{{id}}:label"
        },
        "marker" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-orientation" => "props",
            "data-slider-marker" => "props",
            "data-state" => "state",
            "data-value" => "props",
            "dir" => "structure",
            "role" => "structure",
            "style" => "state"
          },
          id: "{{id}}:marker:{{value}}",
          paint: %{"role" => "presentation"}
        },
        "markerGroup" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-orientation" => "props",
            "data-slider-marker-group" => "props",
            "dir" => "structure",
            "role" => "structure",
            "style" => "state"
          },
          id: "{{id}}:marker-group",
          paint: %{"role" => "presentation"}
        },
        "range" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-orientation" => "props",
            "data-readonly" => "state",
            "data-slider-range" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:range"
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-orientation" => "props",
            "data-readonly" => "state",
            "data-slider-root" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:root"
        },
        "thumb" => %{
          attrs: %{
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
          id: "{{id}}:thumb:{{index}}",
          paint: %{"aria-orientation" => "horizontal", "role" => "slider"}
        },
        "track" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-orientation" => "props",
            "data-readonly" => "state",
            "data-slider-track" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:track"
        },
        "valueText" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-orientation" => "props",
            "data-readonly" => "state",
            "data-slider-value-text" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:value-text"
        }
      },
      props: %{
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "largeStep" => %{attr: "largeStep", kind: "number", assign: "large_step", default: 0},
        "max" => %{attr: "max", kind: "number", assign: "max", default: 100},
        "min" => %{attr: "min", kind: "number", assign: "min", default: 0},
        "minStepsBetweenThumbs" => %{
          attr: "minStepsBetweenThumbs",
          kind: "number",
          assign: "min_steps_between_thumbs",
          default: 0
        },
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "orientation" => %{attr: "orientation", kind: "string", assign: "orientation"},
        "origin" => %{attr: "origin", kind: "string", assign: "origin"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "step" => %{attr: "step", kind: "number", assign: "step", default: 1},
        "thumbAlignment" => %{attr: "thumbAlignment", kind: "string", assign: "thumb_alignment"},
        "thumbCollisionBehavior" => %{
          attr: "thumbCollisionBehavior",
          kind: "string",
          assign: "thumb_collision_behavior"
        },
        "value" => %{
          attr: "value",
          kind: "numberList",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: [0]
        }
      },
      commands: %{
        "decrement" => %{api: "decrement", payload: ["index"]},
        "increment" => %{api: "increment", payload: ["index"]},
        "set_thumb_value" => %{api: "setThumbValue", payload: ["index", "value"]},
        "set_value" => %{api: "setValue", payload: ["value"]},
        "value" => %{query: ["value"]}
      }
    },
    "switch" => %{
      package: "@zag-js/switch",
      parts: %{
        "control" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-state" => "state",
            "data-switch-control" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:control"
        },
        "hiddenInput" => %{
          attrs: %{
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
          id: "{{id}}:input",
          paint: %{"role" => "switch", "type" => "checkbox"}
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-state" => "state",
            "data-switch-label" => "props",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:label"
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-state" => "state",
            "data-switch-root" => "props",
            "dir" => "structure",
            "for" => "structure"
          },
          id: "{{id}}:root"
        },
        "thumb" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-state" => "state",
            "data-switch-thumb" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:thumb"
        }
      },
      props: %{
        "checked" => %{
          attr: "checked",
          kind: "checked",
          assign: "checked",
          default_attr: "defaultChecked",
          control: true,
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "label" => %{attr: "label", kind: "string", assign: "label"},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "value" => %{attr: "value", kind: "string", assign: "value"}
      },
      commands: %{
        "set_checked" => %{api: "setChecked", payload: ["checked"]},
        "toggle_checked" => %{api: "toggleChecked", payload: []}
      }
    },
    "tabs" => %{
      package: "@zag-js/tabs",
      parts: %{
        "content" => %{
          attrs: %{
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
          id: "{{id}}:content:{{value}}",
          paint: %{"role" => "tabpanel"}
        },
        "indicator" => %{
          attrs: %{
            "data-activation-direction" => "props",
            "data-orientation" => "props",
            "data-tabs-indicator" => "props",
            "dir" => "structure",
            "hidden" => "state",
            "style" => "state"
          },
          id: "{{id}}:indicator"
        },
        "list" => %{
          attrs: %{
            "aria-orientation" => "structure",
            "data-activation-direction" => "props",
            "data-orientation" => "props",
            "data-tabs-list" => "props",
            "dir" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:list",
          paint: %{"aria-orientation" => "horizontal", "role" => "tablist"}
        },
        "root" => %{
          attrs: %{
            "data-activation-direction" => "props",
            "data-orientation" => "props",
            "data-tabs-root" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        },
        "trigger" => %{
          attrs: %{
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
          },
          id: "{{id}}:trigger:{{value}}",
          paint: %{"aria-selected" => "false", "role" => "tab", "type" => "button"}
        }
      },
      props: %{
        "activationMode" => %{attr: "activationMode", kind: "string", assign: "activation_mode"},
        "deselectable" => %{
          attr: "deselectable",
          kind: "boolean",
          assign: "deselectable",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "loopFocus" => %{attr: "loopFocus", kind: "boolean", assign: "loopFocus", default: false},
        "orientation" => %{attr: "orientation", kind: "string", assign: "orientation"},
        "previewOnHover" => %{
          attr: "previewOnHover",
          kind: "boolean",
          assign: "preview_on_hover",
          default: false
        },
        "value" => %{
          attr: "value",
          kind: "string",
          assign: "value",
          default_attr: "defaultValue",
          control: true
        },
        "virtualFocus" => %{
          attr: "virtualFocus",
          kind: "boolean",
          assign: "virtual_focus",
          default: false
        }
      },
      commands: %{
        "set_value" => %{api: "setValue", payload: ["value"]}
      }
    },
    "tags-input" => %{
      package: "@zag-js/tags-input",
      parts: %{
        "clearTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-readonly" => "state",
            "data-tags-input-clear-trigger" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "hidden" => "state",
            "type" => "structure"
          },
          id: "{{id}}:clear-trigger",
          paint: %{"type" => "button"}
        },
        "control" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-tags-input-control" => "props",
            "dir" => "structure",
            "tabindex" => "state"
          },
          id: "{{id}}:control"
        },
        "hiddenInput" => %{
          attrs: %{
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
          id: "{{id}}:hidden-input",
          paint: %{"type" => "text"}
        },
        "input" => %{
          attrs: %{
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
          id: "{{id}}:input"
        },
        "item" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-tags-input-item" => "props",
            "data-value" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:item:{{index}}"
        },
        "itemInput" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-tags-input-item-input" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "hidden" => "state",
            "id" => "structure",
            "tabindex" => "state",
            "value" => "structure"
          },
          id: "{{id}}:tag:{{value}}:{{index}}-input"
        },
        "itemPreview" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-tags-input-item-preview" => "props",
            "data-value" => "props",
            "dir" => "structure",
            "hidden" => "state",
            "id" => "structure"
          },
          id: "{{id}}:tag:{{value}}:{{index}}"
        },
        "itemRemoveTrigger" => %{
          attrs: %{
            "aria-disabled" => "state",
            "aria-label" => "structure",
            "data-disabled" => "state",
            "data-tags-input-item-remove-trigger" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "tabindex" => "state",
            "type" => "structure"
          },
          id: "{{id}}:item-remove-trigger:{{index}}",
          paint: %{"type" => "button"}
        },
        "itemText" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-tags-input-item-text" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:item-text:{{index}}"
        },
        "label" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-required" => "state",
            "data-tags-input-label" => "props",
            "dir" => "structure",
            "for" => "structure"
          },
          id: "{{id}}:label"
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-empty" => "props",
            "data-invalid" => "state",
            "data-readonly" => "state",
            "data-tags-input-root" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:root"
        }
      },
      props: %{
        "addOnPaste" => %{
          attr: "addOnPaste",
          kind: "boolean",
          assign: "add_on_paste",
          default: false
        },
        "allowDuplicates" => %{
          attr: "allowDuplicates",
          kind: "boolean",
          assign: "allow_duplicates",
          default: false
        },
        "allowOverflow" => %{
          attr: "allowOverflow",
          kind: "boolean",
          assign: "allow_overflow",
          default: false
        },
        "autoFocus" => %{attr: "autoFocus", kind: "boolean", assign: "auto_focus", default: false},
        "blurBehavior" => %{attr: "blurBehavior", kind: "string", assign: "blur_behavior"},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "editable" => %{attr: "editable", kind: "boolean", assign: "editable", default: false},
        "form" => %{attr: "form", kind: "string", assign: "form"},
        "inputValue" => %{
          attr: "inputValue",
          kind: "string",
          assign: "input_value",
          default_attr: "defaultInputValue",
          control: true
        },
        "invalid" => %{attr: "invalid", kind: "boolean", assign: "invalid", default: false},
        "max" => %{attr: "max", kind: "number", assign: "max", default: 100},
        "maxLength" => %{attr: "maxLength", kind: "number", assign: "max_length", default: 0},
        "name" => %{attr: "name", kind: "string", assign: "name"},
        "placeholder" => %{attr: "placeholder", kind: "string", assign: "placeholder"},
        "readOnly" => %{attr: "readonly", kind: "boolean", assign: "read_only", default: false},
        "required" => %{attr: "required", kind: "boolean", assign: "required", default: false},
        "value" => %{
          attr: "value",
          kind: "stringList",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: []
        }
      },
      commands: %{
        "add_value" => %{api: "addValue", payload: ["value"]},
        "clear_value" => %{api: "clearValue", payload: []},
        "remove_value" => %{api: "removeValue", payload: ["value"]},
        "set_value" => %{api: "setValue", payload: ["value"]}
      }
    },
    "timer" => %{
      package: "@zag-js/timer",
      parts: %{
        "actionTrigger" => %{
          attrs: %{
            "data-timer-action-trigger" => "props",
            "hidden" => "state",
            "type" => "structure"
          },
          id: "{{id}}:action-trigger",
          paint: %{"type" => "button"}
        },
        "area" => %{
          attrs: %{
            "aria-atomic" => "state",
            "aria-label" => "structure",
            "data-timer-area" => "props",
            "id" => "structure",
            "role" => "structure"
          },
          id: "{{id}}:area",
          paint: %{"role" => "timer"}
        },
        "control" => %{attrs: %{"data-timer-control" => "props"}, id: "{{id}}:control"},
        "item" => %{
          attrs: %{"data-timer-item" => "props", "data-type" => "props", "style" => "state"},
          id: "{{id}}:item:{{type}}"
        },
        "itemLabel" => %{
          attrs: %{"data-timer-item-label" => "props", "data-type" => "props"},
          id: "{{id}}:item-label:{{type}}"
        },
        "itemValue" => %{
          attrs: %{"data-timer-item-value" => "props", "data-type" => "props"},
          id: "{{id}}:item-value:{{type}}"
        },
        "root" => %{attrs: %{"data-timer-root" => "props"}, id: "{{id}}:root"},
        "separator" => %{
          attrs: %{"aria-hidden" => "structure", "data-timer-separator" => "props"},
          id: "{{id}}:separator"
        }
      },
      props: %{
        "autoStart" => %{attr: "autoStart", kind: "boolean", assign: "auto_start", default: false},
        "countdown" => %{attr: "countdown", kind: "boolean", assign: "countdown", default: false},
        "interval" => %{attr: "interval", kind: "number", assign: "interval", default: 0},
        "startMs" => %{attr: "startMs", kind: "number", assign: "start_ms", default: 0},
        "targetMs" => %{attr: "targetMs", kind: "number", assign: "target_ms", default: 0}
      },
      commands: %{
        "pause" => %{api: "pause", payload: []},
        "reset" => %{api: "reset", payload: []},
        "restart" => %{api: "restart", payload: []},
        "resume" => %{api: "resume", payload: []},
        "start" => %{api: "start", payload: []},
        "state" => %{query: ["time", "running"]}
      }
    },
    "toast" => %{
      package: "@zag-js/toast",
      parts: %{
        "actionTrigger" => %{
          attrs: %{"data-toast-action-trigger" => "props", "type" => "structure"},
          id: "{{id}}:action-trigger",
          paint: %{"type" => "button"}
        },
        "closeTrigger" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-toast-close-trigger" => "props",
            "type" => "structure"
          },
          id: "{{id}}:close-trigger",
          paint: %{"type" => "button"}
        },
        "content" => %{
          attrs: %{
            "data-sibling" => "props",
            "data-stack" => "props",
            "data-state" => "state",
            "data-toast-content" => "props"
          },
          id: "{{id}}:content"
        },
        "description" => %{
          attrs: %{"data-toast-description" => "props", "id" => "structure"},
          id: "{{id}}:description"
        },
        "group" => %{
          attrs: %{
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
          id: "{{id}}:group",
          paint: %{"role" => "region"}
        },
        "root" => %{
          attrs: %{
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
          id: "{{id}}:root",
          paint: %{"role" => "group"}
        },
        "title" => %{
          attrs: %{"data-toast-title" => "props", "id" => "structure"},
          id: "{{id}}:title"
        }
      },
      props: %{
        "announce" => %{attr: "announce", kind: "string", assign: "announce"},
        "closable" => %{attr: "closable", kind: "boolean", assign: "closable", default: false},
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "duration" => %{attr: "duration", kind: "number", assign: "duration", default: 0},
        "gap" => %{attr: "gap", kind: "number", assign: "gap", default: 0},
        "index" => %{attr: "index", kind: "number", assign: "index", default: 0},
        "priority" => %{attr: "priority", kind: "number", assign: "priority", default: 0},
        "removeDelay" => %{
          attr: "removeDelay",
          kind: "number",
          assign: "remove_delay",
          default: 0
        }
      },
      commands: %{
        "create" => %{api: "create", payload: ["toast"]},
        "dismiss" => %{api: "dismiss", payload: ["id"]},
        "remove" => %{api: "remove", payload: ["id"]},
        "update" => %{api: "update", payload: ["toast"]}
      }
    },
    "toggle" => %{
      package: "@zag-js/toggle",
      parts: %{
        "indicator" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-pressed" => "state",
            "data-toggle-indicator" => "props"
          },
          id: "{{id}}:indicator"
        },
        "root" => %{
          attrs: %{
            "aria-pressed" => "state",
            "data-disabled" => "state",
            "data-pressed" => "state",
            "data-toggle-root" => "props",
            "disabled" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:root",
          paint: %{"type" => "button"}
        }
      },
      props: %{
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "pressed" => %{
          attr: "pressed",
          kind: "boolean",
          assign: "pressed",
          default_attr: "defaultPressed",
          control: true,
          default: false
        }
      },
      commands: %{
        "set_pressed" => %{api: "setPressed", payload: ["pressed"]},
        "toggle_pressed" => %{api: "togglePressed", payload: []}
      }
    },
    "toggle-group" => %{
      package: "@zag-js/toggle-group",
      parts: %{
        "item" => %{
          attrs: %{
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
          id: "{{id}}:{{value}}",
          paint: %{"type" => "button"}
        },
        "root" => %{
          attrs: %{
            "data-disabled" => "state",
            "data-orientation" => "props",
            "data-toggle-group-root" => "props",
            "dir" => "structure",
            "role" => "structure",
            "style" => "state",
            "tabindex" => "state"
          },
          id: "{{id}}:root",
          paint: %{"role" => "group"}
        }
      },
      props: %{
        "deselectable" => %{
          attr: "deselectable",
          kind: "boolean",
          assign: "deselectable",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "loopFocus" => %{attr: "loopFocus", kind: "boolean", assign: "loopFocus", default: true},
        "multiple" => %{attr: "multiple", kind: "boolean", assign: "multiple", default: false},
        "orientation" => %{attr: "orientation", kind: "string", assign: "orientation"},
        "rovingFocus" => %{
          attr: "rovingFocus",
          kind: "boolean",
          assign: "rovingFocus",
          default: true
        },
        "value" => %{
          attr: "value",
          kind: "stringList",
          assign: "value",
          default_attr: "defaultValue",
          control: true,
          default: []
        }
      },
      commands: %{
        "set_value" => %{api: "setValue", payload: ["value"]},
        "value" => %{query: ["value"]}
      }
    },
    "tooltip" => %{
      package: "@zag-js/tooltip",
      parts: %{
        "arrow" => %{
          attrs: %{
            "data-state" => "state",
            "data-tooltip-arrow" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:arrow"
        },
        "arrowTip" => %{
          attrs: %{"data-tooltip-arrow-tip" => "props", "dir" => "structure", "style" => "state"},
          id: "{{id}}:arrow-tip"
        },
        "content" => %{
          attrs: %{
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
          id: "{{id}}:content",
          paint: %{"role" => "tooltip"}
        },
        "positioner" => %{
          attrs: %{"data-tooltip-positioner" => "props", "dir" => "structure", "style" => "state"},
          id: "{{id}}:positioner"
        },
        "trigger" => %{
          attrs: %{
            "aria-describedby" => "structure",
            "data-expanded" => "state",
            "data-state" => "state",
            "data-tooltip-trigger" => "props",
            "data-value" => "props",
            "dir" => "structure",
            "id" => "structure"
          },
          id: "{{id}}:trigger"
        },
        "viewport" => %{
          attrs: %{
            "data-align" => "props",
            "data-side" => "props",
            "data-state" => "state",
            "data-tooltip-viewport" => "props",
            "dir" => "structure",
            "hidden" => "state",
            "style" => "state"
          },
          id: "{{id}}:viewport"
        }
      },
      props: %{
        "closeDelay" => %{attr: "closeDelay", kind: "number", assign: "close_delay", default: 0},
        "closeOnClick" => %{
          attr: "closeOnClick",
          kind: "boolean",
          assign: "close_on_click",
          default: false
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "disabled" => %{attr: "disabled", kind: "boolean", assign: "disabled", default: false},
        "interactive" => %{
          attr: "interactive",
          kind: "boolean",
          assign: "interactive",
          default: false
        },
        "open" => %{
          attr: "open",
          kind: "boolean",
          assign: "open",
          default_attr: "defaultOpen",
          control: true,
          default: false
        },
        "openDelay" => %{attr: "openDelay", kind: "number", assign: "open_delay", default: 0},
        "triggerValue" => %{
          attr: "triggerValue",
          kind: "string",
          assign: "trigger_value",
          default_attr: "defaultTriggerValue",
          control: true
        }
      },
      commands: %{
        "set_open" => %{api: "setOpen", payload: ["open"]}
      }
    },
    "tree-view" => %{
      package: "@zag-js/tree-view",
      parts: %{
        "cell" => %{
          attrs: %{
            "data-tree-view-cell" => "props",
            "data-value" => "props",
            "role" => "structure"
          },
          id: "{{id}}:cell:{{value}}",
          paint: %{"role" => "gridcell"}
        },
        "indentGuide" => %{
          attrs: %{"data-depth" => "props", "data-tree-view-indent-guide" => "props"},
          id: "{{id}}:indent-guide:{{value}}"
        },
        "label" => %{
          attrs: %{"data-tree-view-label" => "props", "dir" => "structure", "id" => "structure"},
          id: "{{id}}:label"
        },
        "node" => %{
          attrs: %{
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
          id: "{{id}}:node:{{value}}",
          paint: %{"aria-expanded" => "false", "aria-selected" => "false", "role" => "row"}
        },
        "nodeCheckbox" => %{
          attrs: %{
            "aria-checked" => "state",
            "aria-label" => "structure",
            "data-state" => "state",
            "data-tree-view-node-checkbox" => "props",
            "role" => "structure",
            "tabindex" => "state"
          },
          id: "{{id}}:node-checkbox:{{value}}",
          paint: %{"role" => "checkbox"}
        },
        "nodeExpandTrigger" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-state" => "state",
            "data-tree-view-node-expand-trigger" => "props",
            "data-value" => "props",
            "dir" => "structure",
            "disabled" => "structure",
            "role" => "structure",
            "tabindex" => "state"
          },
          id: "{{id}}:node-expand-trigger:{{value}}",
          paint: %{"role" => "button"}
        },
        "nodeGroup" => %{
          attrs: %{
            "data-depth" => "props",
            "data-path" => "props",
            "data-state" => "state",
            "data-tree-view-node-group" => "props",
            "data-value" => "props",
            "dir" => "structure",
            "style" => "state"
          },
          id: "{{id}}:node-group:{{value}}"
        },
        "nodeGroupContent" => %{
          attrs: %{
            "data-depth" => "props",
            "data-path" => "props",
            "data-state" => "state",
            "data-tree-view-node-group-content" => "props",
            "data-value" => "props",
            "dir" => "structure",
            "hidden" => "state",
            "role" => "structure"
          },
          id: "{{id}}:node-group-content:{{value}}",
          paint: %{"role" => "group"}
        },
        "nodeIndicator" => %{
          attrs: %{
            "aria-hidden" => "structure",
            "data-focus" => "state",
            "data-state" => "state",
            "data-tree-view-node-indicator" => "props",
            "data-type" => "props",
            "hidden" => "state"
          },
          id: "{{id}}:node-indicator:{{value}}"
        },
        "nodeRenameInput" => %{
          attrs: %{
            "aria-label" => "structure",
            "data-tree-view-node-rename-input" => "props",
            "hidden" => "state",
            "id" => "structure",
            "type" => "structure"
          },
          id: "{{id}}:rename-input:{{value}}",
          paint: %{"type" => "text"}
        },
        "nodeText" => %{
          attrs: %{
            "data-focus" => "state",
            "data-state" => "state",
            "data-tree-view-node-text" => "props",
            "dir" => "structure"
          },
          id: "{{id}}:node-text:{{value}}"
        },
        "root" => %{
          attrs: %{"data-tree-view-root" => "props", "dir" => "structure"},
          id: "{{id}}:root"
        },
        "tree" => %{
          attrs: %{
            "aria-label" => "structure",
            "aria-labelledby" => "structure",
            "data-tree-view-tree" => "props",
            "dir" => "structure",
            "role" => "structure",
            "tabindex" => "state"
          },
          id: "{{id}}:tree",
          paint: %{"role" => "treegrid"}
        }
      },
      props: %{
        "checkedValue" => %{
          attr: "checkedValue",
          kind: "stringList",
          assign: "checked_value",
          default_attr: "defaultCheckedValue",
          control: true,
          default: []
        },
        "dir" => %{attr: "dir", kind: "string", assign: "dir"},
        "expandedValue" => %{
          attr: "expandedValue",
          kind: "stringList",
          assign: "expanded_value",
          default_attr: "defaultExpandedValue",
          control: true,
          default: []
        },
        "expandOnClick" => %{
          attr: "expandOnClick",
          kind: "boolean",
          assign: "expand_on_click",
          default: false
        },
        "focusedValue" => %{
          attr: "focusedValue",
          kind: "string",
          assign: "focused_value",
          default_attr: "defaultFocusedValue",
          control: true
        },
        "selectedValue" => %{
          attr: "selectedValue",
          kind: "stringList",
          assign: "value",
          default_attr: "defaultSelectedValue",
          control: true,
          default: []
        },
        "selectionMode" => %{attr: "selectionMode", kind: "string", assign: "selection_mode"},
        "typeahead" => %{attr: "typeahead", kind: "boolean", assign: "typeahead", default: true}
      },
      commands: %{
        "expanded_value" => %{query: ["expandedValue"]},
        "set_expanded_value" => %{api: "setExpandedValue", payload: ["value"]},
        "set_selected_value" => %{api: "setSelectedValue", payload: ["value"]},
        "value" => %{query: ["selectedValue"]}
      }
    }
  }

  @doc "Every generated spec, keyed by scope."
  @spec all() :: map()
  def all, do: @specs
end
