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
  """
  @spec assert_matches!(String.t(), String.t()) :: :ok
  def assert_matches!(name, html) when is_binary(name) and is_binary(html) do
    path = Path.join(@snapshot_dir, name <> ".html")
    normalized = normalize(html)

    cond do
      update?() ->
        File.mkdir_p!(@snapshot_dir)
        File.write!(path, normalized)
        :ok

      File.exists?(path) ->
        compare!(path, File.read!(path), normalized)

      true ->
        File.mkdir_p!(@snapshot_dir)
        File.write!(path, normalized)

        raise ExUnit.AssertionError,
          message: """
          No snapshot existed for #{name}; it has been written to:

              #{path}

          Review it, then re-run. Snapshots are created on first run so a new
          component never blocks the suite.
          """
    end
  end

  defp compare!(path, expected, actual) do
    if expected == actual do
      :ok
    else
      raise ExUnit.AssertionError,
        message: """
        Snapshot mismatch for #{path}

        #{diff(expected, actual)}

        If the change is intended, regenerate with:

            UPDATE_GOLDEN=1 mix test test/golden
        """
    end
  end

  @doc """
  Normalizes markup so a snapshot only captures what the component owns.

  Strips generated ids, float noise in styles, and inter-tag whitespace.
  """
  @spec normalize(String.t()) :: String.t()
  def normalize(html) when is_binary(html) do
    html
    |> normalize_generated_ids()
    |> normalize_style_numbers()
    |> normalize_whitespace()
    |> String.trim()
    |> Kernel.<>("\n")
  end

  # `System.unique_integer([:positive])` shows up in fallback ids and field
  # names such as `toggle-42` or `cb-4870`. Collapse the counter so those stay
  # comparable across runs.
  defp normalize_generated_ids(html) do
    Regex.replace(~r/\b(id|name|for|htmlFor|aria-labelledby|aria-describedby)="([^"]*?)-(\d{1,10})"/,
                  html,
                  ~S(\1="\2-N"))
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
