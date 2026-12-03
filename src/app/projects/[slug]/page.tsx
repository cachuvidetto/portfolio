import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LangProvider } from "@/lib/LangContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import ProjectDetail from "@/components/ProjectDetail";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { PROJECTS, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project Not Found | Alaa Zayood" };

  return {
    title: `${project.title.en} — ${project.subtitle.en} | Alaa Zayood`,
    description: project.desc.en,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <ThemeProvider>
      <LangProvider>
        <ProjectDetail project={project} />
        <WhatsAppFloat />
      </LangProvider>
    </ThemeProvider>
  );
}
