import React from "react";
import { renderWithFormProvider } from "../../utils/testUtils";
import { vi } from "vitest";
import RadioGroup from ".";
import * as Yup from "yup";
import Button from "../Button";
import { DOM_ELEMENT_ROLE } from "../../../enums/domElementRole.enum";

const errorMsg = "Gender is required";
const mockValidationSchema = Yup.object().shape({
  gender: Yup.string().required(errorMsg)
});
const fieldName = "gender";
const options = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" }
];

describe("<RadioGroup />", () => {
  const renderRadioGroup = (errors = {}) => {
    return renderWithFormProvider({
      onSubmit: vi.fn(),
      validationSchema: mockValidationSchema,
      children: (
        <>
          <RadioGroup name={fieldName} options={options} required />
          <Button htmlType="submit">Submit</Button>
        </>
      )
    });
  };

  it("should render the radio group with correct options", () => {
    const { getByLabelText } = renderRadioGroup();

    const maleOption = getByLabelText("Male");
    const feMaleOption = getByLabelText("Female");

    expect(maleOption).toBeVisible();
    expect(feMaleOption).toBeVisible();
  });

  it("should allow the user to select an option", async () => {
    const { user, getByLabelText } = renderRadioGroup();

    const maleOption = getByLabelText("Male");
    const feMaleOption = getByLabelText("Female");

    await user.click(maleOption);
    expect(maleOption).toBeChecked();
    expect(feMaleOption).not.toBeChecked();

    await user.click(feMaleOption);
    expect(maleOption).not.toBeChecked();
    expect(feMaleOption).toBeChecked();
  });

  it("should display an error message when validation fails", async () => {
    const { user, getByRole, getByText } = renderRadioGroup();

    const submitBtn = getByRole(DOM_ELEMENT_ROLE.BUTTON);

    await user.click(submitBtn);

    const errMsg = getByText(errorMsg);

    expect(errMsg).toBeVisible();
  });
});
