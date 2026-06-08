import { useState } from "react";

function CreatePost() {
  const [title, setTitle] = useState("");

  return (
    <div>
      <h1>Create Blog Post</h1>

      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <p>Typing: {title}</p>
    </div>
  );
}

export default CreatePost;