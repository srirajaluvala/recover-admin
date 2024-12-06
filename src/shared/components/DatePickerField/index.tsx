import React from "react";
import { ControllerRenderProps, FieldValues, useController } from "react-hook-form";
import { DatePicker as AntdDatePicker, DatePickerProps as AntdDatePickerBaseProps } from "antd";
import styles from "./datePickerField.module.scss";
import dayjs from "dayjs";
import { InputStatus } from "../../../enums/inputStatus.enum";
import Error from "../Error";

type AntdDatePickerProps = Omit<AntdDatePickerBaseProps, "value" | "onChange"> & {
  value?: dayjs.Dayjs | null;
  onChange?: (date: dayjs.Dayjs | null, dateString: string) => void;
};

export interface DatePickerComponentProps extends AntdDatePickerProps {
  label?: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  customOnChange?: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | dayjs.Dayjs | null,
    field: ControllerRenderProps<FieldValues, string>
  ) => void;
  format?: string;
}

const DatePicker: React.FC<DatePickerComponentProps> = ({
  name,
  label,
  required,
  customOnChange,
  value: propValue,
  format = "YYYY-MM-DD",
  ...props
}) => {
  const { field, fieldState } = useController({
    name
  });

  const dateValue = propValue !== undefined ? propValue : field.value;

  const value = dateValue ? dayjs(dateValue, format, true) : null;

  const { onChange, value: fieldValue, ...restField } = field;

  const handleOnChange = (date: dayjs.Dayjs | null, dateString: string) => {
    field.onChange(dateString);
    if (customOnChange) {
      customOnChange(date, field);
    }
  };

  return (
    <>
      <div className={styles.datePickerWrapper}>
        <AntdDatePicker
          className={styles.datePicker}
          value={value}
          onChange={handleOnChange}
          format={format}
          status={fieldState?.invalid ? InputStatus.ERROR : undefined}
          {...props}
          {...restField}
        />
      </div>
      <Error message={fieldState?.error?.message ?? ""} />
    </>
  );
};

export default DatePicker;
``;
