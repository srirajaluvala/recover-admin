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

  const { TITLE, INPUT_FIELDS, BUTTON } = AuthConstants.LOGIN_FORM;

  const handleSubmit = () => navigateToHome();
  return (
    <div className={styles.loginForm}>
      <h1>{TITLE}</h1>
      <div>
        <Form onSubmit={handleSubmit} validationSchema={loginValidation}>
          {INPUT_FIELDS.map(({ TYPE, NAME, PLACEHOLDER }) => (
            <InputField type={TYPE} name={NAME} placeholder={PLACEHOLDER} />
          ))}

          <Button htmlType={HtmlButtonType.SUBMIT}>{BUTTON.TEXT}</Button>
        </Form>
      </div>
    </div>
  );
};

export default LoginForm;
