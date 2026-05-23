const express =require("express");
const {authController,loginController} = require("../controller/auth.controller");

const router= express.Router();




router.post("/register",authController);
router.post("/login",loginController);
module.exports=router
