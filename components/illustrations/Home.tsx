import { Bird, Cloud, Heart, Ink, Person, Shape, Sparkle, Ground } from "./parts";

/** Intro: a small home with a heart rising from it, a family beside it, a tree. */
export default function Home() {
  return (
    <svg viewBox="0 0 320 260" fill="none">
      <Ground y={222} />
      {/* tree */}
      <Ink d="M64 222 C66 200 64 182 67 162" sw={2.6} />
      <g data-idle="sway" data-origin="50% 100%">
        <Shape fill="sage" d="M67 168 C44 170 36 148 50 138 C46 120 66 108 80 118 C92 106 112 118 104 134 C116 144 106 168 88 166 C82 174 72 174 67 168Z" />
      </g>
      {/* house */}
      <Shape fill="yellow" d="M120 222 L121 142 L206 141 L207 222 Z" />
      <Shape fill="coral" d="M109 146 L163 98 L217 145 Z" />
      <Ink d="M187 121 L187 106 L198 106 L198 131" />
      <Shape fill="teal" d="M153 222 L153 188 C153 181 173 181 173 188 L173 222 Z" />
      <Shape fill="paper" d="M130 160 L151 160 L151 180 L130 180 Z" />
      <Ink d="M140.5 160 L140.5 180 M130 170 L151 170" sw={1.5} />
      <Shape fill="paper" d="M182 160 L198 160 L198 180 L182 180 Z" />
      {/* a heart rising from the chimney */}
      <Heart x={194} y={80} s={1.15} hue="rose" />
      <Heart x={212} y={58} s={0.6} hue="coral" />
      {/* family, hand in hand */}
      <Person cx={248} top={178} bottom={222} w={34} hue="teal" />
      <Person cx={281} top={198} bottom={222} w={24} hue="coral" headR={8} />
      <Ink d="M262 198 C267 204 270 206 272 208" sw={2} />
      {/* sky */}
      <Cloud x={232} y={30} s={1.1} />
      <Bird x={96} y={56} />
      <Bird x={114} y={46} s={0.75} />
      <Sparkle x={40} y={74} />
      <Sparkle x={134} y={70} s={0.6} />
    </svg>
  );
}
