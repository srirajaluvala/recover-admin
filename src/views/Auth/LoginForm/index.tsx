import React from "react";
import InputField from "../../../shared/components/InputField";
import { Button } from "antd";
import UserService from "../../../services/AuthService/auth.service";
import { AuthConstants } from "../../../constants/auth";
import Form from "../../../shared/components/Form";
import loginFormValidation from "../../LoginForm/loginForm.validation";

interface User {
  email: string;
  password: string;
}

const LoginForm = () => {
  const { loading, loginUser } = UserService();

  const { INPUT_FIELDS, BUTTON } = AuthConstants.LOGIN_FORM;

  const onSubmit = (user: User) => loginUser(user);

  return (
    <div>
      <Form onSubmit={onSubmit} validationSchema={loginFormValidation}>
        {() => (
          <>
            {INPUT_FIELDS.map(({ TYPE, NAME, PLACEHOLDER }) => (
              <div key={NAME} style={{ margin: "10px" }}>
                <InputField type={TYPE} name={NAME} placeholder={PLACEHOLDER} />
              </div>
            ))}

            <Button htmlType={BUTTON.TYPE} loading={loading}>
              {BUTTON.TEXT}
            </Button>
          </>
        )}
      </Form>
    </div>
  );
};

export default LoginForm;
