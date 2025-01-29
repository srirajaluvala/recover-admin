import { Select, SelectProps } from "antd";
import { useController } from "react-hook-form";
import React from "react";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { InputStatus } from "../../../enums/inputStatus.enum";
import Error from "../Error";

export interface DropdownFieldPropsBase extends SelectProps {
  name: string;
  size?: SizeType;
}

const DropdownField = ({ name, options, size, ...props }: DropdownFieldPropsBase) => {
  const { field, fieldState } = useController({
    name
  });

  return (
    <>
      <Select
        {...field}
        status={fieldState?.invalid ? InputStatus.ERROR : undefined}
        options={options}
        size={size}
        {...props}
      />
      <Error name={name} />
    </>
  );
};

export default DropdownField;
