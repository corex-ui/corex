defmodule Corex.CustomMachine do
  @moduledoc """
  Support for components backed by a Corex-owned machine.

  Most components wrap a `@zag-js/*` package. Some do not fit: Editable lost
  its composition in Zag v2, and an application may want a machine that Zag
  does not ship. Those components still need the same three things:

    * a hook name the server can put in `phx-hook`
    * an anatomy the Elixir side can address parts by
    * a place for the client to register the machine

  `use Corex.CustomMachine` declares all three, and `Corex.Spec` still owns the
  attribute contract, so a custom machine gets generated ignore lists and the
  same part attributes as a wrapped one.

  ## Declaring a machine

      defmodule Corex.Editable.Machine do
        use Corex.CustomMachine,
          scope: "editable",
          hook: "Editable",
          parts: [:root, :control, :area, :label, :preview, :input, :edit_trigger]
      end

  The client registers the machine under the same hook name:

      import { defineMachine } from "corex/custom-machine";

      export const Editable = defineMachine({
        hook: "Editable",
        machine: editableMachine,
        connect: editableConnect,
        anatomy: editableAnatomy,
      });

  ## Why a separate module

  `Corex.Spec.Ignore` reads `Corex.Spec.Data`, which is generated from a Zag
  package. A custom machine has no package, so its spec is written by hand in
  the same shape and committed. `node assets/scripts/spec-gen.mjs --check`
  verifies that the generated Zag specs still match the installed packages.
  """

  @doc """
  Declares a Corex-owned machine and the parts it renders.
  """
  defmacro __using__(opts) do
    scope = Keyword.fetch!(opts, :scope)
    hook = Keyword.fetch!(opts, :hook)
    parts = Keyword.fetch!(opts, :parts)

    unless is_binary(scope) and is_binary(hook) do
      raise ArgumentError,
            "Corex.CustomMachine expects string :scope and :hook, got: #{inspect(opts)}"
    end

    unless is_list(parts) and parts != [] do
      raise ArgumentError, "Corex.CustomMachine expects a non-empty :parts list"
    end

    part_atoms = Enum.map(parts, &normalize_part/1)

    quote do
      @doc "The hook name the server puts in `phx-hook`."
      @spec hook_name() :: String.t()
      def hook_name, do: unquote(hook)

      @doc "The spec scope, used for part attributes and ignore lists."
      @spec scope() :: String.t()
      def scope, do: unquote(scope)

      @doc "Every part this machine renders."
      @spec parts() :: [atom()]
      def parts, do: unquote(part_atoms)

      @doc "The `data-{scope}-{part}` attribute for a part."
      @spec part_attr(atom()) :: String.t()
      def part_attr(part) when is_atom(part) do
        part
        |> Atom.to_string()
        |> String.replace("_", "-")
        |> then(&"data-#{unquote(scope)}-#{&1}")
      end

      @doc "Whether the machine declares `part`."
      @spec part?(atom()) :: boolean()
      def part?(part), do: part in unquote(part_atoms)
    end
  end

  defp normalize_part(part) when is_atom(part), do: part

  defp normalize_part(part) do
    raise ArgumentError,
          "Corex.CustomMachine expects atom part names, got: #{inspect(part)}"
  end
end
