import React, { FC } from "react";
import styles from "./error.module.scss";
import { useFormContext } from "react-hook-form";
import ConditionalRender from "../ConditionalRender";

interface ErrorProps {
  name: string;
}

const Error: FC<ErrorProps> = ({ name }) => {
  const {
    formState: { errors }
  } = useFormContext();

  const message = errors?.[name]?.message as string;

  return (
    <ConditionalRender visible={message}>
      <div className={styles.inputError}>
        <span>{message}</span>
      </div>
    </ConditionalRender>
  );
};

export default Error;
