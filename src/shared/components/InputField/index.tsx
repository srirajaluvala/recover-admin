import React, { ReactNode } from "react";
import { Input as AntdInput } from "antd";
import { useController } from "react-hook-form";
import { InputProps } from "antd/lib";
import dayjs from "dayjs";
import { INPUT_TYPE } from "../../../enums/inputType";
import Error from "../Error";

export interface CustomInputProps {
  label?: string;
  name: string;
  placeholder?: string;
  prefix?: ReactNode;
  textLabel?: string;
  required?: boolean;
  customOnChange?: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | dayjs.Dayjs | null,
    field: ReturnType<typeof useController>["field"]
  ) => void;
}

const Input = ({
  label,
  type = INPUT_TYPE.TEXT,
  placeholder,
  prefix,
  required,
  textLabel,
  className,
  name,
  customOnChange,
  ...rest
}: CustomInputProps & InputProps) => {
  const { field, fieldState } = useController({
    name
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | dayjs.Dayjs
  ) => {
    if (!customOnChange) {
      return field.onChange(event);
    }
    customOnChange(event, field);
  };

  return (
    <div className={className}>
      <AntdInput
        {...field}
        status={fieldState.error ? "error" : ""}
        type={type}
        placeholder={placeholder}
        prefix={prefix}
        onChange={handleChange}
        name={name}
        {...rest}
      />
      <Error message={fieldState?.error?.message ?? ""} />
    </div>
  );
};

export default Input;
