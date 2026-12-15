function App() {
  return (
    <main className="min-h-dvh bg-canvas text-ink flex items-center justify-center p-6">
      <div className="max-w-2xl w-full rounded-[28px] bg-surface border border-ink/10 p-8 sm:p-10 shadow-sm">
        <span className="inline-block rounded-full bg-brand px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
          Step 2A Complete
        </span>

        <h1 className="mt-5 font-display text-5xl sm:text-6xl uppercase leading-[0.95] tracking-tight text-ink">
          Website Vikreta Design System Ready
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted">
          Tailwind CSS v4, Anton display font, Inter Tight body font, aur saare brand color
          tokens (<code className="text-ink font-semibold">bg-canvas</code>,{' '}
          <code className="text-ink font-semibold">bg-brand</code>,{' '}
          <code className="text-ink font-semibold">text-ink</code>) active hain.
        </p>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold">
          <div className="rounded-2xl bg-canvas border border-ink/10 p-3">
            <div className="h-8 rounded-lg bg-canvas border border-ink/15 mb-2" />
            Canvas #f6f4ee
          </div>
          <div className="rounded-2xl bg-canvas border border-ink/10 p-3">
            <div className="h-8 rounded-lg bg-brand mb-2" />
            Brand #fac800
          </div>
          <div className="rounded-2xl bg-canvas border border-ink/10 p-3">
            <div className="h-8 rounded-lg bg-ink mb-2" />
            Ink #121212
          </div>
          <div className="rounded-2xl bg-canvas border border-ink/10 p-3">
            <div className="h-8 rounded-lg bg-footer mb-2" />
            Footer #161616
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
