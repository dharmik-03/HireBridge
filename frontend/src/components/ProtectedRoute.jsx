import {useSelector} from "react-redux"
import {Navigate} from "react-router-dom"

import React from 'react'
import { Children } from "react"

const ProtectedRoute = ({children,role}) => {

    const{user,token}=useSelector(state=>state.auth)

    if(!user || !token){
        return <Navigate to="/login" replace />
    }


    if(user.role !== role){
        return <Navigate to="/unauthorized" replace />
    }


  return children
}

export default ProtectedRoute