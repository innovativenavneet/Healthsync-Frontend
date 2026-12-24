import { AuthProvider } from './features/auth'
import { AppRouter } from './routes'

export function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  )
}

export default App
