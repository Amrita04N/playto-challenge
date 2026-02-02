import React, { useState } from "react";
import { usePlayto } from "../hooks/usePlaytoStore";
import CommentNode from "./CommentNode";

const PostCard = ({ post }) => {
  const { togglePostLike, addComment, state } = usePlayto();

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    addComment(post.id, commentText);
    setCommentText("");
    setShowComments(true);
  };

  return (
    <div className="bg-white border rounded-xl shadow mb-4">
      <div className="p-5">
        <h3 className="font-bold">@{post.username}</h3>

        <p className="my-2">{post.content}</p>

        <div className="flex gap-6 text-sm text-gray-600">
          <button onClick={() => togglePostLike(post.id, post.likes)}>
  ❤️ {post.likes}
</button>

          <button onClick={() => setShowComments(!showComments)}>
            💬 {post.comments.length} Comments
          </button>
        </div>
      </div>

      {showComments && (
        <div className="bg-gray-50 p-4 border-t">
          <form onSubmit={handleCommentSubmit} className="flex gap-2 mb-4">
            <img
              src={state.currentUser.avatarUrl}
              className="w-8 h-8 rounded-full"
            />

            <input
              className="flex-1 border p-2 rounded"
              placeholder="Add comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
          </form>

          {post.comments.map((c) => (
            <CommentNode key={c.id} comment={c} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostCard;
