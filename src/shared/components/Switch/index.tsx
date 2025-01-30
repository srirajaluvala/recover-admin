import { Switch as AntdSwitch, SwitchProps as AntdSwichProps } from "antd";
import React from "react";
import { useController } from "react-hook-form";

export interface SwitchComponentProps extends AntdSwichProps {
  name: string;
}

const Switch: React.FC<SwitchComponentProps> = ({ name, ...switchProps }) => {
  const { field } = useController({ name });

  return <AntdSwitch {...field} {...switchProps} />;
};

export default Switch;
