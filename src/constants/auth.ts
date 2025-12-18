import type { ButtonProps } from 'antd'
import { INPUT_TYPE } from 'src/enums/inputType'

type ButtonHTMLType = ButtonProps['htmlType']
export const AuthConstants = {
  LOGIN_FORM: {
    TITLE: 'Welcome',
    INITIAL_VALUES: {
      email: 'abc@123.com',
      password: 'test@1234',
      remember: false,
    },
    INPUT_FIELDS: [
      {
        TYPE: INPUT_TYPE.EMAIL,
        NAME: 'email',
        PLACEHOLDER: 'Enter email',
        LABEL: 'Email ID',
      },
      {
        TYPE: INPUT_TYPE.PASSWORD,
        NAME: 'password',
        PLACEHOLDER: 'Enter password',
        LABEL: 'Password',
      },
    ],
    FORGOT_PASSWORD_INPUT_FIELDS: [
      {
        TYPE: INPUT_TYPE.PASSWORD,
        NAME: 'password',
        PLACEHOLDER: 'New Password',
        LABEL: 'New Password',
      },
      {
        TYPE: INPUT_TYPE.PASSWORD,
        NAME: 'confirmPassword',
        PLACEHOLDER: 'Confirm password',
        LABEL: 'Confirm Password',
      },
    ],
    BUTTON: {
      TYPE: 'submit' as ButtonHTMLType,
      TEXT: 'SIGN IN',
    },
  },
}
