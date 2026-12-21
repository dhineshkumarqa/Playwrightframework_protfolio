import {defineConfig} from '@playwright/test'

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
        headless: false,
        screenshot: 'only-on-failure',
        trace:'retain-on-failure',
        video: 'retain-on-failure',
        baseURL:'https://rahulshettyacademy.com'
    }
})