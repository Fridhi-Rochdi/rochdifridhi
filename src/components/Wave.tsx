type WaveProps = {
  /** Colour of the band the wave flows into (bottom part). */
  fill: string;
  /** Colour of the band above the wave. */
  background: string;
  flip?: boolean;
};

export function Wave({ fill, background, flip = false }: WaveProps) {
  return (
    <svg
      className="wave"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ background, transform: flip ? "scaleY(-1)" : undefined }}
    >
      <path
        d="M0 46 C 180 92 360 92 540 58 C 720 24 900 4 1080 30 C 1260 56 1350 64 1440 48 L1440 90 L0 90 Z"
        fill={fill}
      />
    </svg>
  );
}
