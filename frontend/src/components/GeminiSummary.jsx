import React, { useState } from "react";
import { GoogleGenAI } from "@google/genai";

/* Flatten comments for prompt */
const flattenComments = (comments, depth = 0) => {
  let text = "";

  comments.forEach((c) => {
    text += `${"-".repeat(depth)} User says: ${c.content}\n`;

    if (c.children) {
      text += flattenComments(c.children, depth + 1);
    }
  });

  return text;
};

const GeminiSummary = ({ comments, postContent }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSummarize = async () => {
    if (!import.meta.env.VITE_API_KEY) {
      setError("API key missing.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_API_KEY,
      });

      const discussionText = flattenComments(comments);

      const prompt = `
        You are a community manager summarizing a thread.

        Original Post: "${postContent}"

        Discussion:
        ${discussionText}

        Provide a concise 2-sentence summary.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt,
      });

      setSummary(
        response.text || "Could not generate summary."
      );
    } catch (err) {
      console.error(err);
      setError("Summary generation failed.");
    } finally {
      setLoading(false);
    }
  };

  if (!comments || comments.length === 0) return null;

  return (
    <div className="mt-4 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-indigo-900 flex items-center gap-2">
          ✨ AI Summary
        </h4>

        {!summary && !loading && (
          <button
            onClick={handleSummarize}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium hover:underline"
          >
            Generate Summary
          </button>
        )}
      </div>

      {loading && (
        <div className="animate-pulse space-y-2">
          <div className="h-2 bg-indigo-200 rounded w-3/4"></div>
          <div className="h-2 bg-indigo-200 rounded w-1/2"></div>
        </div>
      )}

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}

      {summary && (
        <p className="text-sm text-indigo-800 leading-relaxed">
          {summary}
        </p>
      )}
    </div>
  );
};

export default GeminiSummary;
