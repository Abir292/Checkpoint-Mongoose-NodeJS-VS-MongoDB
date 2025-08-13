const express=require("express");
const userRouter=express.Router();
const User = require("../models/user");

//add user

userRouter.post("/add", async(req, res)=>{
    try {

        
        let newuser=User(req.body);
        let result= await newuser.save();
        res.send({user:result, msg:"user is added"})
    } catch (error) {
        console.log(error)

         res.status(500).send({ error: "Server error" });
    }
})


//get all users 






//get one user





//delete user 





//update user 




module.exports=userRouter