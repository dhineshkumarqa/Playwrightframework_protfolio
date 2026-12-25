import {defineConfig} from '@playwright/test'
import 'dotenv/config';
export default defineConfig
({

    testDir: "./tests",
    timeout: 60*1000,

    expect:
    {
        timeout: 15000
    },

    fullyParallel: true,
    workers : 2,

    //retries: 2,
    reporter: 'html',
    
    use:
    {
        browserName : 'chromium',
        headless: !!process.env.CI,
        screenshot: 'only-on-failure',
        trace:'retain-on-failure',
        video: 'retain-on-failure',
        baseURL: process.env.BASE_URL
    }
})

