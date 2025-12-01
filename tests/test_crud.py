from selenium import webdriver
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
import time

BASE_URL = "http://localhost:3000"

def get_driver():
    service = Service(ChromeDriverManager().install())
    options = webdriver.ChromeOptions()
    options.binary_location = "/usr/bin/google-chrome"
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--headless=new")
    return webdriver.Chrome(service=service, options=options)

def test_create_note():
    driver = get_driver()
    driver.get(BASE_URL)

    title_input = driver.find_element(By.ID, "title")
    content_input = driver.find_element(By.ID, "content")
    create_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")

    title_input.send_keys("Nota automática")
    content_input.send_keys("Contenido generado por Selenium")
    create_button.click()

    time.sleep(1)

    notes_list = driver.find_element(By.ID, "notesList").text

    assert "Nota automática" in notes_list

    driver.save_screenshot("tests/screenshots/create_note.png")
    driver.quit()
