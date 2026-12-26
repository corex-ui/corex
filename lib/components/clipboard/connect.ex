defmodule Corex.Clipboard.Connect do
  @moduledoc false
  use Corex.Connect.Mounted

  use Corex.Spec.Ignore,
    scope: "clipboard",
    parts: [
      :root,
      :label,
      :control,
      :input,
      :trigger,
      copy_part:
        {"clipboard:{{id}}:copy",
         [
           "data-orientation",
           "dir",
           "id",
           "data-active",
           "data-focus",
           "data-focus-visible",
           "data-hover",
           "data-disabled"
         ]},
      copied_part:
        {"clipboard:{{id}}:copied",
         [
           "data-orientation",
           "dir",
           "id",
           "data-active",
           "data-focus",
           "data-focus-visible",
           "data-hover",
           "data-disabled"
         ]}
    ]

  alias Corex.Spec.Connect

  alias Corex.Clipboard.Anatomy.{Control, Copied, Copy, Input, Label, Props, Root, Trigger}
  @spec props(Props.t()) :: map()
  def props(assigns) do
    %{
      "id" => assigns.id,
      "data-default-value" => assigns.value || "",
      "data-timeout" => if(assigns.timeout, do: Integer.to_string(assigns.timeout), else: nil),
      "data-dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "data-on-copy" => assigns.on_copy,
      "data-on-copy-client" => assigns.on_copy_client,
      "data-trigger-aria-label" => assigns.trigger_aria_label,
      "data-input-aria-label" => assigns.input_aria_label
    }
  end

  @spec root(Root.t()) :: map()
  def root(assigns) do
    Connect.part("clipboard", :root, assigns, %{
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec label(Label.t()) :: map()
  def label(assigns) do
    Connect.part("clipboard", :label, assigns, %{
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec control(Control.t()) :: map()
  def control(assigns) do
    Connect.part("clipboard", :control, assigns, %{
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec input(Input.t()) :: map()
  def input(assigns) do
    Connect.part("clipboard", :input, assigns, %{
      "type" => "text",
      "readonly" => "",
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "value" => assigns.value || ""
    })
  end

  @spec trigger(Trigger.t()) :: map()
  def trigger(assigns) do
    Connect.part("clipboard", :trigger, assigns, %{
      "type" => "button",
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec copy_part(Copy.t()) :: map()
  def copy_part(assigns) do
    %{
      "data-clipboard-copy" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "#{assigns.id}:copy"
    }
  end

  @spec copied_part(Copied.t()) :: map()
  def copied_part(assigns) do
    %{
      "data-clipboard-copied" => assigns.id,
      "dir" => assigns.dir,
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "#{assigns.id}:copied"
    }
  end
end
