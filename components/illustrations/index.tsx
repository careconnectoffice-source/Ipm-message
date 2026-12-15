import type { ComponentType } from "react";
import type { IllustrationName } from "@/content/article";
import Home from "./Home";
import Care from "./Care";
import Companion from "./Companion";
import Cafe from "./Cafe";
import Tracks from "./Tracks";
import FooterScene from "./FooterScene";

/** Inline-SVG versions (default). */
export const SVG_ILLUSTRATIONS: Record<IllustrationName, ComponentType> = {
  home: Home,
  care: Care,
  companion: Companion,
  cafe: Cafe,
  tracks: Tracks,
  footer: FooterScene,
};

/**
 * To use your own artwork instead, drop a transparent WebP in /public/illustrations/
 * and add a line here. Any entry listed here replaces the SVG for that name.
 *   care: { src: "/illustrations/care.webp", width: 800, height: 650 },
 */
export const IMAGE_ILLUSTRATIONS: Partial<Record<IllustrationName, { src: string; width: number; height: number }>> = {};
