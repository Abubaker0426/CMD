import { BrowserRouter } from 'react-router-dom'
import AppNavigation from './routes/AppNavigation'
import { AuthProvider } from './context/AuthContext'
import AuthSessionEvents from './context/AuthSessionEvents'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <AuthSessionEvents />
          <AppNavigation />
        </AuthProvider>
      </BrowserRouter>
    </>
  )
}
export default App
