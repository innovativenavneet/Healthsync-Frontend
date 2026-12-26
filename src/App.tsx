import { AuthProvider } from './features/auth'
import { AppRouter } from './routes'
import { QueryProvider } from './shared/query'

export function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </QueryProvider>
  )
}

export default App
