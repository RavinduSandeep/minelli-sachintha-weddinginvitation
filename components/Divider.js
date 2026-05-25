"use client";

// Ornamental divider with center motif (diamond + sparkle).
export default function Divider({ icon = "diamond" }) {
  return (
    <div
      className="flex items-center justify-center gap-3 w-full max-w-md mx-auto my-6"
      aria-hidden="true"
    >
      <span className="flex-1 divider-line" />
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        className="text-gold-400"
      >
        {icon === "heart" ? (
          <path
            d="M16 26s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z"
            fill="currentColor"
            opacity="0.85"
          />
        ) : (
          <>
            <path
              d="M16 4l4 12-4 12-4-12 4-12z"
              fill="currentColor"
              opacity="0.85"
            />
            <circle cx="16" cy="16" r="1.5" fill="#fff" />
          </>
        )}
      </svg>
      <span className="flex-1 divider-line" />
    </div>
  );
}
