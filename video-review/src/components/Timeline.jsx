// // src/components/Timeline.jsx
// import React, { useEffect, useRef, useState } from "react";

// /**
//  * Timeline
//  * props:
//  *  - videoRef: ref to the <video> element (required)
//  *  - markers: [{ id, timeSec, label, text }] optional (we use comments as markers)
//  *  - className: extra classes
//  */
// export default function Timeline({ videoRef, markers = [], className = "" }) {
//   const barRef = useRef(null);
//   const [progress, setProgress] = useState(0); // percent 0..100
//   const draggingRef = useRef(false);
//   const moveHandlerRef = useRef(null);
//   const upHandlerRef = useRef(null);

//   // update progress with video timeupdate
//   useEffect(() => {
//     const v = videoRef?.current;
//     if (!v) return;
//     const onTime = () => {
//       if (!draggingRef.current) {
//         const pct = (v.currentTime / (v.duration || 1)) * 100;
//         setProgress(Number.isFinite(pct) ? pct : 0);
//       }
//     };
//     v.addEventListener("timeupdate", onTime);
//     v.addEventListener("loadedmetadata", onTime);
//     onTime();
//     return () => {
//       v.removeEventListener("timeupdate", onTime);
//       v.removeEventListener("loadedmetadata", onTime);
//     };
//   }, [videoRef]);

//   function seekByClientX(clientX) {
//     const el = barRef.current;
//     const v = videoRef.current;
//     if (!el || !v || !v.duration) return;
//     const rect = el.getBoundingClientRect();
//     const x = Math.min(Math.max(0, clientX - rect.left), rect.width);
//     const pct = x / rect.width;
//     v.currentTime = pct * v.duration;
//     setProgress(pct * 100);
//   }

//   function onPointerDown(e) {
//     // start dragging
//     draggingRef.current = true;

//     // pointermove
//     moveHandlerRef.current = (ev) => {
//       if (!draggingRef.current) return;
//       seekByClientX(ev.clientX);
//     };
//     upHandlerRef.current = () => {
//       draggingRef.current = false;
//       document.removeEventListener("pointermove", moveHandlerRef.current);
//       document.removeEventListener("pointerup", upHandlerRef.current);
//     };

//     document.addEventListener("pointermove", moveHandlerRef.current);
//     document.addEventListener("pointerup", upHandlerRef.current);

//     // immediate seek where clicked
//     seekByClientX(e.clientX);
//   }

//   function onClick(e) {
//     // single click to seek
//     seekByClientX(e.clientX);
//   }

//   return (
//     <div className={`w-full ${className}`}>
//       <div
//         ref={barRef}
//         onPointerDown={onPointerDown}
//         onClick={onClick}
//         className="relative h-3 bg-gray-700 rounded overflow-hidden cursor-pointer"
//         role="slider"
//         aria-valuemin={0}
//         aria-valuemax={100}
//         aria-valuenow={Math.round(progress)}
//       >
//         {/* filled progress */}
//         <div
//           className="absolute left-0 top-0 h-full bg-indigo-500"
//           style={{ width: `${progress}%` }}
//         />

//         {/* knob */}
//         <div
//           className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white bg-pink-500 shadow"
//           style={{ left: `${progress}%`, transform: `translate(-50%, -50%)` }}
//         />

//         {/* markers */}
//         {markers.map((m) => {
//           const duration = videoRef?.current?.duration || 1;
//           const leftPct = Math.min(100, Math.max(0, (m.timeSec / duration) * 100));
//           return (
//             <div
//               key={m.id}
//               title={m.label || m.text || `${m.timeSec}s`}
//               onClick={(ev) => {
//                 ev.stopPropagation();
//                 if (videoRef.current && videoRef.current.duration) {
//                   videoRef.current.currentTime = m.timeSec;
//                 }
//               }}
//               className="absolute -top-2 w-3 h-3 rounded-full border-2 border-white bg-pink-500 cursor-pointer"
//               style={{ left: `${leftPct}%`, transform: "translateX(-50%)" }}
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }
// src/components/Timeline.jsx
import React, { useEffect, useRef, useState } from "react";

/**
 * Timeline props:
 *  - videoRef: React ref to the <video> element (required)
 *  - markers: [{ id, timeSec, label }] optional
 *  - className: extra tailwind classes
 */
export default function Timeline({ videoRef, markers = [], className = "" }) {
  const barRef = useRef(null);
  const [progress, setProgress] = useState(0); // percent 0..100
  const draggingRef = useRef(false);
  const moveHandlerRef = useRef(null);
  const upHandlerRef = useRef(null);

  // Listen for video time updates so the timeline moves
  useEffect(() => {
    const v = videoRef?.current;
    if (!v) return;
    const onTime = () => {
      if (!draggingRef.current) {
        const pct = (v.currentTime / (v.duration || 1)) * 100;
        setProgress(Number.isFinite(pct) ? pct : 0);
      }
    };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onTime);
    onTime();
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onTime);
    };
  }, [videoRef]);

  function seekByClientX(clientX) {
    const el = barRef.current;
    const v = videoRef.current;
    if (!el || !v || !v.duration) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max(0, clientX - rect.left), rect.width);
    const pct = x / rect.width;
    v.currentTime = pct * v.duration;
    setProgress(pct * 100);
  }

  function onPointerDown(e) {
    draggingRef.current = true;

    moveHandlerRef.current = (ev) => {
      if (!draggingRef.current) return;
      seekByClientX(ev.clientX);
    };
    upHandlerRef.current = () => {
      draggingRef.current = false;
      document.removeEventListener("pointermove", moveHandlerRef.current);
      document.removeEventListener("pointerup", upHandlerRef.current);
    };

    document.addEventListener("pointermove", moveHandlerRef.current);
    document.addEventListener("pointerup", upHandlerRef.current);

    // initial seek when pointer down
    seekByClientX(e.clientX);
  }

  function onClick(e) {
    seekByClientX(e.clientX);
  }

  return (
    <div className={`w-full ${className}`}>
      <div
        ref={barRef}
        onPointerDown={onPointerDown}
        onClick={onClick}
        className="relative h-3 bg-gray-700 rounded overflow-hidden cursor-pointer"
        role="slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        {/* filled progress */}
        <div
          className="absolute left-0 top-0 h-full bg-indigo-500"
          style={{ width: `${progress}%` }}
        />

        {/* knob */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white bg-pink-500 shadow"
          style={{ left: `${progress}%`, transform: `translate(-50%, -50%)` }}
        />

        {/* markers */}
        {markers.map((m) => {
          const duration = videoRef?.current?.duration || 1;
          const leftPct = Math.min(100, Math.max(0, (m.timeSec / duration) * 100));
          return (
            <div
              key={m.id}
              title={m.label || m.text || `${m.timeSec}s`}
              onClick={(ev) => {
                ev.stopPropagation();
                if (videoRef.current && videoRef.current.duration) {
                  videoRef.current.currentTime = m.timeSec;
                }
              }}
              className="absolute -top-2 w-3 h-3 rounded-full border-2 border-white bg-pink-500 cursor-pointer"
              style={{ left: `${leftPct}%`, transform: "translateX(-50%)" }}
            />
          );
        })}
      </div>
    </div>
  );
}
