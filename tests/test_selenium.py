from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
import time

def test_open_google():
    options = Options()
    options.add_argument("--headless=new")  # modo sin ventana
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")

    driver = webdriver.Chrome(options=options)

    driver.get("https://www.google.com")
    time.sleep(2)

    assert "Google" in driver.title

    driver.quit()
