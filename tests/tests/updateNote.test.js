import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import fs from "fs";

describe("Test: Actualizar nota", function () {
  this.timeout(40000);
  let driver;

  before(async () => {
    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(
        new chrome.Options().addArguments(
          "--headless=new",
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

  it("Debe actualizar una nota correctamente", async () => {
    await driver.get("http://localhost:3000");

    // Crear nota inicial
    await driver.findElement(By.id("title")).sendKeys("Nota Original");
    await driver.findElement(By.id("content")).sendKeys("Contenido Original");
    await driver.findElement(By.css("button[type='submit']")).click();
    await driver.sleep(1000);

    // Captura 1
    const img1 = await driver.takeScreenshot();
    fs.writeFileSync("screenshots/1_nota_original.png", img1, "base64");

    // Obtener total de notas (ID aproximado)
    const initialList = await driver.findElements(By.css("#notesList li"));
    const newId = initialList.length;

    const newTitle = "Nota Actualizada";
    const newContent = "Contenido Modificado";

    // Ejecutar actualización vía fetch interno
    await driver.executeScript(
      (t, c, id) => {
        return fetch("http://localhost:3000/api/notes/" + id, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: t, content: c })
        });
      },
      newTitle,
      newContent,
      newId
    );

    await driver.sleep(1200);
    await driver.navigate().refresh();
    await driver.sleep(1000);

    // RE-OBTENER el último <li> (solución al StaleElementReferenceError)
    const updatedList = await driver.findElements(By.css("#notesList li"));
    const lastItem = updatedList[updatedList.length - 1];

    // Captura 2
    const img2 = await driver.takeScreenshot();
    fs.writeFileSync("screenshots/2_nota_actualizada.png", img2, "base64");

    const textAfter = await lastItem.getText();
    if (!textAfter.includes("Actualizada")) {
      throw new Error("La nota no se actualizó correctamente.");
    }
  });
});
