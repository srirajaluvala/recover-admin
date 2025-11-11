import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from 'src/context/AuthContext'
import AppRoutes from 'src/routes/index'
import RequireNetwork from 'src/shared/components/HOC/requireNetwork'
import '@scssMain'
const App = () => {
  return (
    <BrowserRouter>
      <RequireNetwork>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </RequireNetwork>
    </BrowserRouter>
  )
}

export default App
