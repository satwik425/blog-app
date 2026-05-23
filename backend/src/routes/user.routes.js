const express =require("express");
const {writeController,deleteController,updateController,getAllBlogsController} = require("../controller/user.controller");
const Jwt = require("jsonwebtoken");

const router=express.Router();


router.post("/write",writeController );

router.delete("/delete/:id",deleteController );

router.patch("/update/:id", updateController);

router.get("/getAllBlogs", getAllBlogsController);

module.exports=router