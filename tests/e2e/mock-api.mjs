import http from 'node:http'

const csrfToken = 'csrf-token'
const projects = [
    {
        id: 'project-1',
        slug: 'e2e-project',
        title: 'E2E Portfolio Project',
        description: 'Rendered from the mocked public API.',
        problem: 'Public project content needs stable rendering.',
        solution: 'Serve predictable API data during browser tests.',
        outcome: 'The project grid can be tested without a production backend.',
        technologies: ['Next.js', 'Go', 'PostgreSQL'],
        github_url: 'https://github.com/jamie10x',
        live_url: 'https://example.com',
        status: 'published',
        content: {
            en: {
                title: 'E2E Portfolio Project',
                description: 'Rendered from the mocked admin API.',
                problem: 'Public project content needs stable rendering.',
                solution: 'Serve predictable API data during browser tests.',
                outcome: 'The project grid can be tested without a production backend.',
            },
            uz: {},
            ru: {},
        },
        created_at: 1760000000,
        updated_at: 1760000000,
        image_url: '',
        image_webp_url: '',
        image_avif_url: '',
        thumbnail_url: '',
        is_featured: true,
    },
]

const awards = [
    {
        id: 'award-1',
        year: '2026',
        organization: 'E2E Org',
        icon_name: 'trophy',
        status: 'published',
        title: 'E2E Award',
        description: 'Award rendered from mock API.',
        content: {
            en: { title: 'E2E Award', description: 'Award rendered from mock API.' },
            uz: {},
            ru: {},
        },
        created_at: 1760000000,
        updated_at: 1760000000,
    },
]

const auditLogs = [
    {
        id: 'audit-1',
        actor: 'admin',
        action: 'login_success',
        resource_type: 'auth',
        resource_id: '',
        ip: '127.0.0.1',
        created_at: 1760000000,
    },
]

function json(res, status, body, extraHeaders = {}) {
    res.writeHead(status, {
        'content-type': 'application/json',
        'access-control-allow-origin': 'http://127.0.0.1:3000',
        'access-control-allow-credentials': 'true',
        'access-control-allow-headers': 'content-type,x-csrf-token',
        'access-control-allow-methods': 'GET,POST,PUT,DELETE,OPTIONS',
        ...extraHeaders,
    })
    res.end(JSON.stringify(body))
}

function readBody(req) {
    return new Promise(resolve => {
        let data = ''
        req.on('data', chunk => { data += chunk })
        req.on('end', () => resolve(data))
    })
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://127.0.0.1:8080')
    if (req.method === 'OPTIONS') return json(res, 204, {})
    if (url.pathname === '/ping') return json(res, 200, { message: 'pong' })

    if (url.pathname === '/api/auth/login' && req.method === 'POST') {
        await readBody(req)
        return json(res, 200, { message: 'Login successful', csrfToken }, {
            'set-cookie': [`admin_session=mock; Path=/`, `csrf_token=${csrfToken}; Path=/`],
        })
    }
    if (url.pathname === '/api/auth/me') return json(res, 200, { authenticated: true })
    if (url.pathname === '/api/auth/logout') return json(res, 200, { message: 'ok' })

    if (url.pathname === '/api/v1/projects') return json(res, 200, projects)
    if (url.pathname === '/api/v1/awards') return json(res, 200, awards)

    if (url.pathname === '/api/admin/stats') return json(res, 200, { projectCount: projects.length, awardCount: awards.length })
    if (url.pathname === '/api/admin/audit-logs') return json(res, 200, auditLogs)

    if (url.pathname === '/api/admin/projects' && req.method === 'GET') return json(res, 200, projects, { 'x-total-count': String(projects.length) })
    if (url.pathname === '/api/admin/projects' && req.method === 'POST') {
        await readBody(req)
        projects.unshift({
            ...projects[0],
            id: `project-${Date.now()}`,
            slug: 'created-e2e-project',
            content: {
                ...projects[0].content,
                en: { ...projects[0].content.en, title: 'Created E2E Project' },
            },
            status: 'draft',
        })
        return json(res, 201, projects[0])
    }
    if (url.pathname.startsWith('/api/admin/projects/')) {
        if (req.method === 'GET') return json(res, 200, projects[0])
        if (req.method === 'PUT') {
            await readBody(req)
            return json(res, 200, projects[0])
        }
        if (req.method === 'DELETE') return json(res, 200, { message: 'deleted' })
    }

    if (url.pathname === '/api/admin/awards' && req.method === 'GET') return json(res, 200, awards, { 'x-total-count': String(awards.length) })
    if (url.pathname === '/api/admin/awards' && req.method === 'POST') {
        await readBody(req)
        awards.unshift({ ...awards[0], id: `award-${Date.now()}`, year: '2027', status: 'draft' })
        return json(res, 201, awards[0])
    }
    if (url.pathname.startsWith('/api/admin/awards/')) {
        if (req.method === 'GET') return json(res, 200, awards[0])
        if (req.method === 'PUT') {
            await readBody(req)
            return json(res, 200, awards[0])
        }
        if (req.method === 'DELETE') return json(res, 200, { message: 'deleted' })
    }

    json(res, 404, { error: 'not found' })
})

server.listen(8080, '127.0.0.1')
