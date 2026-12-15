"use client";

import Reveal from "./Reveal";
import Marked from "./Marked";
import { QuoteDoodle } from "./Doodles";

/** The central question: big, centred, unboxed, flanked by two small doodles. */
export default function KeyMessage({ text, highlight }: { text: string; highlight: string }) {
  return (
    <figure className="key-message">
      <QuoteDoodle side="left" />
      <blockquote className="min-w-0">
        <Reveal as="p" className="quote">
          <Marked text={text} phrase={highlight} variant="circle" />
        </Reveal>
      </blockquote>
      <QuoteDoodle side="right" />
    </figure>
  );
}
