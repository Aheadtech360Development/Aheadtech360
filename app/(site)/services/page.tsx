import { FinalCta } from '@/components/site/sections/FinalCta'
import { PageHero } from '@/components/site/sections/PageHero'
import { ServiceRow } from '@/components/site/sections/ServiceRow'
import { VideoBand } from '@/components/site/sections/VideoBand'
import { ActionCallout } from '@/components/site/ui/Callout'
import { Container } from '@/components/site/ui/Container'
import { Section } from '@/components/site/ui/Section'
import { VIDEO_TESTIMONIALS, PRICING_TEASER } from '@/content/site/shared'
import { SERVICES, SERVICES_FINAL_CTA, SERVICES_HERO, SERVICES_VIDEOS_EYEBROW } from '@/content/site/services'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Fashion Ecommerce Marketing Agency Services | AheadTech360',
  description:
    'Six ecommerce services for fashion and apparel stores: CRO, performance ads, SEO, email marketing, web development and custom builds. Each works on its own. Retainers start at $1,000/mo, plus a one-time setup fee. Book a 15-minute call with the founders.',
  path: '/services',
  raw: true,
})

export default function ServicesPage() {
  return (
    <>
      <PageHero badge={SERVICES_HERO.badge} title={SERVICES_HERO.title} lead={SERVICES_HERO.lead} />

      {SERVICES.map((service, i) => (
        <ServiceRow
          key={service.id}
          id={service.id}
          number={String(i + 1).padStart(2, '0')}
          label={service.label}
          title={service.title}
          bullets={service.bullets}
          tone={i % 2 === 0 ? 'soft' : 'default'}
          proof={service.proof}
        />
      ))}

      <VideoBand eyebrow={SERVICES_VIDEOS_EYEBROW} videos={VIDEO_TESTIMONIALS} />

      <Section pad="md">
        <Container>
          <ActionCallout
            eyebrow={PRICING_TEASER.eyebrow}
            title={PRICING_TEASER.title}
            text={PRICING_TEASER.text}
            action={{ label: 'Book A Free Call', href: '/book-a-call' }}
          />
        </Container>
      </Section>

      <FinalCta title={SERVICES_FINAL_CTA.title} text={SERVICES_FINAL_CTA.text} />
    </>
  )
}
