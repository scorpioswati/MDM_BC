
const User = require("../model/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const registUser = async(req,res)=>{
    const {username,email,password} = req.body
    console.log("req.body:", req.body)
console.log("password:", password)
console.log("password type:", typeof password)
    if(!username || !email || !password){
        res.status(400)
        throw new Error("All fields are mandatory")
    }
    const userAvailable = await User.findOne({email})
    if(userAvailable){
        res.status(400)
        throw new Error("User already registered")
    }
    const hashedPassword = await bcrypt.hash(password,10)
    console.log("Hashed password is :", hashedPassword)
    const user = await User.create({
        username,
        email,
        password:hashedPassword
    })
    console.log("User created successfully :", user)
    if(user){
        res.status(201).json({_id:user.id,email:user.email})
    } else {
        res.status(400)
        throw new Error("User not created")
    }
    res.json({message:"User route is working"})
}

const loginUser = async(req,res)=>{
    const {username,password,email} =req.body
    if(!username || !password){
        res.status(400)
        throw new Error("All fields are mandatory")
    }
    const user = await User.findOne({email})
    if(user && (await bcrypt.compare(password,user.password))){
       const accessToken = jwt.sign({
        user:{
            username:user.username,
            email:user.email,
            id:user.id
        }
       },process.env.ACCESS_TOKEN_SECRET,{
        expiresIn:"15m"
       })
       res.status(200).json({accessToken})
    }else{
        res.status(401)
        throw new Error("Email or password is not valid")
    }

    //res.json({message:"User Login successfully"})
}

const getCurrentUser = async(req,res)=>{
    res.json({user:req.user})
}   
module.exports = {registUser, loginUser, getCurrentUser}