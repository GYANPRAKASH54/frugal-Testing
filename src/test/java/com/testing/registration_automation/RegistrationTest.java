package com.testing.registration_automation;

import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import org.testng.annotations.*;
import io.github.bonigarcia.wdm.WebDriverManager;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.time.Duration;

public class RegistrationTest {

    WebDriver driver;
    WebDriverWait wait;

    @BeforeClass
    public void setup() {
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        driver.get("http://127.0.0.1:5500/registration-system/index.html"); 
        System.out.println("Title: " + driver.getTitle());
        System.out.println("URL: " + driver.getCurrentUrl());
    }
    @Test(priority = 1)
    public void negativeTest_MissingLastName() throws IOException {

        try {
            driver.navigate().refresh();

            driver.findElement(By.id("firstName")).sendKeys("Gyan");
            driver.findElement(By.id("email")).sendKeys("gyan@test.com");
            driver.findElement(By.id("phone")).sendKeys("8210895737");
            driver.findElement(By.id("age")).sendKeys("22");

            driver.findElement(By.id("genderMale")).click();

            driver.findElement(By.id("address")).sendKeys("123 Main Street, Patna");

            new Select(driver.findElement(By.id("country"))).selectByVisibleText("India");
            wait.until(ExpectedConditions.elementToBeClickable(By.id("state")));
            new Select(driver.findElement(By.id("state"))).selectByIndex(1);

            wait.until(ExpectedConditions.elementToBeClickable(By.id("city")));
            new Select(driver.findElement(By.id("city"))).selectByIndex(1);

            driver.findElement(By.id("password")).sendKeys("Gyan@1234");
            driver.findElement(By.id("confirmPassword")).sendKeys("Gyan@1234");

            driver.findElement(By.id("terms")).click();

            driver.findElement(By.id("submitBtn")).click();

            WebElement errorAlert = wait.until(
                    ExpectedConditions.visibilityOfElementLocated(By.id("errorAlert"))
            );

            System.out.println("✅ Error message displayed: " + errorAlert.getText());

            takeScreenshot("error-state.png");

        } catch (Exception e) {
            System.out.println("❌ Negative Test Failed: " + e.getMessage());
            takeScreenshot("failure-negative.png");
            throw e;
        }
    }

    @Test(priority = 2)
    public void positiveTest_Success() throws IOException {

        try {
            driver.navigate().refresh();

            driver.findElement(By.id("firstName")).sendKeys("Gyan");
            driver.findElement(By.id("lastName")).sendKeys("Prakash");
            driver.findElement(By.id("email")).sendKeys("gyanp2552@gmail.com");
            driver.findElement(By.id("phone")).sendKeys("8210895737");
            driver.findElement(By.id("genderMale")).click();

            new Select(driver.findElement(By.id("country"))).selectByVisibleText("India");

            wait.until(ExpectedConditions.elementToBeClickable(By.id("state")));
            new Select(driver.findElement(By.id("state"))).selectByIndex(1);

            wait.until(ExpectedConditions.elementToBeClickable(By.id("city")));
            new Select(driver.findElement(By.id("city"))).selectByIndex(1);

            driver.findElement(By.id("password")).sendKeys("Gyan@1234");
            driver.findElement(By.id("confirmPassword")).sendKeys("Gyan@1234");
            driver.findElement(By.id("terms")).click();

            driver.findElement(By.id("submitBtn")).click();

            WebElement successAlert = wait.until(
                    ExpectedConditions.visibilityOfElementLocated(By.id("successAlert"))
            );

            System.out.println("✅ Success Message Displayed: " + successAlert.getText());

            takeScreenshot("success-state.png");

        } catch (Exception e) {
            System.out.println("❌ Test Failed Due To: " + e.getMessage());
            takeScreenshot("failure.png");
            throw e;
        }
    }
    @Test(priority = 3)
    public void formLogicTest() {

        driver.navigate().refresh();

        new Select(driver.findElement(By.id("country"))).selectByVisibleText("India");
        wait.until(ExpectedConditions.elementToBeClickable(By.id("state")));

        driver.findElement(By.id("password")).sendKeys("123");
        System.out.println("Password Strength Text: " +
                driver.findElement(By.id("passwordStrength")).getText());

        driver.findElement(By.id("confirmPassword")).sendKeys("wrongpass");
        driver.findElement(By.id("submitBtn")).click();

        wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("errorAlert")));
    }

    public void takeScreenshot(String fileName) throws IOException {
        TakesScreenshot ts = (TakesScreenshot) driver;
        File src = ts.getScreenshotAs(OutputType.FILE);
        Files.copy(src.toPath(), new File(fileName).toPath());
    }

    @AfterClass
    public void tearDown() throws InterruptedException {
        Thread.sleep(3000);
        driver.quit();
    }
}
