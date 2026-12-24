
const { Builder, By, until } = require("selenium-webdriver");
const fs = require("fs");
const path = require("path");

const screenshotDir = path.join(__dirname, "screenshots");

if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
}

async function saveScreenshot(driver, filename) {
    const image = await driver.takeScreenshot();

    const filePath = path.join(screenshotDir, filename);

    fs.writeFileSync(filePath, image, "base64");

    console.log("Screenshot saved:", filename);
}

async function runTests() {

    const driver = await new Builder()
        .forBrowser("chrome")
        .build();

    const baseURL = "http://localhost:5173";

    let passed = 0;
    let failed = 0;

    async function testModule(name, filename, action) {

        console.log("\nTesting:", name);

        try {
            await action();

            await driver.sleep(800);

            await saveScreenshot(driver, filename);

            console.log("PASS:", name);
            passed++;

        } catch (error) {

            // Capture the screen even if the test fails
            try {
                await saveScreenshot(
                    driver,
                    filename.replace(".png", "-FAILED.png")
                );
            } catch (screenshotError) {
                console.log("Screenshot error:", screenshotError.message);
            }

            console.log("FAIL:", name);
            console.log(error.message);

            failed++;
        }
    }

    try {

        // 1. Homepage
        await testModule(
            "Homepage",
            "01-homepage.png",
            async () => {

                await driver.get(baseURL);

                await driver.wait(
                    until.elementLocated(By.css(".hero h1")),
                    10000
                );
            }
        );

        // 2. Login
        await testModule(
            "Login Module",
            "02-login.png",
            async () => {

                await driver.get(baseURL + "/login");

                await driver.wait(
                    until.elementLocated(
                        By.css(".authform h1")
                    ),
                    10000
                );
            }
        );

        // 3. Registration
        await testModule(
            "Registration Module",
            "03-registration.png",
            async () => {

                await driver.get(baseURL + "/register");

                await driver.wait(
                    until.elementLocated(
                        By.css(".authform h1")
                    ),
                    10000
                );
            }
        );

        // 4. Categories
        await testModule(
            "Categories Module",
            "04-categories.png",
            async () => {

                await driver.get(baseURL + "/categories");

                await driver.wait(
                    until.elementLocated(
                        By.css(".filterinput")
                    ),
                    10000
                );
            }
        );

        // 5. Legal Rights
        await testModule(
            "Legal Rights Module",
            "05-legal-rights.png",
            async () => {

                await driver.get(baseURL + "/rights");

                await driver.wait(
                    until.elementLocated(
                        By.css('input[aria-label="Search items"]')
                    ),
                    10000
                );
            }
        );

        // 6. Government Schemes
        await testModule(
            "Government Schemes Module",
            "06-government-schemes.png",
            async () => {

                await driver.get(baseURL + "/schemes");

                await driver.wait(
                    until.elementLocated(
                        By.css('input[aria-label="Search items"]')
                    ),
                    10000
                );
            }
        );

        // 7. Chatbot
        await testModule(
            "Chatbot Module",
            "07-chatbot.png",
            async () => {

                await driver.get(baseURL);

                const chatButton = await driver.wait(
                    until.elementLocated(
                        By.css("button.chat-launch")
                    ),
                    10000
                );

                await chatButton.click();

                await driver.wait(
                    until.elementLocated(
                        By.css(".chat-panel")
                    ),
                    5000
                );
            }
        );

    } finally {

        await driver.quit();

        console.log("\n========== TEST SUMMARY ==========");
        console.log("Total tests:", passed + failed);
        console.log("Passed:", passed);
        console.log("Failed:", failed);
        console.log("Screenshots folder:", screenshotDir);
        console.log("==================================");
    }

}

runTests().catch(error => {
    console.error("Test execution error:", error);
    process.exitCode = 1;
});
