import axios from "axios";

  const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
  });


  //GET METHOD: 
  export const getPost = () => {
    return api.get("/posts");
  };


  //DELETE METHOD: 
  export const deletePost = (id)=>
  {
    return api.delete(`/posts/${id}`);
  }
  //POST METHOD: 
  export const postData = (newpost)=>
  {
    return api.post('/posts', newpost); //WE NEED THE DATA, TO BE STORED, WHEN A METHODS CALLED...
  }

// UPDATE METHOD: PUT()/PATCH() : 
export const updatePost = (curEle)=>
{
  return api.put('/posts', curEle);
}

