export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink border-t border-blue-deep/40 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-serif text-xl text-white tracking-wide">Zielo</p>
          <p className="font-sans text-xs text-white/60 mt-0.5">
            Specialty Coffee & Bakery · Azuqueca de Henares
          </p>
        </div>

        <a
          href="https://www.instagram.com/zielospecialtycoffee"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-xs text-sky-mid hover:text-white transition-colors duration-300 tracking-widest uppercase"
        >
          Instagram
        </a>

        <p className="font-sans text-xs text-white/50 text-center md:text-right">
          © {year} Zielo Specialty Coffee & Bakery
        </p>
      </div>
    </footer>
  )
}
