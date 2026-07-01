import Header from "@/components/layout/Header"
import EditorialHero from "@/components/hero/EditorialHero"
import About from "@/components/sections/About"
import ExperienceZielo from "@/components/sections/ExperienceZielo"
import Menu from "@/components/sections/Menu"
import Gallery from "@/components/sections/Gallery"
import Location from "@/components/sections/Location"
import InstagramFeed from "@/components/sections/InstagramFeed"
import Footer from "@/components/sections/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <EditorialHero />
        <About />
        <ExperienceZielo />
        <Menu />
        <Gallery />
        <Location />
        <InstagramFeed />
      </main>
      <Footer />
    </>
  )
}
