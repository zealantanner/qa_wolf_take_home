// EDIT THIS FILE TO COMPLETE ASSIGNMENT QUESTION 1
const { chromium } = require("playwright");
const { expect } = require("playwright/test");



async function sortHackerNewsArticles(amountToVerify) {
    // launch browser
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    // go to Hacker News
    await page.goto("https://news.ycombinator.com/newest");

    let previousPostDate;
    // select row after post with class "athing submission"
    const elements = page.locator('tr.athing.submission + tr')
    // for each post on the page
    for (let i = 0; i < amountToVerify; i++) {
        const count = await elements.count()
        // get the span with class "age"
        const element = elements.nth(i % count).locator("span.age")

        // save time from title
        const text = await element.getAttribute("title")
        // get the last string of numbers in title
        let postDate = Number(text.match(/\d+$/)[0])
        
        if(previousPostDate !== undefined) {
            // for every post(except the first), expect the previous post to be newer
            expect(previousPostDate).toBeGreaterThanOrEqual(postDate)
        }

        // save previous date
        previousPostDate = postDate
        
        // repeat until end of page
        if(i % count === count-1) {
            // click "more"
            await page.locator('.morelink').click()
        }
        // repeat until desired amount
    }
    // close
    await browser.close()
}

(async () => {
    await sortHackerNewsArticles(100);
})();
