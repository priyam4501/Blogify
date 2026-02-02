import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import BlogCard from "../components/BlogCard";
import { getBlogs, deleteBlog } from "../api/blogs";

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogs()
      .then((res) => {
        setBlogs(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to load blogs ❌");
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this blog?")) return;

    try {
      await deleteBlog(id);
      setBlogs((prev) => prev.filter((b) => b.id !== id));
      toast.success("Blog deleted 🗑️");
    } catch {
      toast.error("Delete failed ❌");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-600 text-lg">Loading blogs...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-14">
      {/* ================= DASHBOARD OVERVIEW ================= */}
      <section className="bg-slate-50 border rounded-2xl p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Manage, view, and organize your blogs in one place.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Blogs
            </p>
            <p className="text-3xl font-semibold text-gray-800 mt-2">
              {blogs.length}
            </p>
          </div>

          <div className="bg-white rounded-xl border p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Latest Blog
            </p>
            <p className="text-gray-800 mt-2 font-medium truncate">
              {blogs[0]?.title || "—"}
            </p>
          </div>

          <div className="bg-white rounded-xl border p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Status
            </p>
            <p className="text-gray-800 mt-2 font-medium">
              Active ✨
            </p>
          </div>
        </div>
      </section>

      {/* ================= DIVIDER ================= */}
      <div className="h-px bg-gray-200" />

      {/* ================= BLOG MANAGEMENT ================= */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            My Blogs
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Create, edit, and manage your published blogs.
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="text-center text-gray-600 mt-20">
            <p className="text-lg">
              You haven’t written any blogs yet.
            </p>
            <p className="mt-2 text-sm">
              Click <b>“Create Blog”</b> from the top menu to get started.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
