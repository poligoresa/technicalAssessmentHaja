import { Page, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  private credentials = {
    user: { email: "haja_84@hotmail.com", password: "Bradada36848@" },
  };
  constructor(page: Page) {
    this.page = page;
  }

  emailTextBox() {
    return this.page.locator(`#UserName`);
  }
  passwordTextBox() {
    return this.page.locator(`#Password`);
  }
  loginButton() {
    return this.page.locator(`#login-submit`);
  }

  /** Perform Auth0 login inside popup / redirect flow. */
  async login() {
    const user = this.credentials["user"];
    await this.page.getByRole("button", { name: "Login" }).click();
    // await this.emailTextBox().waitFor({ state: "visible" });
    await this.emailTextBox().fill(user.email);
    const password = this.passwordTextBox();
    await password.fill(user.password);
    await this.loginButton().click();

    await expect(this.page).not.toHaveURL(/.*login/);
  }
}
