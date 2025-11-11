import { useContext, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { AuthContext } from 'src/context/AuthContext'
import { AppRoutes } from 'src/routes/routeConstants/appRoutes'
import useRedirect from 'src/shared/hooks/useRedirect'
const PublicRoute = () => {
  const { authenticated, user } = useContext(AuthContext)
  const { location, navigate } = useRedirect()
  const { AUTH, HOME } = AppRoutes
  const { LOGIN } = AUTH
  const isAuthRoute = [LOGIN].includes(location.pathname)

  useEffect(() => {
    //Include Route based restrictions for public paths
    if (authenticated && isAuthRoute && user) navigate(HOME, { replace: true })
  }, [location, authenticated])

  return <Outlet />
}

export default PublicRoute
