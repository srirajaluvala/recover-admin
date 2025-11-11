import { useContext, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { AuthContext } from 'src/context/AuthContext'
import { LocalStorage } from 'src/enums/localStorage'
import { AppRoutes } from 'src/routes/routeConstants/appRoutes'
import useRedirect from 'src/shared/hooks/useRedirect'
const { ACCESS_TOKEN, REFRESH_TOKEN } = LocalStorage

const PrivateRoute = () => {
  const { authenticated } = useContext(AuthContext)
  const { navigate } = useRedirect()

  useEffect(() => {
    const checkAndLogin = () => {
      //Handle userdata fetch and updates on refresh
      const updatedAccess = localStorage.getItem(ACCESS_TOKEN)
      const updatedRefresh = localStorage.getItem(REFRESH_TOKEN)

      if (!updatedAccess || !updatedRefresh || !authenticated)
        navigate(AppRoutes.AUTH.LOGIN, { replace: true })
    }

    checkAndLogin()
  }, [authenticated])

  return <Outlet />
}

export default PrivateRoute
