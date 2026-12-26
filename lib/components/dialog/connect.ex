defmodule Corex.Dialog.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Component, :connect

  use Corex.Spec.Ignore,
    scope: "dialog",
    parts: [
      :trigger,
      :backdrop,
      :positioner,
      :content,
      :title,
      :description,
      :close_trigger
    ]

  alias Corex.Spec.Connect

  alias Corex.Animation.Scale

  @spec props(map()) :: map()
  def props(assigns) do
    animation = Map.get(assigns, :animation)
    animation_options = Map.get(assigns, :animation_options)

    base = %{
      "id" => Map.get(assigns, :id),
      "data-default-open" =>
        default_presence_attr(Map.get(assigns, :controlled), Map.get(assigns, :open)),
      "data-open" => presence_attr(Map.get(assigns, :controlled), Map.get(assigns, :open)),
      "data-controlled" => presence_attr(Map.get(assigns, :controlled)),
      "data-modal" => presence_attr(Map.get(assigns, :modal)),
      "data-close-on-interact-outside" =>
        presence_attr(Map.get(assigns, :close_on_interact_outside)),
      "data-close-on-escape-key-down" => presence_attr(Map.get(assigns, :close_on_escape)),
      "data-prevent-scroll" => presence_attr(Map.get(assigns, :prevent_scroll)),
      "data-restore-focus" => presence_attr(Map.get(assigns, :restore_focus)),
      "data-role" => Map.get(assigns, :role),
      "data-initial-focus" => Map.get(assigns, :initial_focus),
      "data-final-focus" => Map.get(assigns, :final_focus),
      "data-dir" => Map.get(assigns, :dir),
      "data-on-open-change" => Map.get(assigns, :on_open_change),
      "data-on-open-change-client" => Map.get(assigns, :on_open_change_client),
      "data-animation" => animation
    }

    merged =
      if animation == "js" do
        Map.merge(base, Scale.to_dataset(animation_options))
      else
        base
      end

    Map.put(merged, "data-dialog-default-label", Map.get(assigns, :label))
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    Connect.part("dialog", :trigger, assigns, %{
      "data-state" => data_state(Map.get(assigns, :open), "open", "closed"),
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "aria-haspopup" => "dialog",
      "aria-expanded" => if(Map.get(assigns, :open), do: "true", else: "false"),
      "aria-controls" => "#{Map.get(assigns, :id)}:content"
    })
  end

  @spec backdrop(map(), String.t()) :: map()
  def backdrop(assigns, animation \\ "instant") do
    base =
      Connect.part("dialog", :backdrop, assigns, %{
        "data-state" => data_state(Map.get(assigns, :open), "open", "closed"),
        "dir" => Map.get(assigns, :dir)
      })

    cond do
      Map.get(assigns, :open) -> base
      animation in ["js", "custom"] -> base
      true -> Map.put(base, "hidden", "")
    end
  end

  @spec positioner(map()) :: map()
  def positioner(assigns) do
    Connect.part("dialog", :positioner, assigns, %{
      "data-state" => data_state(Map.get(assigns, :open, false), "open", "closed"),
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec content(map(), String.t()) :: map()
  def content(assigns, animation \\ "instant") do
    base =
      Connect.part("dialog", :content, assigns, %{
        "data-state" => data_state(Map.get(assigns, :open), "open", "closed"),
        "role" => Map.get(assigns, :role, "dialog"),
        "dir" => Map.get(assigns, :dir)
      })

    base =
      if Map.get(assigns, :has_title, false) do
        Map.put(base, "aria-labelledby", "#{Map.get(assigns, :id)}:title")
      else
        Map.put(base, "aria-label", Map.get(assigns, :label) || "Dialog")
      end

    base =
      if Map.get(assigns, :has_description, false) do
        Map.put(base, "aria-describedby", "#{Map.get(assigns, :id)}:description")
      else
        base
      end

    cond do
      Map.get(assigns, :open) -> base
      animation in ["js", "custom"] -> base
      true -> Map.put(base, "hidden", "")
    end
  end

  @spec title(map()) :: map()
  def title(assigns) do
    Connect.part("dialog", :title, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec description(map()) :: map()
  def description(assigns) do
    Connect.part("dialog", :description, assigns, %{
      "dir" => Map.get(assigns, :dir)
    })
  end

  @spec close_trigger(map()) :: map()
  def close_trigger(assigns) do
    Connect.part("dialog", :close_trigger, assigns, %{
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "aria-label" => Map.get(assigns, :aria_label)
    })
  end
end
