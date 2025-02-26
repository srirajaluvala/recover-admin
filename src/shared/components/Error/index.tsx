import React, { FC } from "react";
import styles from "./error.module.scss";
import { useFormContext } from "react-hook-form";

interface ErrorProps {
  name: string;
}

const Error: FC<ErrorProps> = ({ name }) => {
  const {
    formState: { errors }
  } = useFormContext();

  const message = errors?.[name]?.message as string;

  return (
    message && (
      <div className={styles.input__error}>
        <span>{message}</span>
      </div>
    )
  );
};

export default Error;
