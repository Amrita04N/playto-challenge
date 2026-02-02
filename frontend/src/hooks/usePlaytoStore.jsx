import React, { createContext, useContext, useEffect, useState } from "react";

const PlaytoContext = createContext();

// ✅ deployed backend URL
const API_BASE = "https://playto-challenge-gmbt.onrender.com";

export const PlaytoProvider = ({ children }) => {
  const [state, setState] = useState({
    posts: [],
    currentUser: {
      username: "guest",
      avatarUrl: "https://i.pravatar.cc/100"
    }
  });

  const [loading, setLoading] = useState(true);

  /* ---------------- FETCH POSTS ---------------- */
  const refreshPosts = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/posts/`);
      const data = await res.json();

      // newest posts first
      const sortedPosts = data.sort((a, b) => b.id - a.id);

      setState(prev => ({
        ...prev,
        posts: sortedPosts
      }));
    } catch (err) {
      console.error("Fetch posts error:", err);
    }
  };

  useEffect(() => {
    const load = async () => {
      await refreshPosts();
      setLoading(false);
    };
    load();
  }, []);

  /* ---------------- CREATE POST ---------------- */
  const createPost = async content => {
    if (!content.trim()) return;

    await fetch(`${API_BASE}/api/posts/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: state.currentUser.username,
        content
      })
    });

    await refreshPosts();
  };

  /* ---------------- LIKE POST ---------------- */
  const togglePostLike = async (postId, currentLikes) => {
    try {
      await fetch(`${API_BASE}/api/posts/${postId}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          likes: currentLikes + 1
        })
      });

      await refreshPosts();
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  /* ---------------- ADD COMMENT ---------------- */
  const addComment = async (postId, content, parent = null) => {
    if (!content.trim()) return;

    await fetch(`${API_BASE}/api/comments/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        post: postId,
        content,
        parent,
        username: state.currentUser.username
      })
    });

    await refreshPosts();
  };

  /* ---------------- LEADERBOARD ---------------- */
  const leaderboard = [...state.posts]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 5);

  return (
    <PlaytoContext.Provider
      value={{
        state,
        loading,
        createPost,
        togglePostLike,
        addComment,
        leaderboard
      }}
    >
      {children}
    </PlaytoContext.Provider>
  );
};

export const usePlayto = () => useContext(PlaytoContext);
