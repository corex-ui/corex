defmodule Corex.Toast.Action do
  @moduledoc false

  @enforce_keys [:label]
  defstruct [:label, :event, :value, :to, :mode, :dismiss, :class]
end
