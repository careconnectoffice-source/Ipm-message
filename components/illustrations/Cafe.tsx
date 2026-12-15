import { Heart, Ink, Leaf, Shape, Sparkle } from "./parts";

/** Death Café: two cups of chai side by side, their steam meeting in a small heart. */
export default function Cafe() {
  return (
    <svg viewBox="0 0 320 260" fill="none">
      {/* table */}
      <Shape fill="sage" d="M38 198 L282 196 L284 206 L36 208 Z" />
      <Ink d="M60 208 L56 240 M262 206 L266 240" />
      {/* left cup */}
      <Ink d="M78 198 C80 190 150 190 152 198" />
      <Shape fill="coral" d="M92 142 L140 142 L134 194 L98 194 Z" />
      <Shape fill="yellow" d="M92 142 C92 136 140 136 140 142 C140 148 92 148 92 142 Z" />
      <Ink d="M93 154 C79 154 79 178 97 178" />
      {/* right cup */}
      <Ink d="M170 198 C172 190 240 190 242 198" />
      <Shape fill="teal" d="M184 146 L228 146 L222 194 L190 194 Z" />
      <Shape fill="yellow" d="M184 146 C184 140 228 140 228 146 C228 152 184 152 184 146 Z" />
      <Ink d="M227 158 C241 158 241 180 223 180" />
      {/* steam rising and meeting */}
      <g data-idle="steam">
        <Ink d="M108 130 C102 120 114 114 108 102 C104 94 118 86 140 82" stroke="#8f99a3" sw={1.6} />
        <Ink d="M124 130 C118 120 130 114 124 104" stroke="#8f99a3" sw={1.6} />
      </g>
      <g data-idle="steam">
        <Ink d="M212 134 C218 124 206 118 212 106 C216 98 202 88 180 82" stroke="#8f99a3" sw={1.6} />
        <Ink d="M197 134 C203 124 191 118 197 108" stroke="#8f99a3" sw={1.6} />
      </g>
      <Heart x={160} y={70} s={0.95} hue="rose" />
      {/* a small sprig on the table */}
      <Ink d="M160 196 C162 184 166 178 172 172" sw={1.6} />
      <Leaf x={164} y={186} rot={-50} s={0.55} />
      <Leaf x={170} y={176} rot={30} s={0.5} />
      <Sparkle x={54} y={86} s={0.8} />
      <Sparkle x={268} y={96} s={0.6} />
    </svg>
  );
}
