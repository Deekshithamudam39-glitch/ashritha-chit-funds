import {test,expect} from "@playwright/test";
test("homepage links to core sections",async({page})=>{await page.goto("/");await expect(page.getByRole("heading",{name:/Clarity in every commitment/i})).toBeVisible();await page.getByRole("link",{name:/Understand how it works/i}).click();await expect(page).toHaveURL(/how-it-works/);});
test("examples calculator shows illustrative net amount",async({page})=>{await page.goto("/examples/");await expect(page.locator("strong.text-teal", { hasText: "₹88,000" })).toBeVisible();});
test("branch samples are explicitly fictional",async({page})=>{await page.goto("/branches/");await expect(page.getByText(/fictional sample directory entry/i).first()).toBeVisible();});
