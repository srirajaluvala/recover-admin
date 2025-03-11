import React from "react";
import { vi } from "vitest";
import Input, { InputProps } from ".";
import * as Yup from "yup";
import { renderWithFormProvider } from "../../utils/testUtils";
import { DOM_ELEMENT_ROLE } from "../../../enums/domElementRole.enum";

const INPUT_TEST_CONSTANTS = {
  errorMsg: "Name is required field",
  placeholder: "placeHolder",
  userInput: "test",
  inputName: "userName"
};

const mockValidationSchema = Yup.object().shape({
  [INPUT_TEST_CONSTANTS.inputName]: Yup.string().required(INPUT_TEST_CONSTANTS.errorMsg)
});

const renderInputField = (props: Partial<InputProps> = {}) => {
  return renderWithFormProvider({
    validationSchema: mockValidationSchema,
    onSubmit: vi.fn(),
    children: <Input {...props} name={INPUT_TEST_CONSTANTS.inputName} />
  });
};

describe("<Input />", () => {
  it("should render placeholder if provided", async () => {
    const inputProps = { placeholder: INPUT_TEST_CONSTANTS.placeholder };

    const { getByPlaceholderText } = renderInputField(inputProps);

    const placeholderText = getByPlaceholderText(INPUT_TEST_CONSTANTS.placeholder);

    expect(placeholderText).toBeVisible();
  });

  it("should be able to type in the input field", async () => {
    const { getByRole, user } = renderInputField();

    const input = getByRole(DOM_ELEMENT_ROLE.TEXT_BOX);

    await user.type(input, INPUT_TEST_CONSTANTS.userInput);

    expect(input).toHaveValue(INPUT_TEST_CONSTANTS.userInput);
  });

  it("should show error if exists", async () => {
    const inputProps = { required: true };

    const { getByRole, user, getByText } = renderInputField(inputProps);

    const input = getByRole(DOM_ELEMENT_ROLE.TEXT_BOX);

    await user.click(input);

    await user.tab();

    const errMsg = getByText(INPUT_TEST_CONSTANTS.errorMsg);

    expect(errMsg).toBeVisible();
  });
});
