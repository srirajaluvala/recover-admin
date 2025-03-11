import React from "react";
import * as Yup from "yup";
import { renderWithFormProvider } from "../../utils/testUtils";
import { vi } from "vitest";
import OTPField from ".";
import { DOM_ELEMENT_ROLE } from "../../../enums/domElementRole.enum";
import Button from "../Button";

const fieldName = "otp";

const mockValidationSchema = Yup.object().shape({
  otp: Yup.string().required("OTP is required")
});

describe("<OTPField />", () => {
  const renderOTPField = () => {
    return renderWithFormProvider({
      validationSchema: mockValidationSchema,
      onSubmit: vi.fn(),
      children: (
        <>
          <OTPField name={fieldName} numInputs={4} />
          <Button htmlType="submit">Submit</Button>
        </>
      )
    });
  };

  it("should render OTP input field", () => {
    const { getAllByRole } = renderOTPField();
    const otpInputs = getAllByRole(DOM_ELEMENT_ROLE.TEXT_BOX);
    expect(otpInputs.length).toBe(4);
  });

  it("should update value when user types", async () => {
    const { user, getAllByRole } = renderOTPField();
    const otpInputs = getAllByRole(DOM_ELEMENT_ROLE.TEXT_BOX);

    await user.type(otpInputs[0], "1");
    await user.type(otpInputs[1], "2");

    expect(otpInputs[0]).toHaveValue("1");
    expect(otpInputs[1]).toHaveValue("2");
  });

  it("should move focus to the next input when typing", async () => {
    const { getAllByRole, user } = renderOTPField();
    const otpInputs = getAllByRole(DOM_ELEMENT_ROLE.TEXT_BOX);

    await user.type(otpInputs[0], "1");
    expect(document.activeElement).toBe(otpInputs[1]);
  });

  it("should move focus to the previous input on backspace", async () => {
    const { getAllByRole, user } = renderOTPField();
    const otpInputs = getAllByRole(DOM_ELEMENT_ROLE.TEXT_BOX);

    await user.type(otpInputs[0], "1");
    await user.type(otpInputs[1], "2");

    await user.click(otpInputs[1]);
    await user.keyboard("{Backspace}");

    expect(otpInputs[1]).toHaveValue("");
    expect(document.activeElement).toBe(otpInputs[0]);
  });
});
