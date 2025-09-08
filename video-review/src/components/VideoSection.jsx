
import React, { useState } from "react";
import { FaEllipsisV } from "react-icons/fa";
import Timeline from "./Timeline";

export default function VideoSection({ videoRef }) {
  const [filter, setFilter] = useState("All");

  return (
    <section className="rounded-lg bg-black p-3">
      {/* top header with dropdown */}
      

      {/* video area */}
      <div className="relative rounded overflow-hidden">
        <video
          ref={videoRef}
          className="w-full h-[420px] object-cover bg-black"
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          controls={false}
        />
      </div>

    </section>
  );
}
