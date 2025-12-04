import axios from 'axios'
import { api } from '../../api'

const addTodo = async(formData , token) => {
    // console.log(formData , token)
    let options = {
        headers : {
            authorization : `Bearer ${token}`
        }
    }
    const response = await axios.post(`${api}/todo` , formData , options)
    // console.log(response.data)
    return response.data
}

const getTodo = async(token) => {
    let options = {
        headers : {
            authorization : `Bearer ${token}`
        }
    }
    const response = await axios.get(`${api}/todo` , options )
    // console.log(response.data)
    return(response.data)
}

const removeTodo = async(tid , token) => {
    let options = {
        headers : {
            authorization : `Bearer ${token}`
        }
    }

    const response = await axios.delete(`${api}/todo/`+tid , options)
    // console.log(response.data)
    return(response.data)



}

const updateTodo = async(formData , tid ,  token) => {

    // console.log(formData , tid)
    const options = {
        headers : {
            authorization : `Bearer ${token}`
        }
    }

    const response = await axios.put(`${api}/todo/`+tid , formData , options)
    // console.log(response.data)
    return(response.data)

    
}

const todoService = {addTodo , getTodo , removeTodo ,updateTodo}

export default todoService