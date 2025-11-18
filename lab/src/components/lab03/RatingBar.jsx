import React from "react";

export default function RatingBar({
  rate = 0,
  max = 10,
  size = 18,
  colorFilled = "#f5c518",
  colorEmpty = "#d1d5db",
  className = "",
  onChange,
  allowClear = true, // клік по тій самій зірці = 0
}) {
  const value = Math.max(0, Math.min(max, Number(rate) || 0));

  const handleClick = (i) => {
    if (!onChange) return;
    const next = i + 1;
    if (allowClear && next === value) {
      onChange(0);
    } else {
      onChange(next);
    }
  };

  return (
    <div
      className={`d-inline-flex align-items-center gap-1 ${className}`}
      role="img"
      aria-label={`Rating: ${value}/${max}`}
    >
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < value;
        return (
          <span
            key={i}
            onClick={() => handleClick(i)}
            style={{
              fontSize: size,
              lineHeight: 1,
              cursor: onChange ? "pointer" : "default",
              color: filled ? colorFilled : colorEmpty,
              userSelect: "none",
            }}
            aria-hidden="true"
          >
            {filled ? "★" : "☆"}
          </span>
        );
      })}
    </div>
  );
}
