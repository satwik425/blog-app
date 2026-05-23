const express = require("express");
const bcrypt = require("bcrypt");
const cors = require("cors");
const cookieParser=require("cookie-parser");
const authRoutes=require("./routes/auth.routes");
const userRoutes=require("./routes/user.routes");
const commentRoutes=require("./routes/comments.routes");
require('dotenv').config();


const app=express();


app.use(express.json());                //midddleware
app.use(cors({
  origin: "process.env.FRONTEND_URI",   // frontend URL
  credentials: true 
}));                      //midddleware
app.use(cookieParser());            //midddleware


app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/userComments", commentRoutes);


module.exports = app