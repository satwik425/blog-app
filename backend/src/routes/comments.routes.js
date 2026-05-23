const { writeComment,deleteComment,getCommentsByBlog} =require("../controller/comment.controller");
const express =require("express");

const router= express.Router();

router.post("/write_comment",writeComment);
router.delete("/delete_comment/:id",deleteComment);
router.get("/commentsByPost/:blogId",getCommentsByBlog);

module.exports=router