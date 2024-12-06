import { Select, SelectProps } from "antd";
import { useController, FieldValues, ControllerRenderProps } from "react-hook-form";
import React from "react";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { InputStatus } from "../../../enums/inputStatus.enum";

export interface DropdownFieldPropsBase extends SelectProps {
  name: string;
  label: string;
  required?: boolean;
  size?: SizeType;
  customOnChange?: (
    event: React.ChangeEvent<HTMLInputElement> | string | number,
    field: ControllerRenderProps<FieldValues, string>
  ) => void;
}

const DropdownField = ({
  name,
  label,
  required,
  customOnChange,
  options,
  size,
  className,
  ...props
}: DropdownFieldPropsBase) => {
  const { field, fieldState } = useController({
    name,
    rules: { required: required ? `${label} is required` : undefined }
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement> | string | number) => {
    if (!customOnChange) {
      return field.onChange(event);
    }
    customOnChange(event, field);
  };

  return (
    <div className={className}>
      <Select
        {...field}
        value={field.value}
        onChange={(event) => handleChange(event)}
        status={fieldState?.invalid ? InputStatus.ERROR : undefined}
        options={options}
        size={size}
        {...props}
      />
    </div>
  );
};

export default DropdownField;
