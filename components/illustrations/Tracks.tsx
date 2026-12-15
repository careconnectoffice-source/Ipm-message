import { Cloud, Heart, Ink, Leaf, Shape, Sparkle, Ground, circle } from "./parts";

const FOOT = "M0 0 C-4 0 -5 -7 0 -10 C5 -7 4 0 0 0Z";

/** ₹3 a day: footprints leading to a coin, a heart-shaped sprout growing from it. */
export default function Tracks() {
  return (
    <svg viewBox="0 0 320 260" fill="none">
      <Ground y={222} />
      {/* footprints: the tracks we leave */}
      {[[34, 216, 72], [54, 208, 66], [76, 215, 72], [98, 207, 66]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(0.9)`}>
          <Shape d={FOOT} fill="teal" sw={1.6} />
        </g>
      ))}
      {/* coin with a rupee sign */}
      <Shape fill="yellow" d={circle(178, 187, 34)} />
      <Ink d={circle(178, 187, 25)} sw={1.6} />
      <Ink d="M169 176 L188 176 M169 183 L188 183 M173 176 C186 176 186 192 173 192 L187 204" sw={2} />
      {/* the sprout: stem, two leaves, a heart */}
      <g data-idle="sway" data-origin="50% 100%">
        <Ink d="M178 153 C176 138 180 122 178 104" sw={2.2} />
        <Leaf x={178} y={136} rot={-58} s={0.95} />
        <Leaf x={178} y={124} rot={56} s={0.85} />
        <Heart x={178} y={94} s={1.2} hue="coral" idle="twinkle" />
      </g>
      {/* a small stack of coins */}
      {[214, 206, 198].map((y) => (
        <Shape key={y} fill="yellow" d={`M226 ${y} C226 ${y - 6} 258 ${y - 6} 258 ${y} C258 ${y + 6} 226 ${y + 6} 226 ${y} Z`} />
      ))}
      <Cloud x={46} y={50} />
      <Sparkle x={124} y={110} s={0.8} />
      <Sparkle x={262} y={124} s={0.6} />
    </svg>
  );
}
