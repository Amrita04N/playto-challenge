import React, { useState } from "react";
import { PlaytoProvider, usePlayto } from "./hooks/usePlaytoStore";
import PostCard from "./components/PostCard";
import Leaderboard from "./components/Leaderboard";

const FeedContent = () => {
  const { state, loading, createPost } = usePlayto();
  const [content, setContent] = useState("");

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Loading feed...
      </div>
    );
  }

  const handlePost = () => {
    if (!content.trim()) return;
    createPost(content);
    setContent("");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-3 gap-6">
      
      {/* Feed */}
      <div className="col-span-2 space-y-6">
        <h1 className="text-2xl font-bold">Community Feed</h1>

        {/* Create Post */}
        <div className="bg-white p-4 rounded shadow">
          <textarea
            className="border w-full p-2 mb-2"
            placeholder="Write something..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            onClick={handlePost}
            disabled={!content.trim()}
            className="bg-blue-500 disabled:bg-gray-300 text-white px-4 py-2 rounded"
          >
            Post
          </button>
        </div>

        {/* Posts */}
        {state.posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            author={{
              username: post.username,
              avatarUrl: "https://i.pravatar.cc/100"
            }}
            comments={post.comments || []}
          />
        ))}
      </div>

      {/* Leaderboard */}
      <Leaderboard />
    </div>
  );
};

const App = () => {
  return (
    <PlaytoProvider>
      <FeedContent />
    </PlaytoProvider>
  );
};

export default App;
