import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { getBlogs } from "../api/blogs";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    getBlogs()
      .then((res) => {
        const foundBlog = res.data.find(
          (b) => b.id === Number(id)
        );

        if (!foundBlog) {
          toast.error("Blog not found ❌");
          navigate("/");
          return;
        }

        setBlog(foundBlog);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to load blog ❌");
        navigate("/");
      });
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-600 text-lg">
          Loading blog...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        {blog.title}
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
          {blog.content}
        </p>
      </div>

      <Link
        to="/"
        className="inline-block mt-6 text-indigo-600 hover:underline"
      >
        ← Back to Blogs
      </Link>
    </div>
  );
};

export default BlogDetails;
