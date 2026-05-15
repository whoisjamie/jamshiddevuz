export interface MediumPost {
    title: string;
    link: string;
    pubDate: string;
    thumbnail?: string;
    excerpt: string;
    categories: string[];
}

const MEDIUM_RSS_URL = 'https://medium.com/feed/@jamshidbekboynazarov';
const MEDIUM_TIMEOUT_MS = 2500;

export async function getMediumPosts(): Promise<MediumPost[]> {
    try {
        const response = await fetch(MEDIUM_RSS_URL, {
            next: { revalidate: 21600 },
            signal: AbortSignal.timeout(MEDIUM_TIMEOUT_MS),
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch Medium RSS: ${response.statusText}`);
        }

        const xml = await response.text();
        return parseMediumRSS(xml);
    } catch (error) {
        console.error('Error fetching Medium posts:', error);
        return [];
    }
}

function parseMediumRSS(xml: string): MediumPost[] {
    const posts: MediumPost[] = [];

    // Simple regex-based parsing specifically tuned for Medium's RSS format
    // This avoids adding a heavy XML parser dependency

    // Split by <item> tags to isolate posts
    const items = xml.split('<item>');
    // Remove the first part (channel info)
    items.shift();

    for (const item of items) {
        // Stop if we have enough posts
        if (posts.length >= 10) break;

        // Extract Title
        const titleMatch = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/) || item.match(/<title>(.*?)<\/title>/);
        const title = titleMatch ? titleMatch[1] : '';

        // Extract Link
        const linkMatch = item.match(/<link>(.*?)<\/link>/);
        const link = linkMatch ? linkMatch[1] : '';

        // Extract Date
        const dateMatch = item.match(/<pubDate>(.*?)<\/pubDate>/);
        const pubDate = dateMatch ? new Date(dateMatch[1]).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }) : '';

        // Extract Content (for image)
        const contentMatch = item.match(/<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/);
        const content = contentMatch ? contentMatch[1] : '';

        // Find first image in content
        const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
        const thumbnail = imgMatch ? imgMatch[1] : undefined;

        // Create Excerpt (strip HTML from content)
        // Take first 150 chars of text
        const textOnly = content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        const excerpt = textOnly.substring(0, 150) + (textOnly.length > 150 ? '...' : '');

        // Extract Categories
        const categories: string[] = [];
        const categoryRegex = /<category><!\[CDATA\[(.*?)\]\]><\/category>/g;
        let catMatch;
        while ((catMatch = categoryRegex.exec(item)) !== null) {
            categories.push(catMatch[1]);
        }

        if (title && link) {
            posts.push({
                title,
                link,
                pubDate,
                thumbnail,
                excerpt,
                categories: categories.slice(0, 3) // Top 3 tags
            });
        }
    }

    return posts;
}
