import React from "react";
import * as Yup from "yup";
import Dropdown, { DropdownFieldPropsBase } from ".";
import { waitFor } from "@testing-library/react";
import { Button } from "antd";
import { DOM_ELEMENT_ROLE } from "../../../enums/domElementRole.enum";
import { vi } from "vitest";
import { renderWithFormProvider } from "../../utils/testUtils";

const DropdownFieldConstant = {
  requiredMessage: "Country is required",
  defaultOption: "CN",
  name: "country",
  Submit: "Submit"
};

const validationSchema = Yup.object().shape({
  country: Yup.string().required(DropdownFieldConstant.requiredMessage)
});

export const dropdownOptions = [
  { label: "Chennai", value: "CN" },
  { label: "Banglore", value: "BNG" },
  { label: "Mumbai", value: "MB" }
];

describe("<Dropdown />", () => {
  const renderDropdownField = (props?: Partial<DropdownFieldPropsBase>) => {
    return renderWithFormProvider({
      validationSchema,
      onSubmit: vi.fn(),
      children: (
        <>
          <Dropdown name={DropdownFieldConstant.name} options={dropdownOptions} {...props} />
          <Button htmlType="submit">{DropdownFieldConstant.Submit}</Button>
        </>
      )
    });
  };

  it("should render all dropdown options", async () => {
    const { user, getByRole, getByTitle } = renderDropdownField();
    const selectElement = getByRole(DOM_ELEMENT_ROLE.COMBOBOX);

    await user.click(selectElement);

    const option1 = getByTitle(dropdownOptions[0].label);
    const option2 = getByTitle(dropdownOptions[1].label);

    await waitFor(() => {
      expect(option1).toBeVisible();
      expect(option2).toBeVisible();
    });
  });

  it("should show validation error when no selection is made", async () => {
    const { user, getByText, getByRole } = renderDropdownField();

    const submitBtn = getByRole(DOM_ELEMENT_ROLE.BUTTON);
    await user.click(submitBtn);

    await waitFor(() => {
      expect(getByText(DropdownFieldConstant.requiredMessage)).toBeVisible();
    });
  });

  it("should clear validation error when a value is selected", async () => {
    const { user, getByText, getByRole, queryByText } = renderDropdownField();

    const submitBtn = getByRole(DOM_ELEMENT_ROLE.BUTTON);
    await user.click(submitBtn);

    const errMSg = getByText(DropdownFieldConstant.requiredMessage);

    expect(errMSg).toBeVisible();

    const selectElement = getByRole(DOM_ELEMENT_ROLE.COMBOBOX);
    await user.click(selectElement);

    const option1 = getByText(dropdownOptions[0].label);
    await user.click(option1);

    const errorMsg = queryByText(DropdownFieldConstant.requiredMessage);
    expect(errorMsg).toBeNull;
  });

  it("should not open dropdown when disabled", async () => {
    const { user, getByRole, queryByTitle } = renderDropdownField({ disabled: true });

    const selectElement = getByRole(DOM_ELEMENT_ROLE.COMBOBOX);
    await user.click(selectElement);

    const option1 = queryByTitle(dropdownOptions[0].label);

    expect(option1).not.toBeInTheDocument();
  });

  it("should call onChange when value is selected", async () => {
    const mockOnChange = vi.fn();
    const { user, getByRole, getByTitle } = renderDropdownField({ onChange: mockOnChange });

    const selectElement = getByRole(DOM_ELEMENT_ROLE.COMBOBOX);
    await user.click(selectElement);

    const option1 = getByTitle(dropdownOptions[0].label);
    await user.click(option1);

    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledWith("CN", {
        label: "Chennai",
        value: "CN"
      });
    });
  });
});
