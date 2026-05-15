module.exports = {
    ci: {
        collect: {
            startServerCommand: 'npm run start',
            startServerReadyPattern: 'Ready',
            url: [
                'http://127.0.0.1:3000/en',
                'http://127.0.0.1:3000/en/projects',
                'http://127.0.0.1:3000/en/contact',
            ],
            numberOfRuns: 1,
            settings: {
                preset: 'desktop',
                chromeFlags: '--headless=new --no-sandbox',
            },
        },
        assert: {
            assertions: {
                'categories:performance': ['warn', { minScore: 0.85 }],
                'categories:accessibility': ['warn', { minScore: 0.9 }],
                'categories:best-practices': ['warn', { minScore: 0.9 }],
                'categories:seo': ['warn', { minScore: 0.9 }],
                'first-contentful-paint': ['warn', { maxNumericValue: 2000 }],
                'largest-contentful-paint': ['warn', { maxNumericValue: 2800 }],
                'total-blocking-time': ['warn', { maxNumericValue: 250 }],
                'cumulative-layout-shift': ['warn', { maxNumericValue: 0.1 }],
                'resource-summary:script:size': ['warn', { maxNumericValue: 220000 }],
            },
        },
        upload: {
            target: 'temporary-public-storage',
        },
    },
}
