import { createAsyncThunk, createSlice } from "@reduxjs/toolkit" ;
import todoService from "./todoService";

const todoSlice = createSlice(
    {
        name : 'todo' ,
        initialState : {
            ntodos : [] ,
            isLoading : false ,
            isSuccess : false ,
            isError : false ,
            message : ""
        } ,
        reducers : {} ,
        extraReducers : (builder) => {
            builder
            .addCase(getTodo.pending , (state , action)=> {
                state.isLoading = true 
            })
            .addCase(getTodo.fulfilled , (state , action)=> {
                state.isLoading = false ,
                state.isSuccess = true ,
                state.ntodos = action.payload 
            })
            .addCase(getTodo.rejected , (state , action)=> {
                state.isLoading = false ,
                state.isSuccess = false ,
                state.isError = true ,
                state.message = action.payload
            })
            //add todo 
            .addCase(createTodo.pending , (state , action)=> {
                state.isLoading = true 
            })
            .addCase(createTodo.fulfilled , (state , action)=> {
                state.isLoading = false ,
                state.isSuccess = true ,
                state.ntodos = [action.payload , ...state.ntodos]
            })
            .addCase(createTodo.rejected , (state , action)=> {
                state.isLoading = false ,
                state.isSuccess = false ,
                state.isError = true ,
                state.message = action.payload
            })
            //remove todo 
            .addCase(removeTodo.pending , (state , action)=> {
                state.isLoading = true 
            })
            .addCase(removeTodo.fulfilled , (state , action)=> {
                state.isLoading = false ,
                state.isSuccess = true ,
                state.ntodos = state.ntodos.filter((todo) => todo._id !== action.payload.id)
            })
            .addCase(removeTodo.rejected , (state , action)=> {
                state.isLoading = false ,
                state.isSuccess = false ,
                state.isError = true ,
                state.message = action.payload
            })
            //update todo 
            .addCase(updateTodo.pending , (state , action)=> {
                state.isLoading = true 
            })
            .addCase(updateTodo.fulfilled , (state , action)=> {
                state.isLoading = false ,
                state.isSuccess = true ,
                state.ntodos = state.ntodos.map((todo) => todo._id === action.payload._id ? action.payload : todo)
            })
            .addCase(updateTodo.rejected , (state , action)=> {
                state.isLoading = false ,
                state.isSuccess = false ,
                state.isError = true ,
                state.message = action.payload
            })
            
            
            
        }
    }
)

export default todoSlice.reducer

export const createTodo = createAsyncThunk(
    "ADD/TODO" , 
    async (formData , thunkAPI) => {
        let token = thunkAPI.getState().auth.user.token
        // console.log(token)
        try {
            return await todoService.addTodo(formData , token)
        } catch (error) {
            const message = error.response.data.message
            thunkAPI.rejectWithValue(message)
        }
    }
)

export const getTodo = createAsyncThunk(
    "TODO/GET" , 
    async (_ , thunkAPI) => {
        let token = thunkAPI.getState().auth.user.token
        try {
            return await todoService.getTodo(token)
        } catch (error) {
            const message = error.response.data.message
            thunkAPI.rejectWithValue(message)
        }
    }
)

//Removetodo 
export const removeTodo = createAsyncThunk(
    "TODO/REMOVE" ,
    async (id , thunkAPI) => {

        let token = thunkAPI.getState().auth.user.token
        // console.log(token , id)
        try {
            return await todoService.removeTodo(id , token)
        } catch (error) {
            const message = error.response.data.message
            thunkAPI.rejectWithValue(error)
        }

    }
)

export const updateTodo = createAsyncThunk(
    "TODO/UPDATE" , 
    async ({formData , id} , thunkAPI) => {

        // console.log(formData , id)
        let token = thunkAPI.getState().auth.user.token
        try {
            return await todoService.updateTodo(formData , id , token)
        } catch (error) {
            const message = error.response.data.message
            thunkAPI.rejectWithValue(message)
        }

    }
)