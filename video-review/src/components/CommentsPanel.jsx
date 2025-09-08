import React, { useMemo, useState } from "react";
import { FaSearch, FaFilter, FaEllipsisV, FaDownload, FaTrash, FaCheck, FaThumbsUp } from "react-icons/fa";

export default function CommentsPanel({ comments = [], onSeek = () => {} }) {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("comments");
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return comments;
    return comments.filter(
      (c) =>
        (c.text || "").toLowerCase().includes(s) ||
        (c.author || "").toLowerCase().includes(s)
    );
  }, [comments, q]);

  return (
    <aside className="rounded-lg bg-gray-900 p-3 flex flex-col h-[600px]">
      {/* tabs */}
      <div className="flex items-center gap-4 mb-3">
        <button
          onClick={() => setTab("comments")}
          className={`px-3 py-1 rounded ${tab === "comments" ? "bg-gray-800 text-white" : "text-gray-400"}`}
        >
          Comments
        </button>
        <button
          onClick={() => setTab("info")}
          className={`px-3 py-1 rounded ${tab === "info" ? "bg-gray-800 text-white" : "text-gray-400"}`}
        >
          File Information
        </button>
      </div>

      {/* search + action row */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center bg-gray-800 rounded px-2 py-2 flex-1">
          <FaSearch className="text-gray-400 mr-2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search comments"
            className="bg-transparent outline-none text-sm flex-1"
          />
        </div>

        <button title="filter" onClick={() => setFilterOpen(!filterOpen)} className="p-2 bg-gray-800 rounded">
          <FaFilter />
        </button>
        <button title="download" className="p-2 bg-gray-800 rounded">
          <FaDownload />
        </button>
      </div>

      {/* optional filter menu */}
      {filterOpen && (
        <div className="mb-3 bg-gray-800 rounded p-2 text-sm">
          <div className="flex gap-2">
            <label className="text-xs text-gray-300">Status:</label>
            <select className="bg-gray-700 rounded px-2 py-1 text-sm">
              <option>All</option>
              <option>Resolved</option>
            </select>
          </div>
        </div>
      )}

      {/* comments list */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-3">
        {filtered.map((c) => (
          // Use `group` to control hover states; reserve right column with w-20
          <div
            key={c.id}
            className="group relative bg-gray-800 border border-gray-700 rounded p-3 flex gap-3 transition-all duration-200 ease-out hover:bg-gray-700 hover:border-indigo-500 hover:shadow-lg"
          >
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-sm transition-transform duration-200 group-hover:scale-105">
              {(c.author || "U")[0]}
            </div>

            {/* Main content (flex-1) */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="text-sm font-medium truncate">{c.author}</div>
                  <div className="text-xs text-gray-400">2mo</div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-xs text-gray-400">{formatSec(c.timeSec)}</div>
                  <button
                    title="more"
                    className="p-1 rounded hover:bg-gray-700 transition-colors"
                    aria-label="more"
                  >
                    <FaEllipsisV className="text-gray-400 group-hover:text-white" />
                  </button>
                </div>
              </div>

              <div className="mt-1 text-sm text-gray-200 break-words">{c.text}</div>

              <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
                <button
                  onClick={() => onSeek(c.timeSec)}
                  className="hover:underline transition-colors"
                >
                  Jump to
                </button>
                <button className="hover:underline transition-colors">Reply</button>
                <div className="text-green-400 text-xs">●</div>
              </div>
            </div>

            {/* Right reserved column (keeps empty area). On hover, icons fade in inside this column. */}
            <div className="w-20 flex-shrink-0 flex items-start justify-end">
              <div className="flex flex-col items-end gap-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                <button
                  title="like"
                  className="p-2 bg-gray-800 rounded hover:bg-gray-700 transition-colors"
                >
                  <FaThumbsUp className="text-gray-300" />
                </button>
                <button
                  title="resolve"
                  className="p-2 bg-gray-800 rounded hover:bg-gray-700 transition-colors"
                >
                  <FaCheck className="text-green-400" />
                </button>
                <button
                  title="delete"
                  className="p-2 bg-gray-800 rounded hover:bg-red-700 transition-colors"
                >
                  <FaTrash className="text-gray-300" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 text-xs text-gray-400">Showing {filtered.length} comments</div>
    </aside>
  );
}

function formatSec(s = 0) {
  const m = Math.floor(s / 60),
    sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
