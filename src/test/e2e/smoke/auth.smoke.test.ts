import { test, expect } from "@playwright/test";

test("logout", async ({ page, isMobile }) => {
  // Go to home page
  await page.goto("/");
  await expect(page.getByText("What's cooking?")).toBeVisible();

  // Click menu button if on mobile
  if (isMobile) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
  }

  // Click logout button
  await page.getByRole("button", { name: "Logout", exact: true }).click();

  // Redirected to login page
  await expect(page).toHaveURL(/\/login/);
  await expect(
    page.getByRole("heading", { name: "Welcome" }),
  ).toBeVisible();
});
