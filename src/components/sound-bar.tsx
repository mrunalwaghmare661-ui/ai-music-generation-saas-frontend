"use client";

import React from "react";
import { usePlayerStore } from "~/stores/use-player-store";

export default function SoundBar() {
  const isPlaying = usePlayerStore((state) => state.isPlaying);

  return (
    <div className="flex items-end gap-[3px] h-6">
      <div
        className="w-[3px] bg-green-400 rounded"
        style={{
          height: isPlaying ? "100%" : "20%",
          transition: "0.2s",
        }}
      />
      <div
        className="w-[3px] bg-green-400 rounded"
        style={{
          height: isPlaying ? "70%" : "30%",
          transition: "0.2s",
        }}
      />
      <div
        className="w-[3px] bg-green-400 rounded"
        style={{
          height: isPlaying ? "90%" : "40%",
          transition: "0.2s",
        }}
      />
      <div
        className="w-[3px] bg-green-400 rounded"
        style={{
          height: isPlaying ? "60%" : "20%",
          transition: "0.2s",
        }}
      />
    </div>
  );
}
