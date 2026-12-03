import type { Project } from '../data/profile'
import { ProjectCard } from './ProjectCard'

export function ProjectSection({ projects }: { projects: Project[] }) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-slate-200 pb-16 pt-16 dark:border-slate-800 sm:pb-20"
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
        Selected work
      </p>
      <h2 id="projects-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        项目
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}
