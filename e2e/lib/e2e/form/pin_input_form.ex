defmodule E2e.Form.PinInputForm do
  use Ecto.Schema
  import Ecto.Changeset

  embedded_schema do
    field :pin, :string
  end

  def changeset(form, attrs \\ %{}) do
    form
    |> cast(attrs, [:pin])
  end

  def changeset_validate(form, attrs \\ %{}) do
    form
    |> cast(attrs, [:pin])
    |> validate_required([:pin], message: "can't be blank")
    |> validate_complete_pin()
  end

  defp validate_complete_pin(changeset) do
    case get_field(changeset, :pin) do
      pin when is_binary(pin) ->
        trimmed = String.trim(pin)

        cond do
          trimmed == "" ->
            changeset

          String.length(trimmed) < 4 and changeset.action == :validate ->
            changeset

          true ->
            changeset
            |> validate_length(:pin, is: 4, message: "must be 4 digits")
            |> validate_format(:pin, ~r/^\d+$/, message: "must be digits")
        end

      _ ->
        changeset
    end
  end
end
