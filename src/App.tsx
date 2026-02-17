import { router } from './router/index.tsx'
import './App.css'
import { RouterProvider } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.tsx'

function App() {


  return (
    <>
      <AuthProvider>
        <div className="min-h-screen">
          <RouterProvider router={router} />
        </div>
      </AuthProvider>
    </>
  )
}

export default App
