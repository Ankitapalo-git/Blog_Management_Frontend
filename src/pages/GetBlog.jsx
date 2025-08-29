import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const GetBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchBlogs = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/blogs/allblogs');
      setBlogs(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch blogs:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white px-4 py-10">
      {/* Heading & Button */}
      <div className="flex items-center justify-between mb-8 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-600">All Blogs</h2>
        <button
          onClick={() => navigate('/createblog')}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Create Your Own Blog
        </button>
      </div>

      {/* Blogs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {loading ? (
          <p className="col-span-full text-center text-gray-600">Loading blogs...</p>
        ) : blogs.length === 0 ? (
          <p className="col-span-full text-center text-gray-600">No blogs found.</p>
        ) : (
          blogs.map((blog) => (
            <div key={blog._id} className="bg-white shadow rounded-lg p-6 border border-blue-100">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">{blog.title}</h3>
              <p className="text-gray-700 mb-3">{blog.content.slice(0, 100)}...</p>
              <div className="text-sm text-gray-500">
                <span>Author: {blog.author}</span><br />
                {blog.category && <span>Category: {blog.category}</span>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GetBlog;
