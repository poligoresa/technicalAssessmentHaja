import { Page, Locator, expect } from "@playwright/test";

export class InterestCalculatorPage {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  get principalInput(): Locator {
    return this.page.locator("#customRange1");
  }

  get rateButton(): Locator {
    return this.page.locator("#dropdownMenuButton");
  }

  rateOption(rate: string): Locator {
    return this.page
      .locator(`input[type="checkbox"][id="rate-${rate}"][value="${rate}"]`)
      .first();
  }

  durationTab(type: "Daily" | "Monthly" | "Yearly"): Locator {
    return this.page.getByRole("link", { name: type, exact: true });
  }

  get consentCheckbox(): Locator {
    return this.page.locator(`#gridCheck1`);
  }

  get CalculatEbutton(): Locator {
    return this.page.locator(`button[onclick="calculateInterest()"]`);
  }

  get InteresetAmount(): Locator {
    return this.page.locator("#interestAmount");
  }

  get principalTotal(): Locator {
    return this.page.locator("#totalAmount");
  }
  async calculateInterest(
    principal: number,
    rate: string,
    duration: "Daily" | "Monthly" | "Yearly",
  ) {
    await this.principalInput.fill(principal.toString());
    if (rate !== "0%") {
      await this.rateButton.click();
      await this.rateOption(rate).check({ force: true });
    }
    await this.page.locator(`body`).click(); // Click outside to close the dropdown
    // await expect(this.rateButton).toContainText(rate);
    await this.durationTab(duration).click({ force: true });
    await this.consentCheckbox.check({ force: true });
    await this.CalculatEbutton.click();
    if (rate !== "0%") {
      await expect(this.InteresetAmount).toContainText(/\d/);
      await expect(this.principalTotal).toContainText(/\d/);
    }
  }
}
