import type { Profile } from '../data/profile'

const primaryClassName =
  'inline-flex items-center gap-2 rounded-full bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 dark:focus-visible:outline-cyan-400'

const secondaryClassName =
  'inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-900 dark:focus-visible:outline-cyan-400'

function Avatar({ profile }: { profile: Profile }) {
  if (profile.avatarUrl) {
    return (
      <img
        src={profile.avatarUrl}
        alt={`${profile.name} 的头像`}
        className="h-24 w-24 rounded-2xl object-cover shadow-lg"
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 via-sky-500 to-violet-500 text-2xl font-bold text-white shadow-lg"
    >
      {profile.name.slice(0, 2).toUpperCase()}
    </div>
  )
}

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 pb-16 pt-14 sm:pb-20 sm:pt-20"
    >
      <div className="grid items-center gap-8 md:grid-cols-[9rem_1fr]">
        <Avatar profile={profile} />

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
            {profile.role} · {profile.experienceYears} · {profile.location}
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl"
          >
            你好，我是{' '}
            <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-violet-600 bg-clip-text text-transparent dark:from-cyan-400 dark:via-sky-400 dark:to-violet-400">
              {profile.name}
            </span>
            。
          </h1>
          <p className="mt-4 text-xl font-medium text-slate-700 dark:text-slate-200 sm:text-2xl">
            {profile.tagline}
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {profile.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className={primaryClassName}>
              看看我的项目
            </a>
            <a href="#contact" className={secondaryClassName}>
              联系我
            </a>
          </div>

          <ul aria-label="技术关键词" className="mt-6 flex flex-wrap gap-2">
            {profile.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
