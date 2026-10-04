import { Router } from "express";
import { activeCheck, createPost, deletePost, get_comments_by_post, getAllPost } from "../controllers/posts.controllers.js";
import multer from "multer";
import { commentPost, delete_comment_of_user,increment_like } from "../controllers/users.controllers.js";
// import { getAllPost } from "../controllers/users.controllers.js";

const router = Router();

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, file.originalname);
    },

});

const upload = multer({ storage: storage });

router.route("/").get(activeCheck);

router.route("/post").post(upload.single('media'), createPost);
router.route("/posts").get(getAllPost);
router.route("/delete_post").delete(deletePost);
router.route("/comment").post(commentPost);
router.route("/get_comments").get(get_comments_by_post);
router.route("/delete_comment").delete(delete_comment_of_user);
router.route("/increment_post_like").post(increment_like);

export default router;
