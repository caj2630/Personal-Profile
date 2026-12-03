import type { ProfileLink } from '../data/profile'
import { GitHubIcon, GlobeIcon, MailIcon, PhoneIcon } from './icons'

const linkClassName =
  'inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-cyan-600 hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-400 dark:focus-visible:outline-cyan-400'

function LinkIcon({ kind }: { kind: ProfileLink['kind'] }) {
  if (kind === 'github') return <GitHubIcon />
  if (kind === 'email') return <MailIcon />
  if (kind === 'phone') return <PhoneIcon />
  return <GlobeIcon />
}

export function ContactLinks({ links }: { links: ProfileLink[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className={linkClassName}
            {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            <LinkIcon kind={link.kind} />
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
