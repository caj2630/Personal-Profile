import type { Project } from '../data/profile'
import { GitHubIcon } from './icons'

const linkClassName =
  'inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-cyan-700 transition hover:text-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:text-cyan-400 dark:hover:text-cyan-300 dark:focus-visible:outline-cyan-400'

const summaryClassName =
  'cursor-pointer rounded-md text-sm font-medium text-cyan-700 marker:text-cyan-600 transition hover:text-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:text-cyan-400 dark:marker:text-cyan-400 dark:hover:text-cyan-300 dark:focus-visible:outline-cyan-400'

export function ProjectCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.repoUrl || project.demoUrl)

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:border-cyan-600/60 hover:shadow-lg motion-safe:hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-400/60">
      <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {project.period}
      </p>
      <h3 className="mt-2 text-lg font-semibold tracking-tight">{project.name}</h3>
      <p className="mt-1 text-xs font-medium text-cyan-700 dark:text-cyan-400">{project.role}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {project.description}
      </p>

      <ul aria-label={`${project.name} 的标签`} className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            {tag}
          </li>
        ))}
      </ul>

      {project.highlights.length > 0 && (
        <details className="mt-5 text-sm">
          <summary className={summaryClassName}>{project.highlights.length} 条项目要点</summary>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-600 dark:text-slate-400">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </details>
      )}

      {hasLinks && (
        <div className="mt-auto flex items-center gap-4 pt-6">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} 的 GitHub 仓库`}
              className={linkClassName}
            >
              <GitHubIcon />
              GitHub
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} 的在线演示`}
              className={linkClassName}
            >
              在线演示
            </a>
          )}
        </div>
      )}
    </article>
  )
}
