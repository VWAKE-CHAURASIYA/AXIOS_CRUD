import { useEffect, useState } from "react";
import { getPost } from "./API/GetAPI";
import { Posts } from "./Component/Posts";
import { Form } from "./Component/Form";

const App = () => {
  const [posts, SetPosts] = useState([]);

  const [updateData, setUpdateData] = useState({});

  const fetchCard = async () => {
    let res = await getPost();
    SetPosts(res.data);
  };
  useEffect(() => {
    fetchCard();
  }, []);

  return (
    <>
      <Form
        posts={posts}
        SetPosts={SetPosts}
        updateData={updateData}
        setUpdateData={setUpdateData}
      />

      <ul>
        {posts.map((curEle) => {
          return (
            <Posts
              id={curEle.id}
              data={curEle}
              posts={posts}
              SetPosts={SetPosts}
              setUpdateData={setUpdateData}
            />
          );
        })}
      </ul>
    </>
  );
};

export default App;
