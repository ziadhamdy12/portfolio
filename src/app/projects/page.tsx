import type { Metadata } from "next";
import { ProjectDeck } from "@/components/ProjectDeck";

export const metadata: Metadata = {
  title: "Projects",
  description: "A selection of mobile and web applications built by Ziad Hamdy.",
};

export default function ProjectsPage() {
  return <ProjectDeck />;
}
