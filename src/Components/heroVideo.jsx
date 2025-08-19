// HeroVideo.js
import React from "react";

function HeroVideo() {
  return (
    <div className="flex justify-center items-center w-full h-screen bg-black overflow-hidden">
      <video
        className="w-[65vw] h-[80vh] object-cover rounded-lg shadow-lg"
        src="/videos/founder.mp4"
        poster="/images/poster.png"
        loop
        muted
        playsInline
        controls
      />
    </div>
  );
}

export default HeroVideo;
