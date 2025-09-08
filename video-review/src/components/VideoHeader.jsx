// src/components/VideoHeader.jsx
import React from "react";
import { FaArrowLeft, FaChevronDown, FaGlobeAmericas, FaShareAlt, FaEllipsisV } from "react-icons/fa";

export default function VideoHeader({
  title = "Lorem Ipsum.mp4",
  status = "No Status",
  onBack = () => window.history.back(),
}) {
  return (
    <div className="w-full bg-gray-800 rounded-lg p-3 flex items-center justify-between gap-3">
      {/* Left group */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onBack}
          aria-label="Back"
          className="p-2 rounded-md bg-gray-700 hover:bg-gray-700/80 transition-colors"
        >
          <FaArrowLeft className="text-sm text-gray-200" />
        </button>

        <div className="flex items-center gap-3 min-w-0">
          <div className="text-sm font-medium truncate text-gray-100">{title}</div>

          {/* tiny status dropdown (styled select) */}
          <div className="relative">
            <select
              defaultValue={status}
              className="appearance-none bg-gray-700 text-xs text-gray-200 px-2 py-1 rounded-md border border-gray-700 focus:outline-none"
              aria-label="Status"
            >
              <option>No Status</option>
              <option>In Review</option>
              <option>Approved</option>
              <option>Needs Edit</option>
            </select>

            {/* chevron */}
            <span className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-gray-300">
              <FaChevronDown className="text-xs" />
            </span>
          </div>
        </div>
      </div>

      {/* Right group */}
      <div className="flex items-center gap-3">
        {/* Everyone dropdown (styled as button) */}
        <div className="relative">
          <button
            className="flex items-center gap-2 bg-gray-700 text-xs text-gray-200 px-3 py-1 rounded-md hover:bg-gray-700/80 transition"
            aria-haspopup="true"
          >
            <FaGlobeAmericas className="text-[12px]" />
            <span>Everyone</span>
            <FaChevronDown className="text-[10px] text-gray-300" />
          </button>
        </div>

        {/* Share */}
        <button className="flex items-center gap-2 bg-gray-700 text-xs text-gray-200 px-3 py-1 rounded-md hover:bg-gray-700/80 transition">
          <FaShareAlt className="text-sm" />
          <span>Share</span>
        </button>

        {/* More */}
        <button
          className="p-2 rounded-md bg-gray-700 hover:bg-gray-700/80 transition"
          aria-label="More"
        >
          <FaEllipsisV className="text-gray-200 text-sm" />
        </button>
      </div>
    </div>
  );
}
