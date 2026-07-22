import {    test, expect} from '@playwright/test';  


test ( 'GetByRole Practice - Heading ', async ({ page }) => {
    await page.goto('http://localhost:5000');

    const ServicesHeading = page.getByRole('heading', { name: 'Our Services         ' });
    await expect(ServicesHeading).toBeVisible();
});