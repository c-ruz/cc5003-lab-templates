import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import LoginForm from "./pages/LoginForm"
import RegisterForm from "./pages/RegisterForm"

function App() {
  const padding = { padding: 5 }
  const marginBottom = { marginBottom: 10 }

  return (
    <BrowserRouter>
      <div style={marginBottom}>
        <Link to="/login" style={padding}>Iniciar Sesión</Link>
        <Link to="/register" style={padding}>Registrarse</Link>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
