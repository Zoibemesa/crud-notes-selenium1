import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import { expect } from "chai";
import fs from "fs";

describe("Login del sistema", function () {
  this.timeout(30000);
  let driver;

  before(async () => {
    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(
        new chrome.Options()
          .addArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage")
      )
      .build();
  });

  after(async () => {
    if (driver) await driver.quit();
  });

  it("Debe permitir iniciar sesión correctamente", async () => {
    await driver.get("http://localhost:3000/login.html");

    // Llenar formulario
    await driver.findElement(By.id("username")).sendKeys("admin");
    await driver.findElement(By.id("password")).sendKeys("1234");

    // Captura 1
    const img1 = await driver.takeScreenshot();
    fs.writeFileSync("screenshots/login_1_form.png", img1, "base64");

    // Enviar formulario
    await driver.findElement(By.css("button[type='submit']")).click();

    // Esperar redirección a index.html
    await driver.wait(until.urlContains("index.html"), 5000);

    // Esperar que el título cambie
    const title = await driver.findElement(By.tagName("h1")).getText();

    // Captura 2
    const img2 = await driver.takeScreenshot();
    fs.writeFileSync("screenshots/login_2_logged.png", img2, "base64");

    expect(title).to.equal("Notas");
  });
});
