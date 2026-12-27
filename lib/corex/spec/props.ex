defmodule Corex.Spec.Props do
  @moduledoc false

  alias Corex.Spec
  alias Corex.Spec.Dataset

  @spec from_assigns(String.t() | atom(), map()) :: struct()
  def from_assigns(scope, assigns) when is_map(assigns) do
    spec = Spec.fetch!(scope)
    module = module_for(scope)

    present =
      spec.props
      |> Enum.filter(fn {_name, prop} ->
        Map.get(prop, :control) && Dataset.present?(assigns, prop.assign)
      end)
      |> Enum.map(fn {_name, prop} -> assign_key(prop.assign) end)
      |> MapSet.new()

    values =
      spec.props
      |> Enum.map(fn {_name, prop} ->
        key = assign_key(prop.assign)
        {key, Map.get(assigns, key)}
      end)
      |> Enum.reject(fn {_key, value} -> is_nil(value) end)

    struct(module, [{:id, Map.get(assigns, :id)}, {:present, present} | values])
  end

  @spec to_assigns(struct()) :: map()
  def to_assigns(%{__struct__: _} = props) do
    props
    |> Map.from_struct()
    |> Map.put(:present, Map.get(props, :present, MapSet.new()))
  end

  @spec module_for(String.t() | atom()) :: module()
  def module_for(scope) do
    name =
      scope
      |> to_string()
      |> String.split("-")
      |> Enum.map_join(&Macro.camelize/1)

    Module.safe_concat([Corex, name, Props])
  end

  @spec assign_key(String.t() | atom()) :: atom()
  def assign_key(assign) when is_atom(assign), do: assign

  def assign_key(assign) when is_binary(assign) do
    case Map.fetch(assign_atoms(), assign) do
      {:ok, atom} ->
        atom

      :error ->
        raise ArgumentError, "unknown spec assign #{inspect(assign)}"
    end
  end

  defp assign_atoms do
    case :persistent_term.get({__MODULE__, :assign_atoms}, nil) do
      nil ->
        atoms = build_assign_atoms()
        :persistent_term.put({__MODULE__, :assign_atoms}, atoms)
        atoms

      atoms ->
        atoms
    end
  end

  defp build_assign_atoms do
    Spec.scopes()
    |> Enum.flat_map(fn scope ->
      scope
      |> module_for()
      |> then(& &1.__struct__())
      |> Map.from_struct()
      |> Map.keys()
    end)
    |> Enum.uniq()
    |> Map.new(&{Atom.to_string(&1), &1})
  end
end
