import { Builder, By, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";
import fs from "fs";
import fetch from "node-fetch";

describe("Test: Eliminar nota", function () {
  this.timeout(30000);
  let driver;
  let noteId;

  before(async () => {
    const res = await fetch("http://localhost:3000/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Borrar!", content: "Eliminar" }),
    });
    const d = await res.json();
    noteId = d.id;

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

  it("Debe eliminar la nota correctamente", async () => {
    await fetch(`http://localhost:3000/api/notes/${noteId}`, {
      method: "DELETE",
    });

    await driver.get("http://localhost:3000");

    // Se espera que NO exista
    let exists = true;
    try {
      await driver.wait(
        until.elementLocated(By.xpath("//li[contains(text(), 'Borrar!')]")),
        3000
      );
    } catch {
      exists = false;
    }

    const img = await driver.takeScreenshot();
    fs.writeFileSync("./screenshots/delete_ok.png", img, "base64");

    if (exists) throw new Error("La nota todavía aparece, no se eliminó");
  });
});
