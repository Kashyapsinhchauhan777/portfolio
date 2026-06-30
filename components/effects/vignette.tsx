export default function Vignette() {
  return (
    <div
      className="
        pointer-events-none
        absolute
        inset-0
      "
      style={{
        background:
          "radial-gradient(circle at center, transparent 20%, rgba(0,0,0,0.75) 100%)",
      }}
    />
  );
}