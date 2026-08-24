import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, site } from "@/lib/site";
import { CaseStudy } from "@/components/projects/CaseStudy";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} | ${site.name}`,
    description: project.blurb,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
