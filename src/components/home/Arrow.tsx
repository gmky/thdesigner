// Mũi tên mảnh màu cam dùng chung (xuống / trái / phải)
function Arrow({ dir }: { dir: "down" | "left" | "right" }) {
  if (dir === "down")
    return (
      <svg width="20" height="40" viewBox="0 0 20 40" fill="none" aria-hidden="true">
        <path d="M10 0v38M3 31l7 7 7-7" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  return (
    <svg
      width="40"
      height="20"
      viewBox="0 0 40 20"
      fill="none"
      aria-hidden="true"
      style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M0 10h38M31 3l7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default Arrow;
