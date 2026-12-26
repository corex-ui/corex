defmodule Corex.Dialog.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "dialog",
    parts: [
      trigger: "dialog:{{id}}:trigger",
      backdrop: "dialog:{{id}}:backdrop",
      positioner: "dialog:{{id}}:positioner",
      content: "dialog:{{id}}:content",
      title: "dialog:{{id}}:title",
      description: "dialog:{{id}}:description",
      close_trigger: "dialog:{{id}}:close-trigger"
    ]

  alias Corex.Animation.Scale

  alias Corex.Dialog.Anatomy.{
    Backdrop,
    CloseTrigger,
    Content,
    Description,
    Positioner,
    Props,
    Title,
    Trigger
  }

  @spec props(Props.t()) :: map()
  def props(assigns) do
    animation = assigns.animation
    animation_options = assigns.animation_options

    base = %{
      "id" => assigns.id,
      "data-default-open" => default_presence_attr(assigns.controlled, assigns.open),
      "data-open" => presence_attr(assigns.controlled, assigns.open),
      "data-controlled" => presence_attr(assigns.controlled),
      "data-modal" => presence_attr(assigns.modal),
      "data-close-on-interact-outside" => presence_attr(assigns.close_on_interact_outside),
      "data-close-on-escape-key-down" => presence_attr(assigns.close_on_escape),
      "data-prevent-scroll" => presence_attr(assigns.prevent_scroll),
      "data-restore-focus" => presence_attr(assigns.restore_focus),
      "data-role" => assigns.role,
      "data-initial-focus" => assigns.initial_focus,
      "data-final-focus" => assigns.final_focus,
      "data-dir" => Map.get(assigns, :dir),
      "data-on-open-change" => assigns.on_open_change,
      "data-on-open-change-client" => assigns.on_open_change_client,
      "data-animation" => animation
    }

    merged =
      if animation == "js" do
        Map.merge(base, Scale.to_dataset(animation_options))
      else
        base
      end

    Map.put(merged, "data-dialog-default-label", assigns.label)
  end

  @spec trigger(Trigger.t()) :: map()
  def trigger(assigns) do
    %{
      "data-dialog-trigger" => assigns.id,
      "data-state" => data_state(assigns.open, "open", "closed"),
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "id" => "dialog:#{assigns.id}:trigger",
      "aria-haspopup" => "dialog",
      "aria-expanded" => if(assigns.open, do: "true", else: "false"),
      "aria-controls" => "dialog:#{assigns.id}:content"
    }
  end

  @spec backdrop(Backdrop.t(), String.t()) :: map()
  def backdrop(assigns, animation \\ "instant") do
    base = %{
      "data-dialog-backdrop" => assigns.id,
      "data-state" => data_state(assigns.open, "open", "closed"),
      "dir" => Map.get(assigns, :dir),
      "id" => "dialog:#{assigns.id}:backdrop"
    }

    cond do
      assigns.open -> base
      animation in ["js", "custom"] -> base
      true -> Map.put(base, "hidden", "")
    end
  end

  @spec positioner(Positioner.t()) :: map()
  def positioner(assigns) do
    %{
      "data-dialog-positioner" => assigns.id,
      "data-state" => data_state(Map.get(assigns, :open, false), "open", "closed"),
      "dir" => Map.get(assigns, :dir),
      "id" => "dialog:#{assigns.id}:positioner"
    }
  end

  @spec content(Content.t(), String.t()) :: map()
  def content(assigns, animation \\ "instant") do
    base = %{
      "data-dialog-content" => assigns.id,
      "data-state" => data_state(assigns.open, "open", "closed"),
      "role" => Map.get(assigns, :role, "dialog"),
      "dir" => Map.get(assigns, :dir),
      "id" => "dialog:#{assigns.id}:content"
    }

    base =
      if Map.get(assigns, :has_title, false) do
        Map.put(base, "aria-labelledby", "dialog:#{assigns.id}:title")
      else
        Map.put(base, "aria-label", Map.get(assigns, :label) || "Dialog")
      end

    base =
      if Map.get(assigns, :has_description, false) do
        Map.put(base, "aria-describedby", "dialog:#{assigns.id}:description")
      else
        base
      end

    cond do
      assigns.open -> base
      animation in ["js", "custom"] -> base
      true -> Map.put(base, "hidden", "")
    end
  end

  @spec title(Title.t()) :: map()
  def title(assigns) do
    %{
      "data-dialog-title" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "id" => "dialog:#{assigns.id}:title"
    }
  end

  @spec description(Description.t()) :: map()
  def description(assigns) do
    %{
      "data-dialog-description" => assigns.id,
      "dir" => Map.get(assigns, :dir),
      "id" => "dialog:#{assigns.id}:description"
    }
  end

  @spec close_trigger(CloseTrigger.t()) :: map()
  def close_trigger(assigns) do
    %{
      "data-dialog-close-trigger" => assigns.id,
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "id" => "dialog:#{assigns.id}:close-trigger",
      "aria-label" => assigns.aria_label
    }
  end
end
