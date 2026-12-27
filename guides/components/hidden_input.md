# Hidden Input

Hidden input component based on [Phoenix Core Components](https://hexdocs.pm/phoenix/components.html#corecomponents).

## Anatomy

### Basic

```heex
<.hidden_input id="hidden-input" name="user[id]" value={@user.id} />
```

### With form field

```heex
<.hidden_input field={@form[:id]} />
```
