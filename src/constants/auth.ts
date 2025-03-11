import { INPUT_TYPE } from "../enums/inputType";

export const AuthConstants = {
  LoginForm: {
    title: "Welcome", // Keeping lowercase to match usual JSON/data formatting
    initialValues: {
      email: "abc@123.com",
      password: "test@1234"
    },
    fields: [
      { type: INPUT_TYPE.EMAIL, name: "email", placeholder: "Enter email" },
      { type: INPUT_TYPE.PASSWORD, name: "password", placeholder: "Enter password" }
    ],
    submitButton: {
      Text: "Login"
    }
  }
};
