export interface ContactRequest {
    name: string
    email: string
    message: string
    locale: string
    website?: string // Honeypot
}

export interface ContactResponse {
    ok: boolean
    error?: string
}
