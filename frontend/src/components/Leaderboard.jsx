import React from "react";
import { usePlayto } from "../hooks/usePlaytoStore";

const Leaderboard = () => {
  const { state } = usePlayto();

  if (!state) return null;

  const sorted = [...state.posts]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 5);

  return (
    <div className="bg-white border rounded-xl p-5 shadow-sm">
      <h2 className="font-bold mb-3">🏆 Top Posts</h2>

      {sorted.map((p, i) => (
        <div key={p.id} className="flex justify-between mb-2">
          <span>
            #{i + 1} @{p.username}
          </span>
          <span>❤️ {p.likes}</span>
        </div>
      ))}
    </div>
  );
};

export default Leaderboard;
