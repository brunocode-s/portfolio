const Footer = () => {
  return (
    <footer className="bg-ink text-paper/50">
      <div className="wrap">
        <div className="flex flex-col items-center justify-between gap-2 border-t border-paper/10 py-8 font-mono text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Alain Bruno</p>
          <p>Built with Next.js &amp; Tailwind</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
