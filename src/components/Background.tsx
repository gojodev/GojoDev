import { useEffect, useRef } from "react";

// fixed, non-interactive backdrop: aurora blobs, masked grid, film grain and a soft cursor glow
const Background = () => {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        glow.current?.style.setProperty("--gx", `${e.clientX}px`);
        glow.current?.style.setProperty("--gy", `${e.clientY}px`);
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="aurora-blob blob-a" />
      <div className="aurora-blob blob-b" />
      <div className="bg-grid absolute inset-0" />
      <div ref={glow} className="cursor-glow absolute inset-0" />
      <div className="noise absolute inset-0" />
    </div>
  );
};

export default Background;
