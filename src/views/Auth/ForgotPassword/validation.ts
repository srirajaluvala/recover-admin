import * as Yup from 'yup'
export const validationSchema = Yup.object().shape({
  password: Yup.string().required('Password is required!'),
  confirmPassword: Yup.string()
    .min(6, 'Password has to be longer than 6 characters!')
    .required('Confirm Password is required!'),
})
