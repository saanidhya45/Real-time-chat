import React from 'react'
import { Router, Route, Routes } from 'react-router-dom'
import Login from './features/auth/pages/Login'
import HomePage from './HomePage'
import Signup from './features/auth/pages/Signup'
import ProtectedRoutes from './features/auth/components/ProtectedRoutes'

const App = () => {
  return (
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/' element={
        <ProtectedRoutes>
            <HomePage/>
        </ProtectedRoutes>
        }/>
      <Route path='/signup' element={<Signup/>}/>
    </Routes>
  )
}

export default App