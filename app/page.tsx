import { ExperiencesSection } from "@/components/sections/experiences-section"
import HeroSection from "@/components/sections/hero-section"
import ProfilSection from "@/components/sections/profil-section"
import { SectionDivider } from "@/components/sections/section-divider"

export default function Page() {
  return (
    <main className="">
      <HeroSection />
      <SectionDivider />
      <ProfilSection />
      <SectionDivider />
      <ExperiencesSection />
    </main>
  )
}
