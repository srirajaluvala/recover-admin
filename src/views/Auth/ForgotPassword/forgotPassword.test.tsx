import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, beforeEach, expect, vi } from 'vitest'
import ForgotPassword from './index'

const mockMutate = vi.fn()
const mockRedirect = vi.fn()

vi.mock('src/services/useAuthService', () => ({
  useLoginMutation: () => ({
    mutate: mockMutate,
    isPending: false,
  }),
}))

vi.mock('src/shared/hooks/useRedirect', () => ({
  default: () => ({
    redirectToHome: mockRedirect,
  }),
}))

vi.mock('src/constants/RemoteAssetsPath', () => ({
  REMOTE_ASSET_PATHS: {
    MOHAWK_RESIDENTIAL_LOGO: 'logo.png',
  },
}))

vi.mock('src/constants/auth', () => ({
  AuthConstants: {
    LOGIN_FORM: {
      INITIAL_VALUES: {
        password: '',
        confirmPassword: '',
      },
      FORGOT_PASSWORD_INPUT_FIELDS: [
        {
          TYPE: 'password',
          NAME: 'password',
          PLACEHOLDER: 'Enter password',
          LABEL: 'Password',
        },
        {
          TYPE: 'password',
          NAME: 'confirmPassword',
          PLACEHOLDER: 'Confirm password',
          LABEL: 'Confirm Password',
        },
      ],
      BUTTON: {
        TYPE: 'submit',
      },
    },
  },
}))

describe('ForgotPassword Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders logo, title, inputs and buttons', () => {
    render(<ForgotPassword />)

    expect(screen.getByAltText('Mohawk Logo')).toBeInTheDocument()
    expect(screen.getByText('Set Password')).toBeInTheDocument()

    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByLabelText('Confirm Password')).toBeInTheDocument()

    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument()
  })

  it('shows validation errors when submitting empty form', async () => {
    render(<ForgotPassword />)

    fireEvent.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(screen.getAllByText(/required/i).length).toBeGreaterThan(0)
    })

    expect(mockMutate).not.toHaveBeenCalled()
  })

  it('calls login mutation with valid form values', async () => {
    render(<ForgotPassword />)

    await userEvent.type(
      screen.getByPlaceholderText('Enter password'),
      'Password@123',
    )

    await userEvent.type(
      screen.getByPlaceholderText('Confirm password'),
      'Password@123',
    )

    fireEvent.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith(
        {
          password: 'Password@123',
          confirmPassword: 'Password@123',
        },
        expect.any(Object),
      )
    })
  })

  it('redirects to home on successful submit', async () => {
    mockMutate.mockImplementation((_data, options) => {
      options.onSuccess()
    })

    render(<ForgotPassword />)

    await userEvent.type(
      screen.getByPlaceholderText('Enter password'),
      'Password@123',
    )

    await userEvent.type(
      screen.getByPlaceholderText('Confirm password'),
      'Password@123',
    )

    fireEvent.click(screen.getByRole('button', { name: /submit/i }))

    await waitFor(() => {
      expect(mockRedirect).toHaveBeenCalled()
    })
  })

  it('shows loading state on submit button when API is pending', async () => {
    vi.mocked(
      await import('src/services/useAuthService'),
    ).useLoginMutation.mockReturnValue({
      mutate: mockMutate,
      isPending: true,
    })

    render(<ForgotPassword />)

    const submitButton = screen.getByRole('button', { name: /submit/i })
    expect(submitButton).toHaveClass('ant-btn-loading')
  })
})
