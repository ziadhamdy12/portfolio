import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectsGrid } from "@/components/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of mobile and web applications built by Ziad Hamdy.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Projects">
        <p>
          React Native Developer experienced in building scalable cross-platform mobile applications with clean
          architecture, efficient state management, API integration, and performance optimization.
        </p>
      </PageHero>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <ProjectsGrid />
        </div>
      </section>
    </>
  );
}
