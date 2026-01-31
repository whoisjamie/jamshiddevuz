import { Hero } from '@/features/home/hero'
import { Section } from '@/components/common/Section'
import { BackgroundSection } from '@/features/background/BackgroundSection'
import { ProjectsSection } from '@/features/projects/ProjectsSection'
import { SkillsSection } from '@/features/skills/SkillsSection'
import { AwardsSection } from '@/features/awards/AwardsSection'
import { ContactSection } from '@/features/contact/ContactSection'
import { useTranslations } from 'next-intl'

export default function Home() {
  const t = useTranslations('Sections');

  return (
    <>
      <div id="profile">
        <Hero />
      </div>

      <ProjectsSection />

      <SkillsSection />

      <AwardsSection />

      <BackgroundSection />

      <ContactSection />
    </>
  )
}
