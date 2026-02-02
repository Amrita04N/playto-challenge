import React, { createContext, useContext, useEffect, useState } from "react";

const PlaytoContext = createContext();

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
      const res = await fetch("http://127.0.0.1:8000/api/posts/");
      const data = await res.json();

      // Newest posts first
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

    await fetch("http://127.0.0.1:8000/api/posts/", {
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
      await fetch(`http://127.0.0.1:8000/api/posts/${postId}/`, {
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

    await fetch("http://127.0.0.1:8000/api/comments/", {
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
