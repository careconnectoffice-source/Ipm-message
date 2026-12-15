import { PENCIL } from "./palette";

const HUES = ["teal", "coral", "yellow", "sage", "rose"] as const;

/**
 * Shared, invisible SVG definitions for every hand-drawn illustration
 * (rendered once in the layout):
 * - #ink: small turbulence displacement, so outlines wobble like a pen line
 * - #pencil: bigger wobble (shading spills past the lines) + paper grain
 * - #hatch-<hue>: diagonal coloured-pencil strokes over a pale wash
 */
export default function SketchDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        <filter id="pencil" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="6" xChannelSelector="R" yChannelSelector="G" result="shape" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" result="grain" />
          {/* alpha = 1.15 - 1.3 * noise: speckled, like pencil on paper */}
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.3 0 0 0 1.15" result="tooth" />
          <feComposite in="shape" in2="tooth" operator="in" />
        </filter>

        {HUES.map((h, i) => (
          <pattern
            key={h}
            id={`hatch-${h}`}
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${34 + i * 4})`}
          >
            <rect width="5" height="5" fill={PENCIL[h]} opacity="0.36" />
            <line x1="1.2" y1="-1" x2="1.2" y2="6" stroke={PENCIL[h]} strokeWidth="2.3" opacity="0.85" />
          </pattern>
        ))}
      </defs>
    </svg>
  );
}
