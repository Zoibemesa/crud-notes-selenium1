import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import fs from "fs";

describe("Test: Crear nota", function () {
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

  it("Debe crear una nota correctamente", async () => {
    await driver.get("http://localhost:3000");

    await driver.findElement(By.id("title")).sendKeys("Nota Selenium");
    await driver.findElement(By.id("content")).sendKeys("Contenido de prueba");

    // Captura del formulario lleno
    const img1 = await driver.takeScreenshot();
    fs.writeFileSync("./screenshots/1_form_llenado.png", img1, "base64");

    // Hacer submit del formulario (el botón NO tiene ID)
    await driver.findElement(By.css("form button[type='submit']")).click();

    // Esperar que aparezca un <li> con el texto
    await driver.wait(
      until.elementLocated(
        By.xpath("//li[contains(text(), 'Nota Selenium')]")
      ),
      5000
    );

    // Captura de la nota creada
    const img2 = await driver.takeScreenshot();
    fs.writeFileSync("./screenshots/2_nota_creada.png", img2, "base64");
  });
});
