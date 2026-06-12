import { LocalizedContent, SkillGroup } from '@/types/project'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'
const CSRF_KEY = 'admin_csrf_token'

export type ContentStatus = 'draft' | 'published' | 'archived'

export interface AdminStats {
    projectCount: number
    awardCount: number
}

export interface ProjectImage {
    id: string
    project_id: string
    position: number
    image_url: string
    image_webp_url: string
    image_avif_url: string
    thumbnail_url: string
    created_at: number
}

export interface AdminProject {
    id: string
    slug: string
    technologies: string[]
    github_url: string
    live_url: string
    image_url: string
    image_webp_url: string
    image_avif_url: string
    thumbnail_url: string
    is_featured: boolean
    status: ContentStatus
    detail_style: 'pso' | 'overview'
    content: LocalizedContent
    images: ProjectImage[]
    created_at: number
    updated_at: number
}

export interface PageResult<T> {
    data: T[]
    total: number
}

export interface AdminAward {
    id: string
    year: string
    organization: string
    icon_name: string
    certificate_url: string
    certificate_type: string
    certificate_name: string
    status: ContentStatus
    content: LocalizedContent
    created_at: number
    updated_at: number
}

export interface AwardPayload {
    year: string
    organization: string
    icon_name: string
    status: ContentStatus
    content: LocalizedContent
    certificateFile?: File | null
    removeCertificate?: boolean
}

export interface AuditLog {
    id: string
    actor: string
    action: string
    resource_type: string
    resource_id: string
    ip: string
    created_at: number
}

function readCookie(name: string): string | null {
    if (typeof document === 'undefined') return null
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'))
    return match ? decodeURIComponent(match[1]) : null
}

// The backend sets a JS-readable csrf_token cookie (double-submit pattern).
// Prefer it over localStorage so a cleared localStorage doesn't break writes
// while the session cookie is still valid.
function csrfToken(): string | null {
    if (typeof window === 'undefined') return null
    return readCookie('csrf_token') ?? localStorage.getItem(CSRF_KEY)
}

async function adminFetch(path: string, init: RequestInit = {}) {
    const headers = new Headers(init.headers)
    if (!(init.body instanceof FormData) && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json')
    }
    if (init.method && init.method !== 'GET') {
        const token = csrfToken()
        if (token) headers.set('X-CSRF-Token', token)
    }

    return fetch(`${API_URL}${path}`, {
        ...init,
        credentials: 'include',
        headers,
    })
}

export type LoginResult = 'success' | 'invalid' | 'rate_limited' | 'error'

// Set after a successful login so the admin layout can skip the
// redundant /auth/me round-trip on the very next navigation.
let justLoggedIn = false

export function consumeJustLoggedIn(): boolean {
    const value = justLoggedIn
    justLoggedIn = false
    return value
}

export async function login(username: string, password: string): Promise<LoginResult> {
    try {
        const res = await adminFetch('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
        })
        if (res.status === 429) return 'rate_limited'
        if (!res.ok) return 'invalid'
        const data = await res.json() as { csrfToken?: string }
        if (data.csrfToken) localStorage.setItem(CSRF_KEY, data.csrfToken)
        justLoggedIn = true
        return 'success'
    } catch (error) {
        console.error('Login failed:', error)
        return 'error'
    }
}

export interface SaveResult {
    ok: boolean
    error?: string
}

async function toSaveResult(res: Response): Promise<SaveResult> {
    if (res.ok) return { ok: true }
    let message = `Request failed with status ${res.status}`
    try {
        const data = await res.json() as { error?: string }
        if (data.error) message = data.error
    } catch {
        // non-JSON error body (proxy timeout, body too large, etc.)
        if (res.status === 413) message = 'Upload too large. Remove some images or compress them.'
    }
    return { ok: false, error: message }
}

const NETWORK_ERROR: SaveResult = {
    ok: false,
    error: 'Could not reach the server. Check your connection and try again.',
}

export async function logout(): Promise<boolean> {
    try {
        const res = await adminFetch('/api/auth/logout', { method: 'POST' })
        localStorage.removeItem(CSRF_KEY)
        return res.ok
    } catch (error) {
        console.error('Logout failed:', error)
        return false
    }
}

export async function checkAuth(): Promise<boolean> {
    try {
        const res = await adminFetch('/api/auth/me')
        return res.ok
    } catch {
        return false
    }
}

export async function getStats(): Promise<AdminStats | null> {
    try {
        const res = await adminFetch('/api/admin/stats')
        if (!res.ok) return null
        return res.json()
    } catch (error) {
        console.error('Get stats failed:', error)
        return null
    }
}

export async function getAllProjects(): Promise<AdminProject[]> {
    try {
        const res = await adminFetch('/api/admin/projects?limit=100&sort=updated_desc&status=all')
        if (!res.ok) return []
        return res.json()
    } catch (error) {
        console.error('Get all projects failed:', error)
        return []
    }
}

export async function getProject(id: string): Promise<AdminProject | null> {
    try {
        const res = await adminFetch(`/api/admin/projects/${id}`)
        if (!res.ok) return null
        return res.json()
    } catch (error) {
        console.error('Get project failed:', error)
        return null
    }
}

export async function createProject(formData: FormData): Promise<SaveResult> {
    try {
        const res = await adminFetch('/api/admin/projects', {
            method: 'POST',
            body: formData,
        })
        return toSaveResult(res)
    } catch (error) {
        console.error('Create project failed:', error)
        return NETWORK_ERROR
    }
}

export async function updateProject(id: string, formData: FormData): Promise<SaveResult> {
    try {
        const res = await adminFetch(`/api/admin/projects/${id}`, {
            method: 'PUT',
            body: formData,
        })
        return toSaveResult(res)
    } catch (error) {
        console.error('Update project failed:', error)
        return NETWORK_ERROR
    }
}

export async function deleteProject(id: string): Promise<boolean> {
    try {
        const res = await adminFetch(`/api/admin/projects/${id}`, {
            method: 'DELETE',
        })
        return res.ok
    } catch (error) {
        console.error('Delete project failed:', error)
        return false
    }
}

// --- Project gallery image endpoints ---

export async function getProjectImages(projectId: string): Promise<ProjectImage[]> {
    try {
        const res = await adminFetch(`/api/admin/projects/${projectId}/images`)
        if (!res.ok) return []
        return res.json()
    } catch (error) {
        console.error('Get project images failed:', error)
        return []
    }
}

export async function uploadProjectImages(projectId: string, files: File[]): Promise<ProjectImage[]> {
    try {
        const formData = new FormData()
        files.forEach(f => formData.append('images', f))
        const res = await adminFetch(`/api/admin/projects/${projectId}/images`, {
            method: 'POST',
            body: formData,
        })
        if (!res.ok) return []
        return res.json()
    } catch (error) {
        console.error('Upload project images failed:', error)
        return []
    }
}

export async function deleteProjectImage(projectId: string, imageId: string): Promise<boolean> {
    try {
        const res = await adminFetch(`/api/admin/projects/${projectId}/images/${imageId}`, {
            method: 'DELETE',
        })
        return res.ok
    } catch (error) {
        console.error('Delete project image failed:', error)
        return false
    }
}

export async function reorderProjectImages(projectId: string, ids: string[]): Promise<boolean> {
    try {
        const res = await adminFetch(`/api/admin/projects/${projectId}/images`, {
            method: 'PATCH',
            body: JSON.stringify({ ids }),
        })
        return res.ok
    } catch (error) {
        console.error('Reorder project images failed:', error)
        return false
    }
}

// --- Award endpoints ---

export async function getAllAwards(): Promise<AdminAward[]> {
    try {
        const res = await adminFetch('/api/admin/awards?limit=100&sort=updated_desc&status=all')
        if (!res.ok) return []
        return res.json()
    } catch (error) {
        console.error('Get all awards failed:', error)
        return []
    }
}

export async function getAuditLogs(): Promise<AuditLog[]> {
    try {
        const res = await adminFetch('/api/admin/audit-logs?limit=10')
        if (!res.ok) return []
        return res.json()
    } catch (error) {
        console.error('Get audit logs failed:', error)
        return []
    }
}

export async function getAward(id: string): Promise<AdminAward | null> {
    try {
        const res = await adminFetch(`/api/admin/awards/${id}`)
        if (!res.ok) return null
        return res.json()
    } catch (error) {
        console.error('Get award failed:', error)
        return null
    }
}

export async function createAward(payload: AwardPayload): Promise<SaveResult> {
    try {
        const res = await adminFetch('/api/admin/awards', {
            method: 'POST',
            body: awardFormData(payload),
        })
        return toSaveResult(res)
    } catch (error) {
        console.error('Create award failed:', error)
        return NETWORK_ERROR
    }
}

export async function updateAward(id: string, payload: AwardPayload): Promise<SaveResult> {
    try {
        const res = await adminFetch(`/api/admin/awards/${id}`, {
            method: 'PUT',
            body: awardFormData(payload),
        })
        return toSaveResult(res)
    } catch (error) {
        console.error('Update award failed:', error)
        return NETWORK_ERROR
    }
}

function awardFormData(payload: AwardPayload): FormData {
    const formData = new FormData()
    formData.set('year', payload.year)
    formData.set('organization', payload.organization)
    formData.set('icon_name', payload.icon_name)
    formData.set('status', payload.status)
    formData.set('content', JSON.stringify(payload.content))
    if (payload.certificateFile) {
        formData.set('certificate_file', payload.certificateFile)
    }
    if (payload.removeCertificate) {
        formData.set('remove_certificate', 'true')
    }
    return formData
}

export async function deleteAward(id: string): Promise<boolean> {
    try {
        const res = await adminFetch(`/api/admin/awards/${id}`, {
            method: 'DELETE',
        })
        return res.ok
    } catch (error) {
        console.error('Delete award failed:', error)
        return false
    }
}

// --- Paginated list endpoints ---

export async function getProjectsPage(page: number, limit: number): Promise<PageResult<AdminProject>> {
    try {
        const res = await adminFetch(`/api/admin/projects?page=${page}&limit=${limit}&sort=updated_desc&status=all`)
        if (!res.ok) return { data: [], total: 0 }
        const total = parseInt(res.headers.get('X-Total-Count') ?? '0', 10)
        const data = await res.json() as AdminProject[]
        return { data, total }
    } catch (error) {
        console.error('Get projects page failed:', error)
        return { data: [], total: 0 }
    }
}

export async function getAwardsPage(page: number, limit: number): Promise<PageResult<AdminAward>> {
    try {
        const res = await adminFetch(`/api/admin/awards?page=${page}&limit=${limit}&sort=updated_desc&status=all`)
        if (!res.ok) return { data: [], total: 0 }
        const total = parseInt(res.headers.get('X-Total-Count') ?? '0', 10)
        const data = await res.json() as AdminAward[]
        return { data, total }
    } catch (error) {
        console.error('Get awards page failed:', error)
        return { data: [], total: 0 }
    }
}

// --- Skills settings ---

export async function getAdminSkills(): Promise<SkillGroup[]> {
    try {
        const res = await adminFetch('/api/admin/settings/skills')
        if (res.status === 404) return []
        if (!res.ok) return []
        return res.json()
    } catch (error) {
        console.error('Get skills failed:', error)
        return []
    }
}

export async function updateAdminSkills(groups: SkillGroup[]): Promise<SaveResult> {
    try {
        const res = await adminFetch('/api/admin/settings/skills', {
            method: 'PUT',
            body: JSON.stringify(groups),
        })
        return toSaveResult(res)
    } catch (error) {
        console.error('Update skills failed:', error)
        return NETWORK_ERROR
    }
}
