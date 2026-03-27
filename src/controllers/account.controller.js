const accountModel=require("../models/Account.model");

async function createAccountController(req,res){
    const user = req.user;// Get the authenticated user from the request object
    const account=await accountModel.create({
        user:user._id,


    });
    res.status(201).json({
        success:true,
        message:"Account created successfully",
        status:"success",
        account
     });
    

    }
    module.exports={
        createAccountController
    }