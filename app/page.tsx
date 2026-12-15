import Hero from "@/components/Hero";
import Article from "@/components/Article";
import { getHeroImage } from "@/lib/heroImage";

// Server component: looks up the hero image (and its exact size) at build time.
export default function Page() {
  return (
    <>
      <Hero image={getHeroImage()} />
      <Article />
    </>
  );
}
