import React from "react";
import { useController } from "react-hook-form";
import { DatePicker as AntdDatePicker, DatePickerProps as AntdDatePickerBaseProps } from "antd";
import styles from "./datePickerField.module.scss";
import { InputStatus } from "../../../enums/inputStatus.enum";
import Error from "../Error";

export interface DatePickerComponentProps
  extends Omit<AntdDatePickerBaseProps, "value" | "onChange"> {
  name: string;
}

const DatePicker: React.FC<DatePickerComponentProps> = ({
  name,
  format = "YYYY-MM-DD",
  ...props
}) => {
  const { field, fieldState } = useController({
    name
  });

  const { value: fieldValue, ...restField } = field;

  return (
    <>
      <div className={styles.datePickerWrapper}>
        <AntdDatePicker
          className={styles.datePicker}
          format={format}
          status={fieldState?.invalid ? InputStatus.ERROR : undefined}
          {...props}
          {...restField}
        />
      </div>
      <Error name={name} />
    </>
  );
};

export default DatePicker;
