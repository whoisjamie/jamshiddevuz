import { notFound } from 'next/navigation'

// Catch-all for unknown paths inside a valid locale so the
// localized not-found page renders instead of the bare default.
export default function CatchAllPage() {
    notFound()
}
