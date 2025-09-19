// "use client";

// import { useEffect, useRef, useState } from "react";

// const TOTAL_FRAMES = 40;
// const FRAME_PATH = (i: number) =>
//   `/frames/frame_${String(i).padStart(4, "0")}.png`;

// export default function MouseAnimation() {
//   const [frame, setFrame] = useState(1);
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const imagesRef = useRef<HTMLImageElement[]>([]);

//   // Preload
//   useEffect(() => {
//     const imgs: HTMLImageElement[] = [];
//     for (let i = 1; i <= TOTAL_FRAMES; i++) {
//       const img = new Image();
//       img.src = FRAME_PATH(i);
//       imgs.push(img);
//     }
//     imagesRef.current = imgs;
//   }, []);

//   // Map mouse X to frame
//   useEffect(() => {
//     const onMove = (e: MouseEvent) => {
//       const progress = e.clientX / window.innerWidth;
//       const index = Math.min(
//         TOTAL_FRAMES - 1,
//         Math.floor(progress * TOTAL_FRAMES)
//       );
//       setFrame(index + 1);
//     };
//     window.addEventListener("mousemove", onMove);
//     return () => window.removeEventListener("mousemove", onMove);
//   }, []);

//   // Draw frame
//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas?.getContext("2d");
//     const img = imagesRef.current[frame - 1];
//     if (!ctx || !img) return;
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//     ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
//   }, [frame]);

//   return (
//     <canvas
//       ref={canvasRef}
//       width={800}
//       height={500}
//       style={{ width: "100%", height: "100%" }}
//     />
//   );
// }
"use client";

import { useEffect, useRef } from "react";

const TOTAL_FRAMES = 40;
const FRAME_PATH = (i: number) =>
  `/frames/frame_${String(i).padStart(4, "0")}.png`;

export default function MouseAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetFrame = useRef(1);
  const currentFrame = useRef(1);

  // Preload
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      imgs.push(img);
    }
    imagesRef.current = imgs;
  }, []);

  // Mouse move → set target frame
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const progress = e.clientX / window.innerWidth;
      const index = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * TOTAL_FRAMES)
      );
      targetFrame.current = index + 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const render = () => {
      if (currentFrame.current !== targetFrame.current) {
        // Ease toward target (0.2 controls smoothness)
        currentFrame.current +=
          (targetFrame.current - currentFrame.current) * 0.2;

        const img =
          imagesRef.current[Math.round(currentFrame.current) - 1];
        if (img) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
      }
      requestAnimationFrame(render);
    };
    render();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={500}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
