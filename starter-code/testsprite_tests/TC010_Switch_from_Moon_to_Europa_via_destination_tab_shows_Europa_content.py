import asyncio
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None

    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()

        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",         # Set the browser window size
                "--disable-dev-shm-usage",        # Avoid using /dev/shm which can cause issues in containers
                "--ipc=host",                     # Use host-level IPC for better stability
                "--single-process"                # Run the browser in a single process mode
            ],
        )

        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        context.set_default_timeout(5000)

        # Open a new page in the browser context
        page = await context.new_page()

        # Interact with the page elements to simulate user flow
        # -> Navigate to http://localhost:5500
        await page.goto("http://localhost:5500", wait_until="commit", timeout=10000)
        
        # -> Click the 'Destination' navigation link to open the destinations page (expect it to go to the Moon destination page).
        frame = context.pages[-1]
        # Click element
        elem = frame.locator('xpath=/html/body/header/nav/ul/li[2]/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        
        # -> Click the 'Europa' destination tab to open the Europa page (element index 317).
        frame = context.pages[-1]
        # Click element
        elem = frame.locator('xpath=/html/body/main/div/div/ul/li[3]/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        
        # --> Assertions to verify final state
        frame = context.pages[-1]
        # -> Verify text "Moon" is visible
        elem = frame.locator('xpath=/html/body/main/div/div/ul/li[1]/a').nth(0)
        assert await elem.is_visible(), 'Expected "Moon" tab to be visible'
        
        # -> Verify URL contains "/destination-europa.html"
        assert "/destination-europa.html" in frame.url, f'Unexpected URL: {frame.url}'
        
        # -> Verify text "Europa" is visible
        elem = frame.locator('xpath=/html/body/main/div/div/ul/li[3]/a').nth(0)
        assert await elem.is_visible(), 'Expected "Europa" tab to be visible'
        
        # -> Verify element "Destination description" is visible - NOT FOUND
        raise AssertionError('Destination description element not found on the page - cannot verify')
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    