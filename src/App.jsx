import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [blogs, setBlogs] = useState([]);

  const addBlog = () => {
    if (!title || !content) return;

    const newBlog = {
      title,
      content,
      comments: [],
    };

    setBlogs([...blogs, newBlog]);

    setTitle("");
    setContent("");
  };

  const deleteBlog = (index) => {
    const updatedBlogs = blogs.filter(
      (_, i) => i !== index
    );

    setBlogs(updatedBlogs);
  };

  const addComment = (blogIndex, comment) => {
    if (!comment) return;

    const updatedBlogs = [...blogs];

    updatedBlogs[blogIndex].comments.push(
      comment
    );

    setBlogs(updatedBlogs);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Blog Platform</h1>

      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <br />
      <br />

      <textarea
        rows="5"
        cols="40"
        placeholder="Write your blog..."
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={addBlog}>
        Publish Blog
      </button>

      <hr />

      <h2>All Blogs</h2>

      {blogs.map((blog, index) => (
        <BlogCard
          key={index}
          blog={blog}
          index={index}
          deleteBlog={deleteBlog}
          addComment={addComment}
        />
      ))}
    </div>
  );
}

function BlogCard({
  blog,
  index,
  deleteBlog,
  addComment,
}) {
  const [comment, setComment] =
    useState("");

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h3>{blog.title}</h3>

      <p>{blog.content}</p>

      <button
        onClick={() =>
          deleteBlog(index)
        }
      >
        Delete Blog
      </button>

      <hr />

      <h4>Comments</h4>

      {blog.comments.map(
        (c, commentIndex) => (
          <p key={commentIndex}>
            • {c}
          </p>
        )
      )}

      <input
        type="text"
        placeholder="Write comment"
        value={comment}
        onChange={(e) =>
          setComment(e.target.value)
        }
      />

      <button
        onClick={() => {
          addComment(index, comment);
          setComment("");
        }}
      >
        Add Comment
      </button>
    </div>
  );
}

export default App;