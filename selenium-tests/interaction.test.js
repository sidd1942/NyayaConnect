
const { Builder, By, until } = require("selenium-webdriver");
const fs = require("fs");
const path = require("path");

async function runTests() {

    const driver = await new Builder()
        .forBrowser("chrome")
        .build();

    const folder = path.join(__dirname, "screenshot of interaction");

    fs.mkdirSync(folder, { recursive: true });

    // SCREENSHOT FUNCTION
    async function capture(name) {

        try {

            await driver.sleep(1000);

            const image = await driver.takeScreenshot();

            if (!image || typeof image !== "string") {
                throw new Error("Screenshot data is empty");
            }

            const buffer = Buffer.from(image, "base64");

            // Validate PNG signature
            const isPNG =
                buffer.length > 8 &&
                buffer[0] === 0x89 &&
                buffer[1] === 0x50 &&
                buffer[2] === 0x4E &&
                buffer[3] === 0x47;

            if (!isPNG) {
                throw new Error("Invalid PNG image data");
            }

            const filePath = path.join(
                folder,
                name + ".png"
            );

            fs.writeFileSync(filePath, buffer);

            const stats = fs.statSync(filePath);

            if (stats.size === 0) {
                throw new Error("Screenshot file is empty");
            }

            console.log(
                "SCREENSHOT SAVED:",
                name,
                "|",
                stats.size,
                "bytes"
            );

        } catch (error) {

            console.error(
                "SCREENSHOT ERROR:",
                error.message
            );

            throw error;
        }
    }

    try {

        // =================================
        // TEST 1: LOGIN INTERACTION
        // =================================

        console.log("\nTEST 1: LOGIN");

        await driver.get("http://localhost:5173/login");

        await driver.wait(
            until.elementLocated(By.css("form.authform")),
            10000
        );

        const loginFields = await driver.findElements(
            By.css("form.authform input")
        );

        if (loginFields.length < 2) {
            throw new Error("Login fields not found");
        }

        await loginFields[0].sendKeys(
            "invalid@example.com"
        );

        await loginFields[1].sendKeys(
            "WrongPassword123"
        );

        await capture("01-login-before-submit");

        await driver.findElement(
            By.css("form.authform button[type='submit']")
        ).click();

        await driver.sleep(2000);

        await capture("02-login-after-submit");

        console.log("LOGIN INTERACTION COMPLETED");


        // =================================
        // TEST 2: REGISTRATION INTERACTION
        // =================================

        console.log("\nTEST 2: REGISTRATION");

        await driver.get("http://localhost:5173/register");

        await driver.wait(
            until.elementLocated(By.css("form.authform")),
            10000
        );

        const regFields = await driver.findElements(
            By.css("form.authform input")
        );

        if (regFields.length < 5) {
            throw new Error("Registration fields not found");
        }

        await regFields[0].sendKeys("Selenium Test");

        await regFields[1].sendKeys("9999999999");

        await regFields[2].sendKeys(
            "selenium@example.com"
        );

        await regFields[3].sendKeys("short");

        await regFields[4].sendKeys("short");

        await capture("03-registration-filled");

        // Click submit to trigger browser validation
        await driver.findElement(
            By.css("form.authform button[type='submit']")
        ).click();

        await driver.sleep(1000);

        await capture("04-registration-validation");

        console.log("REGISTRATION INTERACTION COMPLETED");


        // =================================
        // TEST 3: LEGAL RIGHTS SEARCH
        // =================================

        console.log("\nTEST 3: LEGAL RIGHTS");

        await driver.get("http://localhost:5173/rights");

        const rightsSearch = await driver.wait(
            until.elementLocated(
                By.css('input[aria-label="Search items"]')
            ),
            10000
        );

        await rightsSearch.sendKeys("education");

        await driver.sleep(1500);

        await capture("05-legal-rights-search");

        console.log("LEGAL RIGHTS SEARCH COMPLETED");


        // =================================
        // TEST 4: GOVERNMENT SCHEMES SEARCH
        // =================================

        console.log("\nTEST 4: GOVERNMENT SCHEMES");

        await driver.get("http://localhost:5173/schemes");

        const schemeSearch = await driver.wait(
            until.elementLocated(
                By.css('input[aria-label="Search items"]')
            ),
            10000
        );

        await schemeSearch.sendKeys("pension");

        await driver.sleep(1500);

        await capture("06-government-schemes-search");

        console.log("GOVERNMENT SCHEMES SEARCH COMPLETED");


        // =================================
        // TEST 5: CHATBOT INTERACTION
        // =================================

        console.log("\nTEST 5: CHATBOT");

        await driver.get("http://localhost:5173");

        const chatButton = await driver.wait(
            until.elementLocated(
                By.css("button.chat-launch")
            ),
            10000
        );

        await chatButton.click();

        const chatPanel = await driver.wait(
            until.elementLocated(
                By.css(
                    'section[aria-label="NyayaConnect assistant"]'
                )
            ),
            5000
        );

        const chatInput = await chatPanel.findElement(
            By.css('input[aria-label="Search assistant"]')
        );

        await chatInput.sendKeys(
            "What are my legal rights?"
        );

        await capture("07-chatbot-question");

        const sendButton = await chatPanel.findElement(
            By.css("form.chat-input button")
        );

        await sendButton.click();

        // Wait for chatbot response
        await driver.wait(async () => {

            const messages = await chatPanel.findElements(
                By.css(".chat-bubble.bot")
            );

            return messages.length >= 2;

        }, 15000);

        await capture("08-chatbot-response");

        console.log("CHATBOT INTERACTION COMPLETED");


        console.log("\nALL INTERACTIONS COMPLETED SUCCESSFULLY");

    } catch (error) {

        console.error("\nTEST EXECUTION ERROR:", error.message);

        try {
            await capture("FAILED-TEST");
        } catch (screenshotError) {
            console.error(screenshotError.message);
        }

    } finally {

        await driver.quit();

        console.log("\nSELENIUM TESTING FINISHED");

        console.log("Screenshots location:", folder);
    }
}

runTests();
