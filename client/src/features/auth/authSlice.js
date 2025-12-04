import  {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import authService from "./authService";

const authSlice = createSlice(
    {
        name : 'auth' ,
        initialState : {
            user :JSON.parse(localStorage.getItem('user')) || null ,
            isLoading : false ,
            isSuccess : false ,
            isError : false , 
            message : ""

        } ,
        reducers : {} , 
        extraReducers : (builder) => {
            builder
            //LOGIN
            .addCase(loginUser.pending , (state , action) => {
                state.isLoading = true
            })
            .addCase(loginUser.fulfilled , (state , action) => {
                state.isLoading = false , 
                state.isSuccess = true , 
                state.user = action.payload 
            })
            .addCase(loginUser.rejected , (state , action) => {
                state.isLoading = false , 
                state.isSuccess = false , 
                state.isError = true , 
                state.message = action.payload
                
            })
            //REGISTER
            .addCase(registerUser.pending , (state , action) => {
                state.isLoading = true
            })
            .addCase(registerUser.fulfilled , (state , action) => {
                state.isLoading = false , 
                state.isSuccess = true , 
                state.user = action.payload 
            })
            .addCase(registerUser.rejected , (state , action) => {
                state.isLoading = false , 
                state.isSuccess = false , 
                state.isError = true , 
                state.message = action.payload
                
            })
            //LOGOUT
            .addCase(logoutUser.fulfilled , (state , action) => {
                state.user = null ,
                state.isLoading = false , 
                state.isSuccess = false ,
                state.isError = false ,
                state.message = ""
            })
        }
    }
)

export default authSlice.reducer

//Register User 

export const registerUser = createAsyncThunk(
    "AUTH/REGISTER",  
    async (formData , thunkAPI) => {
        try {
            return await authService.register(formData)
        } catch (error) {
            const message = error.data.response.message
            return thunkAPI.rejectWithValue(message)
        }
    }
)

//LOGIn user 
export const loginUser = createAsyncThunk(
    "AUTH/LOGIN" , 
    async (formData , thunkAPI) => {
        try {
            return await authService.login(formData)
        } catch (error) {
            const message = error.response.data.message
            thunkAPI.rejectWithValue(message)
        }
    }
)

export const logoutUser = createAsyncThunk(
    "AUTH/LOGOUT" , 
    async (_ , thunkAPI) => {
        try {
            return await authService.logout()
        } catch (error) {
            const message = error.response.data.message
            thunkAPI.rejectWithValue(message)
        }
    }
)