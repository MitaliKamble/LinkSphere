import User from "../modules/users.model.js";
import Profile from "../modules/profile.model.js";
import Post from "../modules/posts.model.js";
import Comment from "../modules/comments.model.js";

export const activeCheck = async (req, res) => {
  return res.status(200).json({ message: "RUNNING" });
};

export const createPost = async (req, res) => {
  const { token, body } = req.body || {};

  if (!token) {
    return res.status(400).json({
      message: "Token is required",
    });
  }

  try {
    const user = await User.findOne({ token });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const post = new Post({
      userId: user._id,
      body: body,
      media: req.file ? req.file.filename : "",
      fileType: req.file ? req.file.mimetype.split("/")[1] : "",
    });

    await post.save();

    return res.status(200).json({
      message: "Post Created",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllPost = async (req, res) => {
  try {
    const posts = await Post.find().populate(
      "userId",
      "name username email profilePicture",
    );
    return res.json({ posts });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deletePost = async (req, res) => {
  const { token, post_id } = req.body;

  try {

    const user = await User
        .findOne( { token: token })
        .select("_id");
    
    if(!user) {
        return res.status(400).json({ message: "User not found" });
    }

    const post = await Post.findOne({_id: post_id});

    if(!post){
        return res.status(400).json({ message: "Post not found" });
    }

    if(post.userId.toString() != user._id.toString()){
        return res.status(404).json({ message:  "Unauthorized"})
    }

    await Post.deleteOne({_id: post_id});

    return res.json({ message: "Post Deleted"});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const get_comments_by_post = async (req, res) => {
  const { post_id } = req.query;

  console.log(`POST_ID ${post_id}`);

  try {
    const post = await Post.findOne({ _id: post_id });

    if (!post) {
      return res.status(404).json({ message: "post not found" });
    }

    const comments = await Comment
      .find({postId: post_id})
      .populate("userId", "username name")

    return res.json(comments.reverse());
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
