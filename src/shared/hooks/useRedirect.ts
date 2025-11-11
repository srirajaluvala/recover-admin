import {
  createSearchParams,
  URLSearchParamsInit,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { AppRoutes } from 'src/routes/routeConstants/appRoutes'

const { HOME } = AppRoutes

const useRedirect = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const navigateBack = () => navigate(-1)

  const redirect = (props: {
    pathname: string
    queryParams?: URLSearchParamsInit
    hash?: string
    replace?: boolean
    state?: object
  }) => {
    const { pathname, queryParams, hash, replace, state } = props
    navigate(
      {
        pathname,
        search: queryParams && createSearchParams(queryParams).toString(),
        hash,
      },
      { replace, state },
    )
  }

  const redirectToHome = () => redirect({ pathname: HOME })

  return {
    location,
    redirect,
    navigate,
    navigateBack,
    redirectToHome,
  }
}

export default useRedirect
