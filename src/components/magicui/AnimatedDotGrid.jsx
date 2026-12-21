import { useId } from "react";
import "./magicui.css";

function AnimatedDotGrid() {
  const patternId = useId();

  return (
    <div className="mui-dot-grid" aria-hidden="true">
      <svg width="100%" height="100%">
        <defs>
          <pattern
            id={patternId}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
            x="0"
            y="0"
          >
            <circle cx="1.5" cy="1.5" r="1.15" fill="var(--dot-grid)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

export default AnimatedDotGrid;
