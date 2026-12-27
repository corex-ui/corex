defmodule CorexTest.Golden do
  @moduledoc """
  Golden DOM snapshots for the component render layer.

  Every later phase of the 0.3.0 refactor diffs against these files. A snapshot
  records the markup a component renders from the server: part attributes,
  state attributes, ids, roles, and inline styles. Client-side behavior is not
  captured here; that belongs to Vitest and Wallaby.

  Volatile values are normalized before comparison:

    * `id` values that come from `System.unique_integer/1`
    * numeric float noise inside `style` declarations
    * JSON object key order inside HTML attributes (`phx-mounted`, `data-items`)
    * HTML attribute order on each opening tag
    * whitespace between tags

  Regenerate with `UPDATE_GOLDEN=1 mix test test/golden`.
  """

  @snapshot_dir Path.expand("../golden/snapshots", __DIR__)

  @doc "Directory holding the committed snapshots."
  @spec snapshot_dir() :: String.t()
  def snapshot_dir, do: @snapshot_dir

  @doc """
  Compares `html` against the committed snapshot for `name`, writing the
  snapshot when `UPDATE_GOLDEN` is set.

  `name` is a bare token such as `"toggle"`; the `.html` suffix and the
  directory are added here.
  """
  @spec assert_matches!(String.t(), String.t()) :: :ok
  def assert_matches!(name, html) when is_binary(name) and is_binary(html) do
    # `Path.basename/1` drops any directory component, so the file can only
    # ever land inside the snapshot directory.
    token = Path.basename(validated_token!(name))
    normalized = normalize(html)
    path = snapshot_file(token)

    cond do
      update?() ->
        write!(token, normalized)

      File.exists?(path) ->
        compare!(token, read_snapshot(token), normalized)

      true ->
        write!(token, normalized)

        raise ExUnit.AssertionError,
          message: """
          No snapshot existed for #{token}; it has been written to:

              #{path}

          Review it, then re-run. Snapshots are created on first run so a new
          component never blocks the suite.
          """
    end
  end

  defp validated_token!(name) do
    if Regex.match?(~r/\A[a-z0-9_]+\z/, name) do
      name
    else
      raise ArgumentError, "invalid snapshot name: #{inspect(name)}"
    end
  end

  defp snapshot_file(token), do: Path.join(@snapshot_dir, token <> ".html")

  # credo:disable-for-next-line Credo.Check.Warning.UnsafeToAtom
  defp read_snapshot(token), do: File.read!(snapshot_file(token))

  defp write!(token, contents) do
    File.mkdir_p!(@snapshot_dir)
    File.write!(snapshot_file(token), contents)
    :ok
  end

  defp compare!(token, expected, actual) do
    # Snapshots on disk were written before JSON key and HTML attribute order
    # were canonical. Re-normalize the committed file so OTP 25 and OTP 28
    # compare equal.
    expected = normalize(expected)

    if expected == actual do
      :ok
    else
      raise ExUnit.AssertionError,
        message: """
        Snapshot mismatch for #{token}

        #{diff(expected, actual)}

        If the change is intended, regenerate with:

            UPDATE_GOLDEN=1 mix test test/golden
        """
    end
  end

  @doc """
  Normalizes markup so a snapshot only captures what the component owns.

  Strips generated ids, float noise in styles, JSON key-order drift, HTML
  attribute-order drift, and inter-tag whitespace.
  """
  @spec normalize(String.t()) :: String.t()
  def normalize(html) when is_binary(html) do
    html
    |> normalize_generated_ids()
    |> normalize_style_numbers()
    |> normalize_json_attrs()
    |> normalize_attr_order()
    |> normalize_whitespace()
    |> String.trim()
    |> Kernel.<>("\n")
  end

  # `System.unique_integer([:positive])` shows up in fallback ids and field
  # names such as `toggle-42` or `cb-4870`. Collapse the counter so those stay
  # comparable across runs.
  defp normalize_generated_ids(html) do
    Regex.replace(
      ~r/\b(id|name|for|htmlFor|aria-labelledby|aria-describedby)="([^"]*?)-(\d{1,10})"/,
      html,
      ~S(\1="\2-N")
    )
  end

  # Floats such as `12.340000000000002%` and `0.30000000000000004` come from
  # percentage math; they are not part of the component contract.
  defp normalize_style_numbers(html) do
    Regex.replace(~r/(-?\d+\.\d{3,})/, html, fn _full, number ->
      number
      |> String.to_float()
      |> Float.round(3)
      |> format_number()
    end)
  end

  defp format_number(value) do
    if value == Float.round(value, 0) do
      Integer.to_string(trunc(value))
    else
      Float.to_string(value)
    end
  end

  # `:json.encode/1` and LiveView's JS encoder walk maps in OTP-dependent
  # order. Canonicalize object keys so the same markup snapshots on every
  # supported toolchain.
  defp normalize_json_attrs(html) do
    Regex.replace(~r/="([^"]*)"/, html, fn full, value ->
      case canonical_json_attr(value) do
        {:ok, canonical} -> ~s(="#{canonical}")
        :error -> full
      end
    end)
  end

  defp canonical_json_attr(value) do
    unescaped = html_unescape_attr(value)

    if json_container?(unescaped) do
      case Corex.Json.decode(unescaped) do
        {:ok, decoded} -> {:ok, decoded |> encode_canonical() |> html_escape_attr()}
        {:error, _} -> :error
      end
    else
      :error
    end
  end

  defp json_container?(value) do
    String.starts_with?(value, "{") or String.starts_with?(value, "[")
  end

  defp html_unescape_attr(value) do
    value
    |> String.replace("&quot;", "\"")
    |> String.replace("&lt;", "<")
    |> String.replace("&gt;", ">")
    |> String.replace("&#39;", "'")
    |> String.replace("&amp;", "&")
  end

  defp html_escape_attr(value) do
    value
    |> String.replace("&", "&amp;")
    |> String.replace("\"", "&quot;")
    |> String.replace("<", "&lt;")
    |> String.replace(">", "&gt;")
  end

  defp encode_canonical(nil), do: "null"
  defp encode_canonical(true), do: "true"
  defp encode_canonical(false), do: "false"
  defp encode_canonical(value) when is_integer(value), do: Integer.to_string(value)
  defp encode_canonical(value) when is_float(value), do: Corex.Json.encode!(value)
  defp encode_canonical(value) when is_binary(value), do: Corex.Json.encode!(value)

  defp encode_canonical(list) when is_list(list) do
    "[" <> Enum.map_join(list, ",", &encode_canonical/1) <> "]"
  end

  defp encode_canonical(map) when is_map(map) do
    entries =
      map
      |> Enum.map(fn {key, value} -> {canonical_key(key), value} end)
      |> Enum.sort_by(&elem(&1, 0))
      |> Enum.map_join(",", fn {key, value} ->
        encode_canonical(key) <> ":" <> encode_canonical(value)
      end)

    "{" <> entries <> "}"
  end

  defp canonical_key(key) when is_binary(key), do: key
  defp canonical_key(key) when is_atom(key), do: Atom.to_string(key)

  # Connect prop maps spread onto host nodes in OTP-dependent order. Attribute
  # order is not part of the DOM contract, so snapshots sort by name.
  defp normalize_attr_order(html) do
    Regex.replace(~r/<([A-Za-z][\w:.-]*)([^>]*)>/, html, &rewrite_open_tag/3)
  end

  defp rewrite_open_tag(full, tag, rest) do
    case split_attrs(rest) do
      {:ok, attrs, slash?} -> render_open_tag(tag, attrs, slash?)
      :error -> full
    end
  end

  defp render_open_tag(tag, attrs, slash?) do
    rendered = attrs |> Enum.sort_by(&elem(&1, 0)) |> Enum.map_join("", &render_attr/1)
    close = if slash?, do: " /", else: ""
    "<#{tag}#{rendered}#{close}>"
  end

  defp split_attrs(rest) do
    trimmed = String.trim(rest)

    {slash?, body} =
      if String.ends_with?(trimmed, "/") do
        {true, trimmed |> String.trim_trailing("/") |> String.trim()}
      else
        {false, trimmed}
      end

    parse_attr_list(body, [])
    |> case do
      {:ok, attrs} -> {:ok, attrs, slash?}
      :error -> :error
    end
  end

  defp parse_attr_list(rest, acc) do
    case String.trim_leading(rest) do
      "" ->
        {:ok, Enum.reverse(acc)}

      rest ->
        case Regex.run(~r/\A([^\s=]+)(?:="([^"]*)")?(?:\s+|\z)/, rest) do
          [match, name] ->
            parse_attr_list(String.replace_prefix(rest, match, ""), [{name, :boolean} | acc])

          [match, name, value] ->
            parse_attr_list(String.replace_prefix(rest, match, ""), [{name, value} | acc])

          _ ->
            :error
        end
    end
  end

  defp render_attr({name, :boolean}), do: " #{name}"
  defp render_attr({name, value}), do: ~s( #{name}="#{value}")

  defp normalize_whitespace(html) do
    html
    |> String.replace(~r/>\s+</, "><")
    |> String.replace(~r/[ \t]+/, " ")
  end

  defp diff(expected, actual) do
    expected_lines = String.split(expected, "\n")
    actual_lines = String.split(actual, "\n")

    expected_lines
    |> Enum.zip(actual_lines)
    |> Enum.with_index(1)
    |> Enum.reject(fn {{e, a}, _i} -> e == a end)
    |> Enum.take(6)
    |> case do
      [] ->
        "Line counts differ: expected #{length(expected_lines)}, got #{length(actual_lines)}."

      rows ->
        rows
        |> Enum.map_join("\n", fn {{e, a}, i} ->
          "  line #{i}\n    expected: #{inspect(e)}\n    actual:   #{inspect(a)}"
        end)
    end
  end

  defp update? do
    System.get_env("UPDATE_GOLDEN") in ["1", "true"]
  end
end
