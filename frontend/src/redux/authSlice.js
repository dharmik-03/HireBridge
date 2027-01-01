import React from 'react'
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"

import api from "../services/api"

export const loginUser=createAsyncThunk(
    "auth/login",
    async (formData,{rejectWithValue}) => {
        try {
            const responce=await api.post("/auth/login",formData)

            return responce.data
        } catch (error) {
            return rejectWithValue(
                error.responce?.data?.message || "Login failed"
            )
        }
    }
)


export const registerUser=createAsyncThunk(
    "auth/register",async (formData,{rejectWithValue}) => {
        try {
            const response=await api.post("/auth/register",formData)

            return response.data
        } catch (error) {
            return rejectWithValue(error.responce?.data?.message || "registration failed")
        }
    }
)

const authSlice = createSlice({



name:"auth",

initialState:{
    user:JSON.parse(localStorage.getItem("user")),
    token:localStorage.getItem("token"),
    loading:false,
    error:null
},


reducers:{
    logout:(state)=>{
        state.user=null
        state.token=null
        state.error=null
        state.loading=false
    },

    clearError:(state)=>{
        state.error=null
    }
},


    extraReducers:(builder)=>{
        builder
         .addCase(loginUser.pending,(state)=>{
            state.loading=true
            state.error=null
         })
         .addCase(loginUser.fulfilled,(state,action)=>{
            state.loading=false,
            state.user=action.payload.user,
            state.token=action.payload.token
            state.error=null
         })
         .addCase(loginUser.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload || "login failed"
         })
         .addCase(registerUser.pending,(state)=>{
            state.loading=true
            state.error=null
         })
         .addCase(registerUser.fulfilled,(state)=>{
            state.loading=false
         })
         .addCase(registerUser.rejected,(state,action)=>{
            state.loading=false
            state.error=action.payload
         })
    }
}
)



export const {logout,clearError} = authSlice.actions

export  default authSlice.reducer