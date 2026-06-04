import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { UserAuthenticationContext } from './features/auth/context/auth.context.jsx'

createRoot(document.getElementById('root')).render(
    <UserAuthenticationContext>
   <BrowserRouter>
       <App />
   </BrowserRouter>
    </UserAuthenticationContext>
)
