import { siteUrl } from '@/lib/seo'

export function StructuredData() {
    const data = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Jamshidbek Boynazarov',
        url: siteUrl,
        jobTitle: 'Mobile Developer / Software Engineer',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Namangan',
            addressCountry: 'UZ',
        },
        sameAs: [
            'https://github.com/jamie10x',
            'https://www.linkedin.com/in/jamshidbekboynazarov/',
            'https://x.com/Jamie10_X',
        ],
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
    )
}
