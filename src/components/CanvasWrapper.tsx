"use client";

import dynamic from "next/dynamic";

const Canvas3DNoSSR = dynamic(() => import("./Canvas3D").then((mod) => mod.Canvas3D), {
  ssr: false,
});

export function CanvasWrapper() {
  return <Canvas3DNoSSR />;
}
