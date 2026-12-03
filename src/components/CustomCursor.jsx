import { useEffect, useRef } from "react";

const TEXT_TARGETS =
  "p, h1, h2, h3, h4, h5, h6, span, li, label, input, textarea, .cursor-text";
const CLICKABLE_TARGETS = "a, button, [role='button'], .cursor-pointer";

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.CSS?.supports("mix-blend-mode", "difference"))
      return;

    const root = document.documentElement;
    const options = { capture: true, passive: true };
    let visible = false;

    const updateShape = (target) => {
      const isText =
        target instanceof Element &&
        target.closest(TEXT_TARGETS) !== null &&
        target.closest(CLICKABLE_TARGETS) === null;

      cursor.toggleAttribute("data-text", isText);
    };

    const moveCursor = (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;

      if (!visible) {
        updateShape(event.target);
        visible = true;
        root.setAttribute("data-custom-cursor", "");
      }
    };

    const hideCursor = () => {
      if (!visible) return;
      visible = false;
      root.removeAttribute("data-custom-cursor");
    };

    const onPointerMove = (event) => {
      if (event.pointerType === "mouse") moveCursor(event);
    };

    const onPointerOver = (event) => {
      if (event.pointerType !== "mouse") return;

      if (visible) updateShape(event.target);
      else moveCursor(event);
    };

    const onPointerDown = (event) => {
      if (event.pointerType !== "mouse") hideCursor();
    };

    const onVisibilityChange = () => {
      if (document.hidden) hideCursor();
    };

    window.addEventListener("pointermove", onPointerMove, options);
    window.addEventListener("pointerover", onPointerOver, options);
    window.addEventListener("pointerdown", onPointerDown, options);
    root.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.removeEventListener("pointermove", onPointerMove, options);
      window.removeEventListener("pointerover", onPointerOver, options);
      window.removeEventListener("pointerdown", onPointerDown, options);
      root.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      hideCursor();
    };
  }, []);

  return (
    <div ref={cursorRef} className='custom-cursor' aria-hidden='true'>
      <div className='custom-cursor__shape' />
    </div>
  );
};

export default CustomCursor;
