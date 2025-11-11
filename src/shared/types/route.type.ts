interface RouteProps {
  path?: string
  element: React.ReactNode
  children?: RouteProps[]
}

export type { RouteProps }
