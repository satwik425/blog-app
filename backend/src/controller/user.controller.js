const { userModel, blogModel,commentModel }=require("../model/model");
const Jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");


const writeController = async (req, res) => {
 try{
    
    const token =req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"unauthorised personal"
        })
    }
    let decoded;
try{
     decoded=await Jwt.verify(token,process.env.JWT_SECRET);
}catch(err){
      res.status(401).json({
        message:"unauthorised personal"
      })
}
    const blogs = req.body.blog;
    const Date =  req.body.date;
    const author= decoded.userName;

     const newPost=await blogModel.create({
      content:blogs,
      last_edited:Date,
      author: decoded.userName 
    })
    return res.status(201).json({
        message: "blog created successfully",
        newPost,
        })
    }
    catch (err) {
    return res.status(500).json({
      message: "Error creating blog",
      error: err.message
    });
  }
};




const deleteController =async (req, res) => {
 try{
     const token =req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"unauthorised personal"
        })
    }
    let decoded;
try{
     decoded=await Jwt.verify(token,process.env.JWT_SECRET);
}catch(err){
      res.status(401).json({
        message:"unauthorised personal"
      })
}
   const id=req.params.id;
    await blogModel.findOneAndDelete({
        _id:id,
    })
    
    return res.status(200).json({
        message: "blog deleted successfully",
        })
    }
    catch (err) {
    return res.status(500).json({
      message: "Error deleting blog",
      error: err.message
    });
  }
};





const updateController = async (req, res) => {
 try{
        const token =req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"unauthorised personal"
        })
    }
    let decoded;
try{
     decoded=await Jwt.verify(token,process.env.JWT_SECRET);
}catch(err){
       return res.status(401).json({
        message:"unauthorised personal"
      })
}
   const id=req.params.id;
   const data=req.body.blog;
   const date=req.body.date;
    const new_data=await blogModel.findOneAndUpdate(
  { _id: id },              // filter
  { content: data,last_edited:date }, // update
  { new : true},           // options (return updated doc)
);
    if (!new_data) {
      return res.status(404).json({ message: "Blog not found" });                       //if some one entered wrong route with wrong id
    }
    return res.status(200).json({
        message: "blog updated successfully",
        new_data,
        })
    }
    catch (err) {
    return res.status(500).json({
      message: "Error updating blog",
      error: err.message
    });
  }
};

const getAllBlogsController=async (req,res)=>{
   try{
        const token =req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"unauthorised personal"
        });
    }
    let decoded;
try{
     decoded=await Jwt.verify(token,process.env.JWT_SECRET);
}catch(err){
       return res.status(401).json({
        message:"unauthorised personal"
      });
}
const blogs=await blogModel.find();
return res.status(200).json({
    message:"data fetched successfully",
    blogs
});
}catch(err){
   return res.status(500).json({
    message:"error fetching data",
    error:err.message
   });
}
};
module.exports={writeController,deleteController,updateController,getAllBlogsController}