import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <Hero />
      <FeaturedProjects />
      <Skills />
    </div>
  );
}
