import { Button } from 'antd'
import { AuthConstants } from 'src/constants/auth'
import { useLoginMutation } from 'src/services/useAuthService'
import useRedirect from 'src/shared/hooks/useRedirect'
import Form from 'src/shared/components/Form'
import InputField from 'src/shared/components/InputField'
import styles from './forgotPassword.module.scss'
import { REMOTE_ASSET_PATHS } from 'src/constants/RemoteAssetsPath'
import { validationSchema } from './validation'

interface User {
  password: string
  confirmPassword: string
}

const { INITIAL_VALUES, FORGOT_PASSWORD_INPUT_FIELDS, BUTTON } =
  AuthConstants.LOGIN_FORM

const ForgotPassword = () => {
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
        <div className={styles.logoWrapper}>
          <img
            src={REMOTE_ASSET_PATHS.MOHAWK_RESIDENTIAL_LOGO}
            alt="Mohawk Logo"
            width={170}
            height={60}
          />
        </div>

        <div className={styles.title}>Set Password</div>

        <Form
          defaultValues={INITIAL_VALUES}
          onSubmit={onSubmit}
          validationSchema={validationSchema}
        >
          {() => {
            return (
              <>
                {FORGOT_PASSWORD_INPUT_FIELDS.map(
                  ({ TYPE, NAME, PLACEHOLDER, LABEL }) => (
                    <div className={styles.inputWrapper} key={NAME}>
                      <label>{LABEL}</label>
                      <InputField
                        type={TYPE}
                        name={NAME}
                        placeholder={PLACEHOLDER}
                        allowClear={false}
                      />
                    </div>
                  ),
                )}
                <div className={styles.buttonContainer}>
                  <Button className={styles.cancel} type="text" block>
                    CANCEL
                  </Button>
                  <Button
                    htmlType={BUTTON.TYPE}
                    loading={loading}
                    className={styles.submit}
                    type="primary"
                    block
                  >
                    SUBMIT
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

export default ForgotPassword
