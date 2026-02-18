import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Threads from './pages/Threads'
import Thread from './pages/Thread'
import Login from './pages/Login'
import Register from './pages/Register'
import { useState, useEffect } from 'react'
import { Alert, Snackbar } from '@mui/material'
import loginService from './services/login'

function App() {
  const [toast, setToast] = useState<{ message: string, severity: 'success' | 'error' } | null>(null)
  const [user, setUser] = useState<{ username: string } | null>(null)

  useEffect(() => {
    const checkLogin = async () => {
      const user = await loginService.restoreLogin()
      setUser(user)
    }
    checkLogin()
  }, [])

  const handleClose = () => {
    setToast(null)
  }

  return (
    <>
      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={5000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert severity={toast?.severity}>
          {toast?.message}
        </Alert>
      </Snackbar>

      <BrowserRouter basename="/app">
        <Routes>
          <Route
            path="/login"
            element={<Login setUser={setUser}/>}
          />
          <Route
            path="/register"
            element={<Register />}
          />
          <Route
            path="/threads"
            element={<Threads setToast={setToast} user={user} setUser={setUser}/>}
          />
          <Route
            path="/threads/:id"
            element={<Thread setToast={setToast} user={user} setUser={setUser}/>}
          />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
