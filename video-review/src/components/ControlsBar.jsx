
// import React, { useState, useEffect } from "react";
// import { FaPlay, FaPause } from "react-icons/fa";
// import Timeline from "./Timeline";

// export default function ControlsBar({ videoRef, markers = [], onAdd }) {
//   const [playing, setPlaying] = useState(false);
//   const [text, setText] = useState("");

//   useEffect(() => {
//     const v = videoRef.current;
//     if (!v) return;
//     const onPlay = () => setPlaying(true);
//     const onPause = () => setPlaying(false);
//     v.addEventListener("play", onPlay);
//     v.addEventListener("pause", onPause);
//     return () => {
//       v.removeEventListener("play", onPlay);
//       v.removeEventListener("pause", onPause);
//     };
//   }, [videoRef]);

//   function togglePlay() {
//     const v = videoRef.current;
//     if (!v) return;
//     if (v.paused) v.play();
//     else v.pause();
//   }

//   function submit(e) {
//     e.preventDefault();
//     onAdd?.(text);
//     setText("");
//   }

//   const current = Math.floor(videoRef.current?.currentTime || 0);
//   const duration = Math.max(5, Math.floor(videoRef.current?.duration || 5));

//   const format = (s) => {
//     const m = Math.floor(s / 60), sec = s % 60;
//     return `${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
//   };

//   return (
//     <div className="rounded-lg bg-gray-800 p-3 flex flex-col">
//       {/* controls */}
//       <div className="flex items-center justify-between gap-4">
//         <div className="flex items-center gap-3">
//           <button onClick={togglePlay} className="p-2 bg-gray-700 rounded">
//             {playing ? <FaPause /> : <FaPlay />}
//           </button>
//           <div className="text-xs">{format(current)} / {format(duration)}</div>
//         </div>

//         <div className="text-xs text-gray-400">1080p • 🔊</div>
//       </div>

//       {/* interactive timeline (replaces static progress block) */}
//       <div className="mt-3">
//         <Timeline videoRef={videoRef} markers={markers} className="px-2" />
//       </div>

//       {/* comment input */}
//       <form onSubmit={submit} className="mt-3 flex items-center gap-3">
//         <div className="flex items-center gap-3 w-full">
//           <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-sm">Y</div>
//           <input
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             placeholder="Leave your comments..."
//             className="flex-1 bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none"
//           />
//           <button className="px-3 py-2 bg-indigo-600 rounded">Send</button>
//         </div>
//       </form>
//     </div>
//   );
// }
// src/components/ControlsBar.jsx
import React, { useState, useEffect } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import Timeline from "./Timeline";

export default function ControlsBar({ videoRef, markers = [], onAdd }) {
  const [playing, setPlaying] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, [videoRef]);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  }

  function submit(e) {
    e.preventDefault();
    onAdd?.(text);
    setText("");
  }

  const current = Math.floor(videoRef.current?.currentTime || 0);
  const duration = Math.max(5, Math.floor(videoRef.current?.duration || 5));

  const format = (s) => {
    const m = Math.floor(s / 60), sec = s % 60;
    return `${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
  };

  return (
    <div className="rounded-lg bg-gray-800 p-3 flex flex-col">
      {/* controls row */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button onClick={togglePlay} className="p-2 bg-gray-700 rounded">
            {playing ? <FaPause /> : <FaPlay />}
          </button>
          <div className="text-xs">{format(current)} / {format(duration)}</div>
        </div>

        <div className="text-xs text-gray-400">1080p • 🔊</div>
      </div>

      {/* interactive timeline */}
      <div className="mt-3">
        <Timeline videoRef={videoRef} markers={markers} className="px-2" />
      </div>

      {/* comment input */}
      <form onSubmit={submit} className="mt-3 flex items-center gap-3">
        <div className="flex items-center gap-3 w-full">
          <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center text-sm">Y</div>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Leave your comments..."
            className="flex-1 bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none"
          />
          <button className="px-3 py-2 bg-indigo-600 rounded">Send</button>
        </div>
      </form>
    </div>
  );
}
