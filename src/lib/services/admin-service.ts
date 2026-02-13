import { Project } from '@/types/project'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8081'

export interface AdminStats {
    projectCount: number
    awardCount: number
}

// Authentication
export async function login(username: string, password: string): Promise<boolean> {
    try {
        const res = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        })
        // The API returns a cookie, browser handles it automatically for subsequent requests
        return res.ok
    } catch (error) {
        console.error('Login failed:', error)
        return false
    }
}

export async function logout(): Promise<boolean> {
    try {
        const res = await fetch(`${API_URL}/api/auth/logout`, {
            method: 'POST',
        })
        return res.ok
    } catch (error) {
        console.error('Logout failed:', error)
        return false
    }
}

export async function checkAuth(): Promise<boolean> {
    // Determine auth status by trying to fetch a protected resource
    // Ideally we'd have a specific /me endpoint, but /admin/stats works too
    try {
        const res = await fetch(`${API_URL}/api/admin/stats`, {
            // We need to pass credentials (cookies) manually if this is server-side, 
            // or ensure fetch includes credentials: 'include' for client-side cross-origin.
            // Since this is Next.js App Router, we'll likely use Server Actions or Route Handlers 
            // that act as a proxy to attach cookies, or rely on client-side fetch from the browser.
            // For simplicity in this demo, assuming client-side usage or same-domain proxy.
            // If API is external, we need `credentials: 'include'`.
        })
        // If 401/403, not auth
        return res.ok
    } catch {
        return false
    }
}


// Dashboard
export async function getStats(): Promise<AdminStats | null> {
    try {
        const res = await fetch(`${API_URL}/api/admin/stats`)
        if (!res.ok) return null
        return res.json()
    } catch (error) {
        console.error('Get stats failed:', error)
        return null
    }
}

// Projects CRUD
export async function getAllProjects(): Promise<any[]> {
    try {
        // Fetching with default 'en' locale for list view
        const res = await fetch(`${API_URL}/api/v1/projects?lang=en`)
        if (!res.ok) return []
        return res.json()
    } catch (error) {
        console.error('Get all projects failed:', error)
        return []
    }
}

export async function getProject(id: string): Promise<Project | null> {
    try {
        const res = await fetch(`${API_URL}/api/admin/projects/${id}`)
        if (!res.ok) return null
        return res.json()
    } catch (error) {
        console.error('Get project failed:', error)
        return null
    }
}

export async function createProject(formData: FormData): Promise<boolean> {
    try {
        const res = await fetch(`${API_URL}/api/admin/projects`, {
            method: 'POST',
            body: formData, // Browser sets Content-Type to multipart/form-data automatically
        })
        return res.ok
    } catch (error) {
        console.error('Create project failed:', error)
        return false
    }
}

export async function updateProject(id: string, formData: FormData): Promise<boolean> {
    try {
        const res = await fetch(`${API_URL}/api/admin/projects/${id}`, {
            method: 'PUT',
            body: formData,
        })
        return res.ok
    } catch (error) {
        console.error('Update project failed:', error)
        return false
    }
}

export async function deleteProject(id: string): Promise<boolean> {
    try {
        const res = await fetch(`${API_URL}/api/admin/projects/${id}`, {
            method: 'DELETE',
        })
        return res.ok
    } catch (error) {
        console.error('Delete project failed:', error)
        return false
    }
}
