import { BrowserRouter } from 'react-router-dom'
import AppNavigation from './routes/AppNavigation'
import { AuthProvider } from './context/AuthContext'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <AppNavigation />
        </AuthProvider>
      </BrowserRouter>
    </>
  )
}
export default App
