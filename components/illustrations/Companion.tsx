import { Bird, Cloud, Heart, Ink, Leaf, Person, Shape, Sparkle, Ground } from "./parts";

/** Standing with the bereaved: two people on a bench, one arm around the other, under a tree. */
export default function Companion() {
  return (
    <svg viewBox="0 0 320 260" fill="none">
      <Ground y={224} />
      {/* tree */}
      <Ink d="M58 224 C60 196 56 170 62 142 M60 180 C50 172 46 164 44 156" sw={2.6} />
      <g data-idle="sway" data-origin="50% 100%">
        <Shape fill="sage" d="M62 148 C34 152 26 122 44 110 C40 88 66 76 80 90 C94 74 122 88 114 108 C132 118 120 148 96 144 C88 156 72 156 62 148Z" />
      </g>
      {/* a few leaves drifting down */}
      <g data-idle="sway" data-origin="50% 0%"><Leaf x={124} y={156} rot={40} s={0.7} /></g>
      <g data-idle="sway" data-origin="50% 0%"><Leaf x={96} y={196} rot={-30} s={0.6} hue="yellow" /></g>
      {/* bench */}
      <Ink d="M116 152 L256 152 M116 164 L256 164" />
      <Ink d="M120 152 L120 224 M252 152 L252 224 M132 192 L132 224 M240 192 L240 224" />
      <Shape fill="yellow" d="M110 184 L262 184 L262 192 L110 192 Z" />
      {/* two people, close together */}
      <Person cx={168} top={140} bottom={186} w={38} hue="teal" headR={11} />
      <Person cx={207} top={144} bottom={186} w={36} hue="rose" headR={11} headDx={-4} />
      <Ink d="M178 150 C190 142 206 144 222 154" sw={2} />
      <Heart x={186} y={98} s={0.8} hue="coral" />
      {/* sky */}
      <Cloud x={236} y={36} />
      <Bird x={250} y={92} s={0.8} />
      <Sparkle x={290} y={64} s={0.7} />
    </svg>
  );
}
