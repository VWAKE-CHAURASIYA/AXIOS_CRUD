import { useState } from "react";
import { deletePost, postData } from "../API/GetAPI";
import { Form } from "./Form";

export const Posts = ({
  id,
  data,
  posts,
  SetPosts,
  updatedData,
  setUpdateData,
}) => {
  const { title, body } = data;

  const handleDelete = async (id) => {
    try {
      let res = await deletePost(id);
      if (res.status == 200) {
        let updatedPost = posts.filter((curEle) => {
          return curEle.id !== id;
        });
        SetPosts(updatedPost);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = (data) => {
    setUpdateData(data);
  };

  return (
    <>
      <div>
        <p>id: {id}</p> <p>Title: {title}</p> <p>Body: {body}</p>
        <button onClick={() => handleUpdate(data)}>EDIT</button>
        <button onClick={() => handleDelete(id)}>DELETE</button>
      </div>
    </>
  );
};
