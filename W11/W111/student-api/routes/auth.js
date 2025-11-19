const express=require('express');
const fs=require('fs')
const path=require('path')
const router=express.Router()
const jwt=require('jsonwebtoken')

const SECRET_KEY='your-secret-key'
const dataPath=path.join(__dirname,'../data/users.json')

function getUserData(){
    const jsonData=fs.readFileSync(dataPath)
    return JSON.parse(jsonData)
}

function saveUserData(data){
    fs.writeFileSync(dataPath,JSON.stringify(data,null,2))
}

router.post('/register',(req,res)=>{
    const {username,password}=req.body
    const users=getUserData()

    const existingUser=users.find(u=>u.username===username)
    if(existingUser) return res.json({message:'Username Already exists'})
    const newUser={id:users.length+1,...req.body}
    users.push(newUser)
    saveUserData(users)
    res.json({message:'User Registered Successfully'})
})

router.post('/login',(req,res)=>{
    const {username,password}=req.body
    const users=getUserData()

    const user=users.find(u=>u.username===username)
    if(!user) return res.json({message:'User not found'})
    
    if(user.password!==password) return res.json({message:'Invalid credentials'})

    const token=jwt.sign({id:user.id,username:user.username},SECRET_KEY,{expiresIn:'1h'})
    res.json({message:'Login Successful',token})
})

module.exports=router