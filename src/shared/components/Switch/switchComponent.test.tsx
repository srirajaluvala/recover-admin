import React from "react";
import { renderWithFormProvider } from "../../utils/testUtils";
import { vi } from "vitest";
import Switch from ".";
import { DOM_ELEMENT_ROLE } from "../../../enums/domElementRole.enum";

const fieldName = "toggle";

describe("<Switch />", () => {
  const renderSwitch = () => {
    return renderWithFormProvider({
      onSubmit: vi.fn(),
      children: <Switch name={fieldName} />
    });
  };

  it("should render the switch component", () => {
    const { getByRole } = renderSwitch();
    const switchComponent = getByRole(DOM_ELEMENT_ROLE.SWITCH);
    expect(switchComponent).toBeVisible();
  });

  it("should toggle the switch when clicked", async () => {
    const { user, getByRole } = renderSwitch();
    const switchInput = getByRole(DOM_ELEMENT_ROLE.SWITCH);

    expect(switchInput).not.toBeChecked();

    await user.click(switchInput);
    expect(switchInput).toBeChecked();

    await user.click(switchInput);
    expect(switchInput).not.toBeChecked();
  });
});
