import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import EmojiPicker from 'emoji-picker-react';

const CreateBlog = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const navigate = useNavigate();

  const handleEmojiClick = (emojiData) => {
    setContent(prev => prev + emojiData.emoji);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/blogs/createblog', {
        title,
        content,
        category,
        author
      });
      alert('Blog created successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert('Failed to create blog');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-white flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-xl">
        <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">Create a New Blog</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Title */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Title</label>
            <select
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded"
              required
            >
              <option value="" disabled>Select a title</option>
              <option value="FOOD">FOOD</option>
              <option value="MOTIVATION">MOTIVATION</option>
              <option value="TRAVEL">TRAVEL</option>
            </select>
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded"
              required
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded h-40"
              required
            />
            <button
              type="button"
              onClick={() => setShowEmoji(!showEmoji)}
              className="mt-2 text-blue-500 hover:underline text-sm"
            >
              {showEmoji ? 'Hide Emoji Picker 😶' : 'Add Emoji 😊'}
            </button>

            {showEmoji && (
              <div className="mt-2">
                <EmojiPicker onEmojiClick={handleEmojiClick} />
              </div>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 px-4 py-2 rounded"
            />
          </div>

          {/* Submit */}
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
            Publish Blog
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
