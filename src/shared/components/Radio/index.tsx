import { Radio, RadioProps as AntdRadioProps, RadioGroupProps } from "antd";
import React from "react";
import { useController } from "react-hook-form";
import styles from "./radio.module.scss";
import Error from "../Error";

export interface RadioProps extends AntdRadioProps, Pick<RadioGroupProps, "options"> {
  name: string;
}

const RadioGroup: React.FC<RadioProps> = ({ name, options, ...rest }) => {
  const { field } = useController({
    name
  });

  return (
    <div className={styles.radioGroup}>
      <Radio.Group {...field} options={options} name={name} {...rest} />
      <Error name={name} />
    </div>
  );
};

export default RadioGroup;
