import React, { useState } from "react";
import { usePlayto } from "../hooks/usePlaytoStore";

const CommentNode = ({ comment }) => {
  const { addComment } = usePlayto();

  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState("");

  const handleReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    addComment(comment.post, replyText, comment.id);
    setReplyText("");
    setReplying(false);
  };

  return (
    <div className="ml-4 mb-3">
      <p>
        <b>@{comment.username}</b> {comment.content}
      </p>

      <button
        className="text-xs text-blue-500"
        onClick={() => setReplying(!replying)}
      >
        Reply
      </button>

      {replying && (
        <form onSubmit={handleReply} className="mt-2">
          <input
            className="border p-1 rounded w-full"
            placeholder="Write reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
          />
        </form>
      )}

      {comment.children &&
        comment.children.map((child) => (
          <CommentNode key={child.id} comment={child} />
        ))}
    </div>
  );
};

export default CommentNode;
