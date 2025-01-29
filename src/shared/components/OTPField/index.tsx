import React from "react";
import OtpInput, { OtpInputProps } from "react-otp-input";
import { useController } from "react-hook-form";
import Error from "../Error";

interface OTPFieldProps extends Partial<OtpInputProps> {
  name: string;
  required?: boolean;
}

const OTPField = ({ name, ...props }: OTPFieldProps) => {
  const { field } = useController({
    name
  });

  return (
    <>
      <OtpInput {...field} {...props} />
      <Error name={name} />
    </>
  );
};

export default OTPField;
