defmodule Corex.Clipboard.Connect do
  @moduledoc false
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

  alias Corex.Clipboard.Props
  alias Corex.Spec.Connect
  @spec props(map() | Props.t()) :: map()
  alias Corex.Spec
  def props(%Props{} = props), do: props(Spec.Props.to_assigns(props))

  def props(assigns) when is_map(assigns) do
    Spec.Dataset.write_merge("clipboard", assigns, props_raw(assigns))
  end

  defp props_raw(assigns) do
    %{
      "data-default-value" => Map.get(assigns, :value) || "",
      "data-timeout" =>
        if(Map.get(assigns, :timeout),
          do: Integer.to_string(Map.get(assigns, :timeout)),
          else: nil
        ),
      "data-dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "data-on-copy" => Map.get(assigns, :on_copy),
      "data-on-copy-client" => Map.get(assigns, :on_copy_client),
      "data-trigger-aria-label" => Map.get(assigns, :trigger_aria_label),
      "data-input-aria-label" => Map.get(assigns, :input_aria_label)
    }
  end

  @spec root(map()) :: map()
  def root(assigns) do
    Connect.part("clipboard", :root, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec label(map()) :: map()
  def label(assigns) do
    Connect.part("clipboard", :label, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec control(map()) :: map()
  def control(assigns) do
    Connect.part("clipboard", :control, assigns, %{
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec input(map()) :: map()
  def input(assigns) do
    Connect.part("clipboard", :input, assigns, %{
      "type" => "text",
      "readonly" => "",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "value" => Map.get(assigns, :value) || ""
    })
  end

  @spec trigger(map()) :: map()
  def trigger(assigns) do
    Connect.part("clipboard", :trigger, assigns, %{
      "type" => "button",
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal")
    })
  end

  @spec copy_part(map()) :: map()
  def copy_part(assigns) do
    Connect.part("clipboard", :copy_part, assigns, %{
      "data-clipboard-copy" => Map.get(assigns, :id),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "#{Map.get(assigns, :id)}:copy"
    })
  end

  @spec copied_part(map()) :: map()
  def copied_part(assigns) do
    Connect.part("clipboard", :copied_part, assigns, %{
      "data-clipboard-copied" => Map.get(assigns, :id),
      "dir" => Map.get(assigns, :dir),
      "data-orientation" => Map.get(assigns, :orientation, "horizontal"),
      "id" => "#{Map.get(assigns, :id)}:copied"
    })
  end
end
