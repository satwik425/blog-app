const { userModel, blogModel,commentModel }=require("../model/model");
const Jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");

const authController =  async (req, res) => {
 try{
    const user_name = req.body.user_name;
    const email=req.body.email;
    const password=  req.body.password;

    const checkuser= await userModel.findOne({
        email,
    })
    
    if(checkuser){
        return res.status(409).json({
            message: "email already existed"
        })
    }
   
    const hashedPassword = await bcrypt.hash(password, 10);                             // Hash password before saving
     const newUser=await userModel.create({
         userName: user_name,
         email:email,
         password: hashedPassword,
    })
    const token =Jwt.sign({
        id:newUser._id,
        userName: newUser.userName,
        email: newUser.email},
        process.env.JWT_SECRET)

        res.cookie("token",token,{
          httpOnly: true,
      secure: true,       
      sameSite: "none"
        });
    return res.status(201).json({
        message: "user created successfully",
        user: { id: newUser._id, userName: newUser.userName, email: newUser.email }
        })
    }
    catch (err) {
    return res.status(500).json({
      message: "Error creating user",
      error: err.message
    });
  }
  };

  const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Create JWT token
    const token = Jwt.sign(
      { id: user._id, userName: user.userName, email: user.email },
     process.env.JWT_SECRET);

    // Send token as cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,       
      sameSite: "none"
    
    });

    return res.status(200).json({
      message: "Login successful",
      user: { id: user._id, userName: user.userName, email: user.email }
    });
  } catch (err) {
    return res.status(500).json({ message: "Error logging in", error: err.message });
  }
};

  module.exports = {authController,loginController}