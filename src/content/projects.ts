import { Project } from '@/types/project'

export const projects: Project[] = [
    {
        slug: 'job-matching-platform',
        title: 'Job Matching Platform',
        description: 'High-concurrency hiring system matching 10k+ candidates efficiently.',
        details: {
            problem: 'Legacy system crashed under 500 concurrent requests during hiring fairs.',
            solution: 'Re-engineered microservices with Go, gRPC, and optimized Postgres queries.',
            outcome: 'Reduced latency by 40% and achieved 99.99% uptime during peak load.'
        },
        technologies: ['Go', 'gRPC', 'PostgreSQL', 'Docker', 'Redis'],
        githubUrl: 'https://github.com/jamshiddevuz/job-match',
        liveUrl: 'https://demo-job-match.com'
    },
    {
        slug: 'event-management-engine',
        title: 'Event Management Engine',
        description: 'Real-time ticketing engine handling massive traffic spikes.',
        details: {
            problem: 'Ticket overselling and database locks during high-demand artist releases.',
            solution: 'Implemented Node.js event loops, Redis queues for buffering, and AWS Lambda.',
            outcome: 'Zero downtime and 100% accurate ticket allocation for 50k+ concurrent users.'
        },
        technologies: ['Node.js', 'AWS Lambda', 'Redis', 'Terraform'],
        githubUrl: 'https://github.com/jamshiddevuz/event-engine',
        liveUrl: 'https://demo-events.com'
    },
    {
        slug: 'telegram-crypto-wallet',
        title: 'Telegram Crypto Wallet',
        description: 'Seamless crypto wallet integration directly within Telegram UI.',
        details: {
            problem: 'Users finding external wallet apps too complex and disconnected from chats.',
            solution: 'Built TWA (Telegram Web App) with React and Python backend interacting with TON SDK.',
            outcome: 'Reached 5k Daily Active Users in the first month with 4.8/5 user rating.'
        },
        technologies: ['React', 'Python', 'TON SDK', 'FastAPI'],
        githubUrl: 'https://github.com/jamshiddevuz/twa-wallet',
        liveUrl: 'https://t.me/demo_wallet_bot'
    },
    {
        slug: 'distributed-caching-layer',
        title: 'Distributed Caching Layer',
        description: 'Custom in-memory key-value store optimized for read-heavy workloads.',
        details: {
            problem: 'Off-the-shelf solutions had too much overhead for specific micro-services.',
            solution: 'Designed a custom sharding algorithm using Rust and Tokio for async I/O.',
            outcome: 'Achieved sub-millisecond response times for 95th percentile of requests.'
        },
        technologies: ['Rust', 'Tokio', 'Networking', 'Algorithms'],
        githubUrl: 'https://github.com/jamshiddevuz/cache-layer'
    }
]
