export default function WaveSeparator({ color = "#FFFDF7", flip = false }: { color?: string; flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}>
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="w-full h-[60px] md:h-[80px]"
      >
        <path
          d="M0,40 C150,80 350,0 500,40 C650,80 850,0 1000,40 C1100,60 1150,50 1200,40 L1200,120 L0,120 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
