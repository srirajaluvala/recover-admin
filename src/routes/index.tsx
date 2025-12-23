import { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AppRoutes } from 'src/routes/routeConstants/appRoutes'
import PrivateRoute from 'src/routes/private-route'
import PublicRoute from 'src/routes/public-route'
import { RouteProps } from 'src/shared/types/route.type'
import AppComponents from 'src/views/AppComponents'
import AuthWrapper from 'src/views/Auth/AuthWrapper'
import LoginForm from 'src/views/Auth/LoginForm'
import Home from 'src/views/Home'
import ForgotPassword from 'src/views/Auth/ForgotPassword'
import DashboardPage from 'src/views/DashboardPage'
const { AUTH, APP_COMPONENTS } = AppRoutes
const { LOGIN, FORGOT_PASSWORD } = AUTH

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

const renderRoutes = (routes: RouteProps[], parentPath = '') => {
  return routes.map(({ path, element, children }, index) => {
    const uniqueKey = `${parentPath}-${index}`
    return (
      <Route key={uniqueKey} path={path} element={element}>
        {children && renderRoutes(children, uniqueKey)}
      </Route>
    )
  })
}

const AppRouter = () => {
  const routes: RouteProps[] = [
    {
      element: <PublicRoute />,
      children: [
        {
          element: <AuthWrapper />,
          children: [
            {
              path: LOGIN,
              element: <LoginForm />,
            },
            {
              path: FORGOT_PASSWORD,
              element: <ForgotPassword />,
            },
          ],
        },
      ],
    },
    {
      element: <PublicRoute />,
      children: [{ path: AppRoutes.HOME, element: <DashboardPage /> }],
    },
    {
      element: <PrivateRoute />,
      children: [{ path: AppRoutes.HOME, element: <Home /> }],
    },
  ]
  if (import.meta.env.VITE_UNDER_DEVELOPMENT) {
    routes.push({
      path: APP_COMPONENTS,
      element: <AppComponents />,
    })
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <QueryClientProvider client={queryClient}>
        <Routes>{renderRoutes(routes)}</Routes>
      </QueryClientProvider>
    </Suspense>
  )
}

export default AppRouter
