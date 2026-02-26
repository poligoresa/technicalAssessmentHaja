import { test, expect } from "@playwright/test";
import { InterestCalculatorPage } from "../pages/InteresetCalculatorPage";
import { LoginPage } from "../pages/LoginPage";
import { computeInterest } from "../utils/interest";
import { testScenarios } from "../utils/testData";

test.describe("Interest Calculator", () => {
  testScenarios.forEach(({ principal, rate, duration, expected }) => {
    test(`should calculate interest for principal: ${principal}, rate: ${rate}, duration: ${duration}`, async ({
      page,
    }) => {
      await page.goto("/");
      const loginPage = new LoginPage(page);
      await loginPage.login();
      const interestCalculator = new InterestCalculatorPage(page);

      await interestCalculator.calculateInterest(principal, rate, duration);
      if (principal == 0 || rate === "0%") {
        page.on("dialog", async (dialog) => {
          const message = dialog.message();
          console.log(`Dialog message: ${message}`);
          expect(message).toContain("Please fill in all fields.");
          await dialog.accept();
        });
      } else {
        const resultText =
          await interestCalculator.InteresetAmount.textContent();
        const totalAmountText =
          await interestCalculator.principalTotal.textContent();
        const result = parseFloat(
          resultText?.match(/[-+]?\d*\.?\d+/)?.[0] || "0",
        );
        const totalAmount = parseFloat(
          totalAmountText?.match(/[-+]?\d*\.?\d+/)?.[0] || "0",
        );
        const expectedInterest = computeInterest(
          principal,
          parseFloat(rate?.match(/[-+]?\d*\.?\d+/)?.[0] || "0"),
          duration,
        );
        const expectedTotal = principal + expectedInterest;
        console.log(
          `Expected Interest: ${expectedInterest}, Actual Interest: ${result}`,
        );
        console.log(
          `Expected Total: ${expectedTotal}, Actual Total: ${totalAmount}`,
        );

        expect(result).toBe(expectedInterest);
        expect(totalAmount).toBe(expectedTotal);
      }
    });
  });
});
