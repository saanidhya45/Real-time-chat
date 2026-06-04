import React, { Children } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../Hooks/useAuth'
import Loading from '../../../../Loading'

const ProtectedRoutes = ({children}) => {
   const {loading, user} = useAuth();
   if(loading){
     return <Loading/>
   }
  
   return user ? children : <Navigate to={'/login'} replace/>
}

export default ProtectedRoutes