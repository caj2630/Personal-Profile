import type { Profile } from '../data/profile'
import { ContactLinks } from './ContactLinks'

const summaryClassName =
  'cursor-pointer rounded-md text-sm font-medium text-cyan-700 marker:text-cyan-600 transition hover:text-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:text-cyan-400 dark:marker:text-cyan-400 dark:hover:text-cyan-300 dark:focus-visible:outline-cyan-400'

export function About({ profile }: { profile: Profile }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-slate-200 pb-16 pt-16 dark:border-slate-800 sm:pb-20"
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
        About
      </p>
      <h2 id="about-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        关于
      </h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
        {profile.intro}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="skills-heading">
          <h3 id="skills-heading" className="text-lg font-semibold">
            专业技能
          </h3>
          <div className="mt-4 space-y-5">
            {profile.skillGroups.map((group) => (
              <div key={group.category}>
                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {group.category}
                </h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="timeline-heading">
          <h3 id="timeline-heading" className="text-lg font-semibold">
            工作经历
          </h3>
          <ol className="mt-4 border-l border-slate-200 dark:border-slate-800">
            {profile.timeline.map((item) => (
              <li key={`${item.period}-${item.org}`} className="relative pb-6 pl-6 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-600 dark:bg-cyan-400"
                />
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {item.period}
                </p>
                <p className="mt-1 font-medium">{item.org}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {item.title}
                  {item.description ? ` · ${item.description}` : ''}
                </p>
                {item.highlights && item.highlights.length > 0 && (
                  <details className="mt-3 text-sm">
                    <summary className={summaryClassName}>
                      {item.highlights.length} 条职责要点
                    </summary>
                    <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section aria-labelledby="education-heading" className="mt-10">
        <h3 id="education-heading" className="text-lg font-semibold">
          教育背景
        </h3>
        <ul className="mt-4 space-y-2">
          {profile.education.map((item) => (
            <li
              key={item.school}
              className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="font-medium">{item.school}</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {item.period}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div
        id="contact"
        className="mt-12 scroll-mt-24 border-t border-slate-200 pt-8 dark:border-slate-800"
      >
        <h3 className="text-lg font-semibold">联系</h3>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">{profile.contactNote}</p>
        <div className="mt-5">
          <ContactLinks links={profile.links} />
        </div>
      </div>
    </section>
  )
}
