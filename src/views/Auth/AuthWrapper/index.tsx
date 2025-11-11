import { Outlet } from 'react-router-dom'
const AuthWrapper = () => {
  return (
    <div>
      AuthLayout
      <Outlet />
    </div>
  )
}

export default AuthWrapper
