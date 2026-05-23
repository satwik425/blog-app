const { userModel, blogModel,commentModel }=require("../model/model");
const Jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");



const writeComment= async (req,res)=>{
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
        const blogId =req.body.blogId;
        const content =req.body.content;
        if (!blogId || !content) {
      return res.status(400).json({ message: "blogId and content are required" });
    }
    const newComment = await commentModel.create({
      blogId,
      author: decoded.userName,   
      content
    });
    return res.status(201).json({
      message: "comment created successfully",
      newComment
    });
}catch(err){
    return res.status(500).json({
        message:"error writing comment",
        error:err.message
    })
}
};

const deleteComment =async(req,res)=>{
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

     const comment = await commentModel.findById(id);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    // Ownership check
    if (comment.author !== decoded.userName) {
      return res.status(403).json({ message: "Not allowed to delete this comment" });
    }

    await commentModel.findByIdAndDelete(id);
    
    return res.status(200).json({
        message:"comment deleted successfully",
    })
      
}catch(err){
    return res.status(500).json({
        message:"error deleting comment",
        error:err.message
    })
}
};

const getCommentsByBlog = async (req, res) => {
  try {
    // Verify JWT
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "unauthorised personal" });
    }

    let decoded;
    try {
      decoded = await Jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "unauthorised personal" });
    }

    // Extract blogId from route params
    const { blogId } = req.params;
    if (!blogId) {
      return res.status(400).json({ message: "blogId is required" });
    }

    // Fetch comments for this blog
    const comments = await commentModel.find({ blogId });

    if (!comments || comments.length === 0) {
      return res.status(200).json({
        message: "no comments found for this blog",
        comments: []
      });
    }

    return res.status(200).json({
      message: "comments fetched successfully",
      comments
    });
  } catch (err) {
    return res.status(500).json({
      message: "error fetching comments",
      error: err.message
    });
  }
};




module.exports={ writeComment,deleteComment,getCommentsByBlog}