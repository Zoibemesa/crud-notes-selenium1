import { Builder, By } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import fs from "fs";

describe("Test Negativo: Crear nota sin título", function () {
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

  it("No debe permitir crear nota sin título", async () => {
    await driver.get("http://localhost:3000");

    await driver.findElement(By.id("content")).sendKeys("Contenido sin título");

    const img1 = await driver.takeScreenshot();
    fs.writeFileSync("./screenshots/neg_1_form.png", img1, "base64");

    await driver.findElement(By.css("form button[type='submit']")).click();

    const img2 = await driver.takeScreenshot();
    fs.writeFileSync("./screenshots/neg_2_after_click.png", img2, "base64");
  });
});
