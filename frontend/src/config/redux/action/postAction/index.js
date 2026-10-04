import { clientServer } from "@/config";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllPosts = createAsyncThunk(
  "post/getAllPosts",
  async (_, thunkAPI) => {
    try {
      const response = await clientServer.get("/posts");

      return thunkAPI.fulfillWithValue(response.data);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data);
    }
  },
);

// export const createPost = createAsyncThunk(
//   "post/createPost",
//   async (userData, thunkAPI) => {
//     const { file, body } = userData;

//     try {
//       const formData = new formData();
//       formData.append("token", localStorage.getItem("token"));
//       formData.append("body", body);
//       formData.append("media", file);

//       const response = await clientServer.post("/post", FormData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       if (response.status === 200) {
//         return thunkAPI.fulfillWithValue("Post Uploaded");
//       } else {
//         return thunkAPI.rejectWithValue("Post not uploaded");
//       }
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response.data);
//     }
//   },
// );

export const createPost = createAsyncThunk(
  "post/createPost",
  async (userData, thunkAPI) => {
    const { file, body } = userData;

    try {
      const formData = new FormData();

      formData.append("token", localStorage.getItem("token"));
      formData.append("body", body);

      if (file) {
        formData.append("media", file);
      }

      console.log("FORM DATA:");
      console.log("token:", localStorage.getItem("token"));
      console.log("body:", body);
      console.log("file:", file);

      const response = await clientServer.post("/post", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("SERVER RESPONSE:", response.data);
      console.log("STATUS:", response.status);

      if (response.status === 200) {
        return response.data.message;
      }

      return thunkAPI.rejectWithValue("Post not uploaded");
    } catch (error) {
      console.log("CREATE POST ERROR:", error);
      console.log("ERROR RESPONSE:", error.response?.data);

      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

export const deletePost = createAsyncThunk(
  "post/deletePost",
  async (post_id, thunkAPI) => {
    try {
      const response = await clientServer.delete("/delete_post", {
        data: {
          token: localStorage.getItem("token"),
          post_id: post_id.post_id,
        },
      });
      return thunkAPI.fulfillWithValue(response.data);
    } catch (error) {
      return thunkAPI.rejectWithValue("Something went wrong!")
    }
  },
);

export const incrementPostLike = createAsyncThunk(
  "post/incrementLike",

  async (post, thunkAPI) => {
    try {
      const response = await clientServer.post(`/increment_post_like`, {
        post_id: post.post_id
      })

      return thunkAPI.fulfillWithValue(response.data);
    } catch(error){
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
)

export const getAllComments = createAsyncThunk(
  "post/getAllComments",
  async(postData, thunkAPI) => {
    try{
      const response = await clientServer.get("/get_comments", {
        params: {
          post_id: postData.post_id
        }
      });
      return thunkAPI.fulfillWithValue({
        comments: response.data,
        post_id: postData.post_id
      })
    } catch(error) {
      return thunkAPI.rejectWithValue("Something went wrong")
    }
  }
)

export const postComment = createAsyncThunk(
  "post/postComment",
  async(commentData, thunkAPI) => {
    try{
      console.log({
        post_id: commentData.post_id,
        body: commentData.body
      })
      const response = await clientServer.post("/comment", {
        token: localStorage.getItem("token"),
        post_id: commentData.post_id,
        body: commentData.body
      });
      return thunkAPI.fulfillWithValue(response.data)
    } catch(error) {
      return thunkAPI.rejectWithValue("Something went wrong!")
    }
  }
)
