import { Button, Checkbox } from 'antd'
import { AuthConstants } from 'src/constants/auth'
import { useLoginMutation } from 'src/services/useAuthService'
import useRedirect from 'src/shared/hooks/useRedirect'
import Form from 'src/shared/components/Form'
import InputField from 'src/shared/components/InputField'
import { validationSchema } from './LoginValidation'
import styles from './loginForm.module.scss'
import { REMOTE_ASSET_PATHS } from 'src/constants/RemoteAssetPath'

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
      onSuccess: redirectToHome,
    })
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logoWrapper}>
          <img
            src={REMOTE_ASSET_PATHS.MOHAWK_RESIDENTIAL_LOGO}
            alt="Mohawk Logo"
            width={170}
            height={60}
          />
        </div>

        {/* Title */}
        <div className={styles.title}>Sign In</div>

        <Form
          defaultValues={INITIAL_VALUES}
          onSubmit={onSubmit}
          validationSchema={validationSchema}
        >
          {({ watch, setValue }) => {
            const rememberValue = watch('remember')
            return (
              <>
                {INPUT_FIELDS.map(({ TYPE, NAME, PLACEHOLDER, LABEL }) => (
                  <div className={styles.inputWrapper} key={NAME}>
                    <label>{LABEL}</label>
                    <InputField
                      type={TYPE}
                      name={NAME}
                      placeholder={PLACEHOLDER}
                      allowClear={false}
                    />
                    {NAME === 'password' && (
                      <span
                        className={styles.forgotPassword}
                        onClick={() => console.log('Forgot Password Clicked')}
                      >
                        Forgot Password?
                      </span>
                    )}
                  </div>
                ))}

                <Checkbox
                  checked={Boolean(rememberValue)}
                  onChange={(e) => setValue('remember', e.target.checked)}
                  className={styles.checkbox}
                >
                  Remember password?
                </Checkbox>
                <div className={styles.buttonContainer}>
                  <Button
                    htmlType={BUTTON.TYPE}
                    loading={loading}
                    className={styles.submit}
                    type="primary"
                    block
                  >
                    {BUTTON.TEXT}
                  </Button>
                </div>
              </>
            )
          }}
        </Form>
      </div>
    </div>
  )
}

export default LoginForm
