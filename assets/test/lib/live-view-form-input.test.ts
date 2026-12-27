import { describe, expect, it, vi } from "vitest";
import { notifyPhoenixFormChange } from "../../lib/form/scalar";

describe("notifyPhoenixFormChange", () => {
  it("syncs value and dispatches input and change", () => {
    const input = document.createElement("input");
    const form = document.createElement("form");
    form.appendChild(input);
    document.body.appendChild(form);

    const inputHandler = vi.fn();
    const changeHandler = vi.fn();
    input.addEventListener("input", inputHandler);
    input.addEventListener("change", changeHandler);

    notifyPhoenixFormChange(input, "eur");

    expect(input.value).toBe("eur");
    expect(
      (input as HTMLInputElement & { phxPrivate?: Record<string, boolean> }).phxPrivate
    ).toBeUndefined();
    expect(inputHandler).toHaveBeenCalledTimes(1);
    expect(changeHandler).toHaveBeenCalledTimes(1);

    form.remove();
  });

  it("does not dispatch when value is unchanged", () => {
    const input = document.createElement("input");
    input.value = "eur";
    const changeHandler = vi.fn();
    input.addEventListener("change", changeHandler);

    notifyPhoenixFormChange(input, "eur");

    expect(changeHandler).not.toHaveBeenCalled();
  });

  it("keeps the value attribute aligned for LiveView ignore_attrs", () => {
    const input = document.createElement("input");
    notifyPhoenixFormChange(input, "1234", { dispatch: false });
    expect(input.getAttribute("value")).toBe("1234");
  });

  it("dispatches when force is true even if the value is unchanged", () => {
    const input = document.createElement("input");
    input.value = "eur";
    const onTouched = vi.fn();
    const inputHandler = vi.fn();
    const changeHandler = vi.fn();
    input.addEventListener("input", inputHandler);
    input.addEventListener("change", changeHandler);

    notifyPhoenixFormChange(input, "eur", { force: true, onTouched });

    expect(input.value).toBe("eur");
    expect(onTouched).toHaveBeenCalledTimes(1);
    expect(inputHandler).toHaveBeenCalledTimes(1);
    expect(changeHandler).toHaveBeenCalledTimes(1);
  });

  it("writes value without dispatching when dispatch is false", () => {
    const input = document.createElement("input");
    const inputHandler = vi.fn();
    const changeHandler = vi.fn();
    input.addEventListener("input", inputHandler);
    input.addEventListener("change", changeHandler);

    notifyPhoenixFormChange(input, "1234", { markUsed: false, dispatch: false });

    expect(input.value).toBe("1234");
    expect(input.getAttribute("value")).toBe("1234");
    expect(inputHandler).not.toHaveBeenCalled();
    expect(changeHandler).not.toHaveBeenCalled();
  });
});
