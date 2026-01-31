import { Hero } from '@/features/home/hero'
import { Section } from '@/components/common/Section'

export default function Home() {
  return (
    <>
      <div id="profile">
        <Hero />
      </div>

      <Section id="projects" title="Projects" subtitle="Selected works.">
        <p className="text-center text-muted-foreground">Projects content coming soon...</p>
      </Section>

      <Section id="background" title="Background" subtitle="Experience & Education.">
        <p className="text-center text-muted-foreground">Background content coming soon...</p>
      </Section>

      <Section id="contact" title="Contact" subtitle="Get in touch.">
        <p className="text-center text-muted-foreground">Contact form coming soon...</p>
      </Section>
    </>
  )
}
