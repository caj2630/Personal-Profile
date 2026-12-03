import { About } from './components/About'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectSection } from './components/ProjectSection'
import { profile } from './data/profile'

const currentYear = new Date().getFullYear()

function App() {
  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden"
      >
        <div className="h-full w-full bg-gradient-to-b from-cyan-100/70 to-transparent dark:from-cyan-950/30" />
      </div>

      <Header profile={profile} />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <main>
          <Hero profile={profile} />
          <ProjectSection projects={profile.projects} />
          <About profile={profile} />
        </main>

        <footer className="border-t border-slate-200 py-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <p>
            © {currentYear} {profile.name}
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
