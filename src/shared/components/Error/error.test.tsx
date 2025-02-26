import React from "react";
import ErrorMessage from ".";
import { renderWithFormProvider } from "../../utils/testUtils";
import { vi } from "vitest";

describe("<Error />", () => {
  const errorMessage = "Email is Invalid";
  const firstName = "firstName";

  const renerError = () => {
    return renderWithFormProvider({
      onSubmit: vi.fn(),
      defaultValues: { firstName },
      errors: { firstName: { type: "manual", message: errorMessage } },
      children: <ErrorMessage name={firstName} />
    });
  };

  it("Should render passed error message", () => {
    const { getByText } = renerError();
    const errMsg = getByText(errorMessage);
    expect(errMsg).toBeVisible();
  });
});
