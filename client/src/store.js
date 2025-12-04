import {configureStore} from '@reduxjs/toolkit'
import auth from './features/auth/authSlice'
import todo from './features/todo/todoSlice'

const store = configureStore(
    {
        reducer : {auth , todo}
    }
)

export default store 