const userModel=require('../model/user.model')
const jwt=require('jsonwebtoken')
require('dotenv').config()
const cookie=require('cookie-parser')


async function registerUser(req,res) {
    const {Username,email,password}=req.body;

    const isEmailExist=await userModel.findOne({
        email
    })
    if(isEmailExist){
        return res.status(409).json({
            message:"Email already exits"
        })
    }

    const isUsernameExist=await userModel.findOne({
        Username
    })
    if(isUsernameExist){
        return res.status(409).json({
            message:"Username already exits"
        })
    }

    const user =await userModel.create({
        Username,
        email,
        password

    })
    const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"User create successfully",
        token:token,
        user:user
    })
}

async function test(req,res){
    console.log(req.cookies)
    res.json({
        message:"test route",
        cookies:req.cookies
    })
    res.status(200)
}


module.exports={registerUser,test};