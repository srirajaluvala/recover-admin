import React from "react";
import OtpInput, { OtpInputProps } from "react-otp-input";
import { useController } from "react-hook-form";
import Error from "../Error";

interface OTPFieldProps extends Omit<OtpInputProps, "numInputs"> {
  numInputs?: number;
}

interface OTPFieldHookFormProps extends Partial<OTPFieldProps> {
  name: string;
  required?: boolean;
}

const OTPField = ({ name, required, ...props }: OTPFieldHookFormProps) => {
  const {
    field,
    fieldState: { error }
  } = useController({
    name
  });

  const handleChange = (otp: string | number) => field.onChange(otp);

  return (
    <>
      <OtpInput {...field} {...props} onChange={handleChange} value={field.value ?? ""} />
      <Error message={error?.message ?? ""} />
    </>
  );
};

export default OTPField;
