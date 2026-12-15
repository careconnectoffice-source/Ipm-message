import { Heart, Ink, Person, Shape, Sparkle, Ground, circle } from "./parts";

/** Caregiving: someone sitting by a bedside, offering a warm cup. */
export default function Care() {
  return (
    <svg viewBox="0 0 320 260" fill="none">
      <Ground y={224} />
      {/* window with a little sun */}
      <Shape fill="paper" d="M120 54 L186 54 L186 102 L120 102 Z" />
      <Ink d="M153 54 L153 102" sw={1.5} />
      <Shape fill="yellow" d={circle(171, 72, 8)} />
      {/* bed */}
      <Shape fill="sage" d="M44 224 L44 152 C44 141 62 141 62 152 L62 224" />
      <Shape fill="paper" d="M62 182 L232 182 L232 200 L62 200 Z" />
      <Ink d="M72 200 L72 224 M224 200 L224 224" />
      <Shape fill="paper" d="M66 170 C66 160 100 158 104 168 C106 178 70 182 66 170Z" />
      <Shape fill="paper" d={circle(90, 160, 11)} />
      <Ink d="M80 156 C82 146 98 145 101 154" sw={1.8} />
      <Shape fill="teal" d="M98 182 C104 164 130 158 160 160 C190 162 214 166 232 182 Z" />
      <Ink d="M152 162 C154 170 152 176 150 182" sw={1.5} />
      {/* caregiver on a stool */}
      <Ink d="M240 224 L246 198 M278 224 L272 198 M236 198 L282 198" />
      <Person cx={259} top={144} bottom={198} w={40} hue="coral" headR={11} />
      <Ink d="M250 122 C252 113 266 113 269 122" sw={1.8} />
      {/* arm and cup */}
      <Ink d="M247 158 C238 162 228 162 216 158" />
      <Shape fill="yellow" d="M199 148 L215 148 L213 166 L201 166 Z" />
      <Ink d="M215 152 C221 152 221 160 214 161" sw={1.8} />
      <g data-idle="steam">
        <Ink d="M203 142 C199 136 207 132 203 125" stroke="#8f99a3" sw={1.6} />
        <Ink d="M211 142 C207 136 215 131 211 123" stroke="#8f99a3" sw={1.6} />
      </g>
      <Heart x={170} y={124} s={0.85} hue="rose" />
      <Sparkle x={40} y={84} s={0.8} />
      <Sparkle x={280} y={72} s={0.6} />
    </svg>
  );
}
