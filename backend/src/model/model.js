const mongoose=require("mongoose");

const blogschema=new mongoose.Schema({
    content:String,
    author:String,
    last_edited:Date
});
const userschema = new mongoose.Schema({
  userName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});
const commentSchema = new mongoose.Schema({
  blogId: { type: mongoose.Schema.Types.ObjectId, ref: 'Blog', required: true },
  author: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const commentModel=mongoose.model('Comment', commentSchema);

const userModel= mongoose.model("user",userschema);
const blogModel= mongoose.model("blog",blogschema);

module.exports = { userModel, blogModel,commentModel };