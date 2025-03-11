import React from "react";
import InputField from "../../shared/components/InputField";
import { Button } from "antd";
import loginValidation from "./loginForm.validation";
import useRedirect from "../../shared/hooks/useRedirect";

import styles from "./loginForm.module.scss";
import { AuthConstants } from "../../constants/auth";
import Form from "../../shared/components/Form";
import { HtmlButtonType } from "../../enums/buttonType";

const LoginForm = () => {
  const { navigateToHome } = useRedirect();

  const { title, fields, submitButton } = AuthConstants.LoginForm;

  const handleSubmit = () => navigateToHome();

  return (
    <div className={styles.loginForm}>
      <h1>{title}</h1>
      <div>
        <Form onSubmit={handleSubmit} validationSchema={loginValidation}>
          {fields.map(({ type, name, placeholder }) => (
            <InputField key={name} type={type} name={name} placeholder={placeholder} />
          ))}

          <Button htmlType={HtmlButtonType.SUBMIT}>{submitButton.Text}</Button>
        </Form>
      </div>
    </div>
  );
};

export default LoginForm;
