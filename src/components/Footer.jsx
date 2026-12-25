export default function Footer() {
  const links = [
    { id: 'terms', label: '用語集' },
    { id: 'process', label: '流れ' },
    { id: 'practical', label: '実践' },
    { id: 'checklist', label: 'チェックリスト' },
    { id: 'companies', label: '企業' },
  ]

  return (
    <footer className="border-t border-surface-200 bg-ink-900 px-4 py-8 text-surface-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm md:flex-row">
        <p className="font-serif font-semibold text-white">スクラム開発 完全ガイド</p>
        <div className="flex gap-3">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="text-xs text-ink-300">
          <a href="https://birdman-studio.com/" className="inline-flex min-h-[44px] items-center font-medium text-white underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
            Birdman Studio
          </a>
          <span className="mx-2" aria-hidden="true">|</span>
          <a href="https://birdman-studio.com/#consult" className="inline-flex min-h-[44px] items-center underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
            進め方の相談
          </a>
        </p>
        <p className="font-mono text-xs text-ink-300">© 2026 Scrum Guide</p>
      </div>
    </footer>
  )
}
