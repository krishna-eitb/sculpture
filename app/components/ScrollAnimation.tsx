// "use client";

// import { useEffect, useRef, useState } from "react";

// const TOTAL_FRAMES = 40;
// const FRAME_PATH = (i: number) =>
//   `/frames/frame_${String(i).padStart(4, "0")}.png`; // adjust naming pattern

// export default function ScrollAnimation() {
//   const [frame, setFrame] = useState(1);
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const imagesRef = useRef<HTMLImageElement[]>([]);

//   // Preload all frames
//   useEffect(() => {
//     const imgs: HTMLImageElement[] = [];
//     for (let i = 1; i <= TOTAL_FRAMES; i++) {
//       const img = new Image();
//       img.src = FRAME_PATH(i);
//       imgs.push(img);
//     }
//     imagesRef.current = imgs;
//   }, []);

//   // Update frame on scroll
//   useEffect(() => {
//     const onScroll = () => {
//       const scrollTop = window.scrollY;
//       const maxScroll = document.body.scrollHeight - window.innerHeight;
//       const scrollFraction = scrollTop / maxScroll;
//       const index = Math.min(
//         TOTAL_FRAMES - 1,
//         Math.floor(scrollFraction * TOTAL_FRAMES)
//       );
//       setFrame(index + 1);
//     };
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Draw current frame on canvas
//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const ctx = canvas?.getContext("2d");
//     const img = imagesRef.current[frame - 1];
//     if (!ctx || !img) return;
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//     ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
//   }, [frame]);

//   return (
//     <div > {/* scrollable space */}
//       <canvas
//         ref={canvasRef}
//         width={800}
//         height={600}
//         style={{
//           position: "sticky",
//           top: 0,
//           width: "100%",
//           height: "100%",
//           objectFit: "contain",
//         }}
//       />
//     </div>
//   );
// }
"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 40;
const FRAME_PATH = (i: number) =>
  `/frames/frame_${String(i).padStart(4, "0")}.png`;

export default function ScrollAnimation() {
  const [frame, setFrame] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Preload all frames
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      imgs.push(img);

      // ✅ As soon as the 1st frame loads, draw it
      if (i === 1) {
        img.onload = () => {
          const canvas = canvasRef.current;
          const ctx = canvas?.getContext("2d");
          if (canvas && ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          }
        };
      }
    }
    imagesRef.current = imgs;
  }, []);

  // Update frame on scroll
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const scrollFraction = scrollTop / maxScroll;
      const index = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(scrollFraction * TOTAL_FRAMES)
      );
      setFrame(index + 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Draw current frame on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const img = imagesRef.current[frame - 1];
    if (!ctx || !img) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }, [frame]);

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
    </div>
  );
}

