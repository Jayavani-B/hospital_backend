const express=require("express");
const router = new express.Router();
const userControllers=require("../controllers/user.controllers");
const authMiddleware = require("../middleware/auth");


//CRUD operations:-

//Creating user:- (Register):-

router.post("/register",userControllers.registerUser);

//Finding the user:- (Login):-

router.post("/login",userControllers.loginUser);

//Updating user:- (Updating):-

router.put("/:id",authMiddleware,userControllers.updateUser);

//Deleting User:- (Deleting):-
router.delete("/:id",authMiddleware,userControllers.deleteUser);

module.exports=router;