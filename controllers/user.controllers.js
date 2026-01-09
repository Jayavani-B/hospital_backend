const User = require("../models/user.models");
const jwt = require("jsonwebtoken");
const bcrypt=require("bcryptjs");

//Register:-

const registerUser =async(req,res)=>{
    try{
        const{name,email,password}=req.body;
//for checking if user already exist or not:-
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({msg:"User already exist"});
        }
//hash password
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

//save user:
        const user=await User.create({
            name,email,password:hashedPassword,
        });
        res.status(201).json({msg:"User registered successfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                password:user.password
            },
        });
    } catch(error){
        res.status(500).json({msg:error.message});
    }
};

//Login:-

const loginUser=async(req,res)=>{
    try{
        const{email,password}=req.body;
//find user:
    const user=await User.findOne({email});
    if(!user){
       return res.status(404).json({msg:"User not found"});
    }        
//compare password:
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(401).json({msg:"Invalid password"});
    }
//generate JWT:
    const token=jwt.sign({
        id:user._id},
    process.env.JWT_SECRET,
{expiresIn:"1d"});
//send response:
res.json({msg:"Login Successful",user:{
    id:user._id,
    name:user.name,
    email:user.email
},token});
    }  catch(error){
        console.error(error);
        res.status(500).json({msg:"Server error"});
    }   
};

//Update:-
const updateUser=async(req,res)=>{
    const updated = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json(updated);
}; 

//Delete:-
const deleteUser=async(req,res)=>{
    const deleted=await User.findByIdAndDelete(
        req.params.id);
        res.json({message:"User Deleted"});
};

module.exports={registerUser,loginUser,updateUser,deleteUser};