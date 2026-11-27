import { useEffect, useState, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef(null);
  const isVisibleRef = useRef(false);
  const [isTextHovered, setIsTextHovered] = useState(false);

  useEffect(() => {
    const schedulePositionUpdate = (x, y) => {
      positionRef.current.x = x;
      positionRef.current.y = y;

      if (frameRef.current !== null) return;

      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        const cursor = cursorRef.current;
        if (!cursor) return;

        const { x: latestX, y: latestY } = positionRef.current;
        cursor.style.transform = `translate3d(${latestX}px, ${latestY}px, 0) translate(-50%, -50%)`;
      });
    };

    const showCursor = () => {
      if (isVisibleRef.current) return;
      isVisibleRef.current = true;
      if (cursorRef.current) cursorRef.current.style.opacity = "1";
    };

    const onMouseMove = (event) => {
      schedulePositionUpdate(event.clientX, event.clientY);
      showCursor();
    };

    const onMouseLeave = () => {
      isVisibleRef.current = false;
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };

    const onMouseEnter = (event) => {
      schedulePositionUpdate(event.clientX, event.clientY);
      showCursor();
    };

    const onMouseOver = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const isText =
        target.tagName === "P" ||
        target.tagName === "H1" ||
        target.tagName === "H2" ||
        target.tagName === "H3" ||
        target.tagName === "H4" ||
        target.tagName === "H5" ||
        target.tagName === "H6" ||
        target.tagName === "SPAN" ||
        target.tagName === "LI" ||
        target.tagName === "LABEL" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        window.getComputedStyle(target).cursor === "text";

      const isClickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        window.getComputedStyle(target).cursor === "pointer";

      setIsTextHovered(isText && !isClickable);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mouseover", onMouseOver);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, []);

  const baseSize = isTextHovered
    ? { w: "4px", h: "40px" }
    : { w: "24px", h: "24px" };
  const cursorColor = "bg-white mix-blend-difference";

  if (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return null;
  }

  return (
    <>
      <style>{`
        *, *::before, *::after {
          cursor: none !important;
        }
      `}</style>
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 z-9999 pointer-events-none rounded-full will-change-transform transition-[width,height,background-color,border-radius] duration-300 ease-out flex items-center justify-center ${cursorColor}`}
        style={{
          transform: "translate3d(0, 0, 0) translate(-50%, -50%)",
          width: baseSize.w,
          height: baseSize.h,
          borderRadius: isTextHovered ? "2px" : "50%",
          opacity: 0,
        }}
      />
    </>
  );
};

export default CustomCursor;
