const expressAsyncHandler = require("express-async-handler")
const User = require("../../models/userModel")
const { mongoose } = require("mongoose")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const registerUser = expressAsyncHandler(async(req , res) => {
    
    const {name , email , password} = req.body
    
    if(!name || !email || !password){
        res.status(400)
        throw new Error("Please fill all the details")
    }

    const emailExist = await User.findOne({email})

    if(emailExist){
        res.status(400)
        throw new Error ("User already exists")
    }

    const salt = bcrypt.genSaltSync(10)
    const hashedPassword = bcrypt.hashSync(password , salt)

    const user = await User.create({
        name , email , password : hashedPassword
    })

    if(user){
        res.status(201).json({
            name : user.name, 
            email : user.email ,
            id : user._id , 
            token : generateToken(user._id)
        })
    }else{
        res.status(400)
        throw new Error("User not created")
    }

})

const loginUser = expressAsyncHandler(async(req , res) => {
    const {email , password} = req.body 

    if(!email || !password) {
        res.status(400)
        throw new Error ("Please fill all the details")
    }
    
    const user = await User.findOne({email})

    if(user && await bcrypt.compareSync(password , user.password)){
        res.status(201).json({
            name : user.name ,
            email : user.email , 
            id : user._id , 
            token : generateToken(user._id)
        })
    }
    else{
        res.status(400)
        throw new Error("Invalid credentials")
    }

})

const generateToken = (id) =>  {
    return jwt.sign({id : id} , process.env.JWT_SECRET , {expiresIn : "30d"})
}

module.exports = {registerUser , loginUser}