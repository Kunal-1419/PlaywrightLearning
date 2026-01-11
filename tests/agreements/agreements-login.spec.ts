import { test, expect } from "@playwright/test";
import { loginToAgreements } from "../../helpers/agreementsAuthHelper";

test("User should login to Agreements portal", async ({ page }) => {
  await loginToAgreements(
    page,
    process.env.ADMIN_USER!,
    process.env.ADMIN_PASS!
  );

  await expect(page).toHaveURL(/agreements/i);
});
