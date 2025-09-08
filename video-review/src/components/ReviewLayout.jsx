import React, { useRef, useState } from "react";
import VideoSection from "./VideoSection";
import ControlsBar from "./ControlsBar";
import CommentsPanel from "./CommentsPanel";
import VideoHeader from "./VideoHeader";

export default function ReviewLayout() {
  const videoRef = useRef(null);
  const [comments, setComments] = useState([
    { id: 1, author: "Pixel Samy", text: "Nice framing!", timeSec: 0 },
    { id: 2, author: "Pixel Samy", text: "Good edit here", timeSec: 5 },
    { id: 3, author: "Reviewer", text: "Lighting note", timeSec: 10 },
    { id: 4, author: "User", text: "Audio is low", timeSec: 15 },
    { id: 5, author: "User", text: "Audio is high", timeSec: 16 },
    { id: 6, author: "User", text: "Audio is good", timeSec: 17 },
  ]);

  function addComment(text) {
    if (!text.trim()) return;
    const timeSec = Math.floor(videoRef.current?.currentTime || 0);
    const c = { id: Date.now(), author: "You", text: text.trim(), timeSec };
    setComments((s) => [c, ...s]);
  }

  function seekTo(sec) {
    if (!videoRef.current) return;
    videoRef.current.currentTime = sec;
    videoRef.current.play();
  }

  return (
    <div className="min-h-screen p-6 bg-gray-900 text-gray-100">
      <div className="max-w-7xl mx-auto bg-gray-800 rounded-2xl p-4 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-4">
        {/* Left column (green area + red area stacked) */}
        <div className="flex flex-col gap-4">
            <VideoHeader/>
          <VideoSection videoRef={videoRef} />
          <ControlsBar videoRef={videoRef} markers={comments} onAdd={addComment} />
        </div>

        {/* Right column (blue area) */}
        <CommentsPanel comments={comments} onSeek={seekTo} />
      </div>
    </div>
  );
}
