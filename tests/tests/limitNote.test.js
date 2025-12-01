import { Builder, By } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import fs from "fs";

describe("Test de límites: Nota muy larga", function () {
  this.timeout(30000);
  let driver;

  before(async () => {
    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(
        new chrome.Options().addArguments(
          "--headless",
          "--no-sandbox",
          "--disable-dev-shm-usage",
          "--disable-gpu",
          "--window-size=1920,1080"
        )
      )
      .build();
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it("Debe permitir o manejar notas extremadamente largas", async () => {
    await driver.get("http://localhost:3000");

    const longText = "A".repeat(2000);

    await driver.findElement(By.id("title")).sendKeys(longText);
    await driver.findElement(By.id("content")).sendKeys(longText);

    const img1 = await driver.takeScreenshot();
    fs.writeFileSync("./screenshots/limit_1.png", img1, "base64");

    await driver.findElement(By.css("button[type='submit']")).click();

    const img2 = await driver.takeScreenshot();
    fs.writeFileSync("./screenshots/limit_2.png", img2, "base64");
  });
});
