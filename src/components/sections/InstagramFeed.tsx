import SectionHeader from "@/components/ui/SectionHeader"

export default function InstagramFeed() {
  return (
    <section id="instagram" className="bg-blue-deep py-24 md:py-28 px-6 text-center">
      <SectionHeader
        align="center"
        tone="light"
        eyebrow="Síguenos"
        title="@zielospecialtycoffee"
        intro="Cada día compartimos novedades, productos de temporada y momentos del día a día en Zielo."
        className="mb-10"
      />
      <a
        href="https://www.instagram.com/zielospecialtycoffee"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2.5 border border-sky-mid text-sky-mid px-8 py-4 font-sans text-sm font-medium tracking-widest uppercase hover:bg-sky-mid hover:text-blue-deep transition-colors duration-300"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
        Ver en Instagram
      </a>
    </section>
  )
}
