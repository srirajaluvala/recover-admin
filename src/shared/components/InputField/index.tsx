import React from "react";
import { Input as AntdInput, InputProps as InputFieldProps } from "antd";
import { useController } from "react-hook-form";
import Error from "../Error";
import { InputStatus } from "../../../enums/inputStatus.enum";

export interface InputProps extends InputFieldProps {
  name: string;
}

const Input = ({ name, ...rest }: InputProps) => {
  const { field, fieldState } = useController({ name });

  return (
    <div>
      <AntdInput {...field} {...rest} status={fieldState.error ? InputStatus.ERROR : undefined} />
      <Error name={name} />
    </div>
  );
};

export default Input;
