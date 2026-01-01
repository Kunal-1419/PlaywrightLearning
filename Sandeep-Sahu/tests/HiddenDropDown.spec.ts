import { test, expect } from '@playwright/test';
test('Hidden options Dropdown', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const logo = await page.getByAltText('company-branding');
    await expect(logo).toBeVisible();


    const usernameInput = await page.locator("(//p[@class='oxd-text oxd-text--p'])[1]").innerText();
    const PasswordInput = await page.locator("(//p[@class='oxd-text oxd-text--p'])[2]").innerText();
    console.log(usernameInput + " " + PasswordInput);
    const uI = usernameInput.split(":")[1].trim();
    const pI = PasswordInput.split(":")[1].trim();
    const username = await page.getByPlaceholder('Username').fill(uI)
    const password = await page.getByPlaceholder('Password').fill(pI)
    console.log(uI + "  " + pI)
    await page.getByRole('button', { name: 'Login' }).click();
    await page.locator("//span[normalize-space()='PIM']").click()
    await page.locator("(//i[@class='oxd-icon bi-caret-down-fill oxd-select-text--arrow'])[3]").click()
    await page.waitForSelector("//div[@role='listbox']//span")
    const options = await page.$$("//div[@role='listbox']//span");
    console.log(options.length)
    for(let i of options){
       const jobT =  await i.textContent();
        console.log(jobT)
        if(jobT?.includes('Automaton Tester')){
            await i.click();
            break;
        }
    }
    await page.waitForTimeout(8000);
})