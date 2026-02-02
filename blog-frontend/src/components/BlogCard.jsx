import { Link } from "react-router-dom";

const BlogCard = ({ blog, onDelete }) => {
  return (
    <div className="bg-white border rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        {blog.title}
      </h2>

      {/* Blog Preview (unchanged)
      <p className="text-gray-600 flex-grow">
        {blog.content.length > 120
          ? blog.content.substring(0, 120) + "..."
          : blog.content}
      </p> */}

      {/* View Full Blog */}
      <Link
        to={`/blog/${blog.id}`}
        className="text-indigo-600 text-sm font-medium mt-2 hover:underline"
      >
        View Blog →
      </Link>

      {/* Actions */}
      <div className="flex justify-between items-center mt-4">
        <Link
          to={`/edit/${blog.id}`}
          className="text-indigo-600 font-medium hover:underline"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(blog.id)}
          className="text-red-500 font-medium hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default BlogCard;
