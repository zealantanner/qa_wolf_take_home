// EDIT THIS FILE TO COMPLETE ASSIGNMENT QUESTION 1
const { chromium } = require("playwright");

async function sortHackerNewsArticles() {
    // launch browser
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    // go to Hacker News
    await page.goto("https://news.ycombinator.com/newest");

    // select row after post with class "athing submission"
    // for each post on the page
        // get the span with class "age"

        // save time from title
        // get the last string of numbers in title
        
            // for every post(except the first), expect the previous post to be newer

        // save previous date
        
        // repeat until end of page
            // click "more"
        // repeat until desired amount
    // close
}

(async () => {
    await sortHackerNewsArticles();
})();
