defmodule Corex.Spec.Dataset do
  @moduledoc false

  alias Corex.Json
  alias Corex.Spec
  alias Corex.Spec.Props

  @form_assigns ~W(value checked)

  @spec write(String.t() | atom(), map() | struct()) :: map()
  def write(scope, %_{} = props), do: write(scope, Spec.Props.to_assigns(props))

  def write(scope, assigns) when is_map(assigns) do
    spec = Spec.fetch!(scope)

    Enum.reduce(spec.props, %{}, fn {_name, prop}, acc ->
      put_prop(acc, prop, assigns)
    end)
  end

  @doc """
  Writes spec props, then merges Corex-only extras.

  Spec-owned `data-*` keys and leftover `data-controlled` flags are dropped
  from `extras` so the generated writer stays the source of truth.
  """
  @spec write_merge(String.t() | atom(), map() | struct(), map()) :: map()
  def write_merge(scope, assigns, extras) when is_map(extras) do
    extras =
      extras
      |> Map.drop(spec_keys(scope))
      |> Map.drop(["data-controlled", "data-controlled-page-size"])
      |> Map.reject(fn {_key, value} -> is_nil(value) end)

    scope
    |> write(assigns)
    |> Map.merge(extras)
  end

  @spec reconcile(String.t() | atom(), map() | struct(), map()) :: map()
  def reconcile(scope, %_{} = props, attrs),
    do: reconcile(scope, Corex.Spec.Props.to_assigns(props), attrs)

  def reconcile(scope, assigns, attrs) when is_map(assigns) and is_map(attrs) do
    spec = Spec.fetch!(scope)

    attrs =
      attrs
      |> Map.delete("data-controlled")
      |> Map.delete("data-controlled-page-size")

    Enum.reduce(spec.props, attrs, fn {_name, prop}, acc ->
      if Map.get(prop, :control) do
        acc
        |> Map.delete(data_attr(prop.attr))
        |> Map.delete(data_attr(prop.default_attr))
        |> Map.merge(control_attrs(prop, assigns))
      else
        acc
      end
    end)
  end

  @spec present?(map(), String.t() | atom()) :: boolean()
  def present?(assigns, assign) when is_map(assigns) do
    key = Props.assign_key(assign)

    cond do
      form_field?(assigns) and Atom.to_string(key) in @form_assigns ->
        true

      is_struct(Map.get(assigns, :present), MapSet) ->
        MapSet.member?(assigns.present, key)

      Map.has_key?(assigns, key) ->
        Map.get(assigns, key) != nil

      true ->
        false
    end
  end

  defp control_attrs(prop, assigns) do
    raw = Map.get(assigns, Props.assign_key(prop.assign))
    value = if is_nil(raw), do: Map.get(prop, :default), else: raw

    cond do
      present?(assigns, prop.assign) ->
        %{data_attr(prop.attr) => encode_control(prop.kind, value)}

      encoded = encode_default(prop.kind, value) ->
        %{data_attr(prop.default_attr) => encoded}

      true ->
        %{}
    end
  end

  defp put_prop(acc, %{control: true} = prop, assigns) do
    value = Map.get(assigns, Props.assign_key(prop.assign), Map.get(prop, :default))

    if present?(assigns, prop.assign) do
      Map.put(acc, data_attr(prop.attr), encode_control(prop.kind, value))
    else
      case encode_default(prop.kind, value) do
        nil -> acc
        encoded -> Map.put(acc, data_attr(prop.default_attr), encoded)
      end
    end
  end

  defp put_prop(acc, prop, assigns) do
    value =
      case Map.get(assigns, Props.assign_key(prop.assign)) do
        nil -> Map.get(prop, :default)
        other -> other
      end

    case encode_layout(prop, value) do
      nil -> acc
      encoded -> Map.put(acc, data_attr(prop.attr), encoded)
    end
  end

  defp encode_control("boolean", value) when value in [true, "true"], do: "true"
  defp encode_control("boolean", _value), do: "false"
  defp encode_control("checked", :indeterminate), do: "indeterminate"
  defp encode_control("checked", value) when value in [true, "true"], do: "true"
  defp encode_control("checked", _value), do: "false"
  defp encode_control(kind, value), do: encode_layout(%{kind: kind}, value) || encode_empty(kind)

  defp encode_default("boolean", value) when value in [true, "true"], do: ""
  defp encode_default("boolean", _value), do: nil
  defp encode_default("checked", :indeterminate), do: "indeterminate"
  defp encode_default("checked", value) when value in [true, "true"], do: "true"
  defp encode_default("checked", _value), do: nil
  defp encode_default(kind, value), do: encode_layout(%{kind: kind}, value)

  defp encode_layout(prop, value) do
    encode_kind(Map.get(prop, :kind), value, prop)
  end

  defp encode_kind("boolean", value, _prop) when value in [true, "true"], do: ""

  defp encode_kind("boolean", value, prop) when value in [false, "false"] do
    if Map.get(prop, :default) == true, do: "false", else: nil
  end

  defp encode_kind("boolean", _value, _prop), do: nil
  defp encode_kind("checked", value, _prop), do: encode_control("checked", value)
  defp encode_kind("number", value, _prop) when is_integer(value), do: Integer.to_string(value)

  defp encode_kind("number", value, _prop) when is_float(value) do
    value |> Float.round(10) |> :erlang.float_to_binary(decimals: 10) |> trim_float()
  end

  defp encode_kind("number", value, _prop) when is_binary(value) and value != "", do: value
  defp encode_kind("number", _value, _prop), do: nil
  defp encode_kind("numberList", value, _prop) when is_list(value), do: Json.encode!(value)
  defp encode_kind("numberList", value, _prop) when is_number(value), do: Json.encode!([value])
  defp encode_kind("numberList", _value, _prop), do: nil
  defp encode_kind("stringList", value, _prop) when is_list(value), do: Json.encode!(value)
  defp encode_kind("stringList", _value, _prop), do: nil
  defp encode_kind("string", value, _prop) when is_binary(value), do: value

  defp encode_kind("string", value, _prop) when is_atom(value) and not is_nil(value),
    do: Atom.to_string(value)

  defp encode_kind("string", value, _prop) when is_number(value), do: to_string(value)
  defp encode_kind(_kind, _value, _prop), do: nil

  defp encode_empty("numberList"), do: "[]"
  defp encode_empty("stringList"), do: "[]"
  defp encode_empty("number"), do: "0"
  defp encode_empty(_kind), do: ""

  defp spec_keys(scope) do
    spec = Spec.fetch!(scope)

    Enum.flat_map(spec.props, fn {_name, prop} ->
      keys = [data_attr(prop.attr)]

      case Map.get(prop, :default_attr) do
        attr when is_binary(attr) -> [data_attr(attr) | keys]
        _ -> keys
      end
    end)
  end

  defp data_attr(attr) when is_binary(attr) do
    dashed =
      attr
      |> String.replace(~r/([a-z0-9])([A-Z])/, "\\1-\\2")
      |> String.downcase()

    "data-" <> dashed
  end

  defp form_field?(assigns), do: Map.get(assigns, :form_field) not in [nil, false]

  defp trim_float(bin) do
    bin
    |> String.replace(~r/(\.\d*?)0+$/, "\\1")
    |> String.replace(~r/\.$/, "")
  end
end
