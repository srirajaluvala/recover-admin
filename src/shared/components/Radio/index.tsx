import React from "react";
import { Radio } from "antd";
import { ComponentProps } from "react";
import { useController } from "react-hook-form";
import styles from "./radio.module.scss";
import Error from "../Error";

interface RadioButtonProps {
  label?: string;
  required?: boolean;
}

export type Props = RadioButtonProps &
  ComponentProps<typeof Radio.Group> & {
    name: string;
  };

const RadioButton: React.FC<Props> = ({ name, label, required, ...props }: Props) => {
  const { field, fieldState } = useController({
    name
  });
  return (
    <div className={styles["radio-component"]}>
      {label && <span className={styles["radio-component__label"]}>{label}</span>}
      <Radio.Group
        {...field}
        onChange={(e) => field.onChange(e.target.value)}
        value={field.value}
        {...props}
      />
      {fieldState?.invalid && fieldState?.error?.message && (
        <span className={styles["radio-component__error"]}>{fieldState.error.message}</span>
      )}
      <Error message={fieldState?.error?.message ?? ""} />
    </div>
  );
};

export default RadioButton;
