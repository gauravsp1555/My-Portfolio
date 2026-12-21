import { useRef } from "react";
import "./magicui.css";

function MagicCard({ className = "", children, ...rest }) {
  const cardRef = useRef(null);

  const handlePointerMove = (event) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <article
      ref={cardRef}
      className={`mui-magic-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      {...rest}
    >
      {children}
    </article>
  );
}

export default MagicCard;
