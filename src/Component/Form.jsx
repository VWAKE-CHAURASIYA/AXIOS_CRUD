import { useEffect, useState } from "react";
import { postData } from "../API/GetAPI";

export const Form = ({ posts, SetPosts, updateData, setUpdateData }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });



  useEffect(() => {
    updateData &&
      setAddData({
        title: updateData.title || "",
        body: updateData.body || "",
      });
  }, [updateData]);

  const handleInputData = (event) => {
    const { name, value } = event.target;

    setAddData((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    const res = await postData(addData);

    if (res.status === 201) {
      SetPosts([...posts, res.data]);
      setAddData({ title: "", body: "" });
    }
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <div className="title">
        <input
          type="text"
          name="title"
          placeholder="Enter the Title..."
          autoComplete="off"
          value={addData.title}
          onChange={handleInputData}
        />
      </div>
      <div className="body">
        <input
          type="text"
          name="body"
          placeholder="Enter the Body..."
          autoComplete="off"
          value={addData.body}
          onChange={handleInputData}
        />
      </div>
      <div>
        <button>ADD TASK</button>{" "}
      </div>
    </form>
  );
};
