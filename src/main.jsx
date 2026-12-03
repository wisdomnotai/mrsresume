import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import Navbar from './components/NavBar.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <App />
      <Navbar/>
  </StrictMode>
)
