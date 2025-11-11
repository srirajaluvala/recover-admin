import { Button } from 'antd'
import { AuthConstants } from 'src/constants/auth'
import { useLoginMutation } from 'src/services/useAuthService'
import useRedirect from 'src/shared/hooks/useRedirect'
import Form from 'src/shared/components/Form'
import InputField from 'src/shared/components/InputField'
import { validationSchema } from './LoginValidation'
interface User {
  email: string
  password: string
}

const { INITIAL_VALUES, INPUT_FIELDS, BUTTON } = AuthConstants.LOGIN_FORM
const LoginForm = () => {
  const { redirectToHome } = useRedirect()
  const { mutate: login, isPending: loading } = useLoginMutation()

  const onSubmit = (user: User) => {
    login(user, {
      onSuccess: () => {
        redirectToHome()
      },
    })
  }

  return (
    <div>
      <Form
        defaultValues={INITIAL_VALUES}
        onSubmit={onSubmit}
        validationSchema={validationSchema}
      >
        {() => (
          <>
            {INPUT_FIELDS.map(({ TYPE, NAME, PLACEHOLDER }) => (
              <InputField
                key={NAME}
                type={TYPE}
                name={NAME}
                placeholder={PLACEHOLDER}
              />
            ))}
            <Button htmlType={BUTTON.TYPE} loading={loading}>
              {BUTTON.TEXT}
            </Button>
          </>
        )}
      </Form>
    </div>
  )
}

export default LoginForm
