import React from "react";
import * as Yup from "yup";
import DatePicker, { DatePickerComponentProps } from ".";
import { Button } from "antd";
import dayjs from "dayjs";
import { DOM_ELEMENT_ROLE } from "../../../enums/domElementRole.enum";
import { SharedComponentsConstants } from "../../../constants/sharedComponents";
import { vi } from "vitest";
import { renderWithFormProvider } from "../../utils/testUtils";
import { DateFormats } from "../../../enums/dateFormats.enum";

export const DatePickerFieldConstant = {
  startDate: "startDate",
  add: "Add",
  selectedDate: "2023-02-02",
  startDateRequired: "Start Date is a required Field",
  Submit: "Submit"
};

const validationSchema = Yup.object().shape({
  startDate: Yup.date().required(DatePickerFieldConstant.startDateRequired)
});

describe("<DatePicker />", () => {
  const renderDatePickerField = (props?: Partial<DatePickerComponentProps>) => {
    return renderWithFormProvider({
      validationSchema: validationSchema,
      onSubmit: vi.fn(),
      children: (
        <>
          <DatePicker name={DatePickerFieldConstant.startDate} {...props} />
          <Button htmlType={"submit"}>{DatePickerFieldConstant.Submit}</Button>
        </>
      )
    });
  };

  it("Should render selected date", async () => {
    const { user, getByRole } = renderDatePickerField();

    const dateField = getByRole(DOM_ELEMENT_ROLE.TEXT_BOX);

    const selectedDate = DatePickerFieldConstant.selectedDate;

    await user.type(dateField, selectedDate);

    expect(dateField).toHaveValue(selectedDate);
  });

  it("Should not show any errors initially", () => {
    const { queryByText } = renderDatePickerField();
    const errMsg = queryByText(DatePickerFieldConstant.startDateRequired);
    expect(errMsg).toBeNull();
  });

  it("Should show error when validation fails", async () => {
    const { user, getByText, getByRole } = renderDatePickerField();

    const submitButton = getByRole(DOM_ELEMENT_ROLE.BUTTON, {
      name: DatePickerFieldConstant.add
    });

    await user.click(submitButton);

    const errorMessage = getByText(DatePickerFieldConstant.startDateRequired);

    expect(errorMessage).toBeVisible();
  });

  it("Should render today when today Button is clicked", async () => {
    const { user, getByRole, getByText } = renderDatePickerField();

    const dateField = getByRole(DOM_ELEMENT_ROLE.TEXT_BOX);

    const selectedDate = dayjs().format(SharedComponentsConstants.DATE_FORMAT);

    await user.click(dateField);

    const today = getByText(/today/i);

    await user.click(today);

    expect(dateField).toHaveValue(selectedDate);
  });

  it("Should format the selected date correctly", async () => {
    const { user, getByRole } = renderDatePickerField();

    const dateField = getByRole(DOM_ELEMENT_ROLE.TEXT_BOX);

    const selectedDate = dayjs().format(DateFormats.YYYYMMDD);

    await user.type(dateField, selectedDate);

    expect(dateField).toHaveValue(selectedDate);
  });

  it("Should format the date accorting to format prop", async () => {
    const { user, getByRole } = renderDatePickerField({ format: DateFormats.YYYYMMDD });

    const dateField = getByRole(DOM_ELEMENT_ROLE.TEXT_BOX);

    const selectedDate = dayjs().format(DateFormats.YYYYMMDD);

    await user.type(dateField, selectedDate);

    expect(dateField).toHaveValue(selectedDate);
  });
});
