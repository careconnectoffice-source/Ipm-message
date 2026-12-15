/** Coloured-pencil palette (muted, soft). Mirrored as CSS tokens in app/globals.css. */
export const PENCIL = {
  ink: "#2d2a32",
  teal: "#5f9ea3",
  coral: "#e58f7c",
  yellow: "#f1c95f",
  sage: "#93b27f",
  rose: "#e49ba3",
} as const;

export type Hue = "teal" | "coral" | "yellow" | "sage" | "rose" | "paper";
