import { Bird, Cloud, Flower, Heart, Ink, Leaf, Person, Shape, Sparkle, circle } from "./parts";

/**
 * Closing scene, sitting on the footer's ground line: an elder and a younger
 * caregiver on a garden bench at sunset, holding hands, one head resting on
 * the other's shoulder. A blossoming tree, flowers, birds flying home and a
 * few hearts rising between them. Warm, quiet, hopeful.
 */
export default function FooterScene() {
  return (
    <svg viewBox="0 0 420 220" fill="none">
      <defs>
        <clipPath id="footer-sky">
          <rect x="0" y="0" width="420" height="214" />
        </clipPath>
      </defs>

      {/* the sun, setting behind the far hill (clipped at the horizon) */}
      <g clipPath="url(#footer-sky)">
        <g data-idle="twinkle">
          <Shape fill="rose" ink={false} d={circle(338, 192, 62)} />
        </g>
        <Shape fill="yellow" d={circle(338, 192, 42)} />
      </g>
      <Ink
        d="M338 134 L338 122 M302 146 L294 137 M374 146 L382 137 M286 174 L274 170 M390 174 L402 170"
        stroke="#e2a93b"
        sw={2}
      />

      {/* tinted evening clouds */}
      <Cloud x={40} y={30} s={1.15} hue="rose" />
      <Cloud x={250} y={28} s={0.85} hue="yellow" />

      {/* rolling hills on the horizon */}
      <Shape fill="sage" d="M0 218 C40 188 104 182 156 204 C168 210 176 214 182 218 Z" />
      <Shape fill="teal" d="M262 218 C292 196 352 186 420 202 L420 218 Z" />

      {/* blossoming tree with petals drifting down */}
      <Ink d="M70 218 C72 196 68 176 74 150 M72 186 C62 178 58 170 56 162 M73 168 C82 160 88 156 94 154" sw={2.6} />
      <g data-idle="sway" data-origin="50% 100%">
        <Shape fill="sage" d="M74 156 C46 160 36 132 54 120 C50 98 76 86 90 100 C104 84 132 98 124 118 C142 128 130 158 106 154 C98 166 82 166 74 156Z" />
        {[[60, 128], [80, 112], [104, 106], [118, 128], [92, 140], [68, 146], [110, 146]].map(([cx, cy], i) => (
          <Shape key={i} fill={i % 3 === 0 ? "coral" : "rose"} d={circle(cx, cy, 3.4)} sw={1.2} />
        ))}
      </g>
      <g data-idle="sway" data-origin="50% 0%"><Leaf x={132} y={170} rot={50} s={0.45} hue="rose" /></g>
      <g data-idle="sway" data-origin="50% 0%"><Leaf x={118} y={196} rot={-40} s={0.4} hue="coral" /></g>

      {/* bench: back slats behind the two of them */}
      <Ink d="M150 146 L300 146 M150 157 L300 157" />
      <Ink d="M154 146 L154 218 M296 146 L296 218" />

      {/* elder, with a shawl and a walking stick */}
      <Person cx={196} top={134} bottom={182} w={42} hue="teal" headR={11} />
      <Ink d="M178 150 C190 158 204 158 214 148" sw={1.6} />
      <Shape fill="paper" d={circle(188, 108, 5)} sw={1.6} />
      <Ink d="M186 118 C188 110 203 109 206 117" sw={1.6} />
      <Ink d="M166 218 L176 150 C176 144 183 144 184 150" sw={2} />

      {/* younger caregiver, head resting on the elder's shoulder */}
      <Person cx={240} top={138} bottom={182} w={38} hue="rose" headR={10} headDx={-12} />
      <Ink d="M222 112 C224 105 236 104 239 111" sw={1.6} />

      {/* hands held between them */}
      <Ink d="M208 156 C214 164 220 168 226 167" sw={1.8} />
      <Ink d="M252 154 C246 164 238 168 228 168" sw={1.8} />
      <Shape fill="paper" d={circle(227, 167, 4)} sw={1.6} />

      {/* bench seat and front legs, in front of them */}
      <Shape fill="coral" d="M144 180 L306 180 L306 188 L144 188 Z" />
      <Ink d="M160 188 L160 218 M290 188 L290 218" />

      {/* hearts rising between them */}
      <Heart x={214} y={86} s={1.25} hue="coral" />
      <Heart x={236} y={62} s={0.65} hue="rose" />
      <Heart x={196} y={50} s={0.45} hue="coral" />

      {/* flowers along the ground */}
      <Flower x={112} y={212} h={26} petal="coral" />
      <Flower x={126} y={214} h={19} petal="yellow" s={0.9} />
      <Flower x={140} y={216} h={30} petal="rose" />
      <Flower x={30} y={214} h={18} petal="yellow" s={0.8} />
      <Flower x={404} y={214} h={20} petal="rose" s={0.85} />
      <Ink d="M24 218 l-3 -8 M28 218 l2 -9 M392 218 l-3 -8 M396 218 l3 -7" sw={1.5} />

      {/* a few sparkles */}
      {/* birds flying home, toward the sun */}
      <Bird x={300} y={72} />
      <Bird x={318} y={60} s={0.8} />
      <Bird x={334} y={76} s={0.65} />
      <Sparkle x={150} y={60} s={0.7} />
      <Sparkle x={284} y={46} s={0.55} />
      <Sparkle x={404} y={96} s={0.6} />
    </svg>
  );
}
