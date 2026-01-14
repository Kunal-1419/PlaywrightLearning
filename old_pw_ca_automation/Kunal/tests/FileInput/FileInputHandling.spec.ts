import {test, expect} from '@playwright/test';
import { Demo_AutomationPages } from '../helpers/Demo_AutomationPages';
import path, { dirname } from 'path';

test.only('Input file handling', async({page})=>{
    const demoAutomationPage = new Demo_AutomationPages(page);
    await demoAutomationPage.goto(page, demoAutomationPage.fileInputUrl);
    const files = [path.resolve(__dirname, '../helpers/DemoTestFiles/demo.txt'),
        path.resolve(__dirname, '../helpers/DemoTestFiles/demo2.txt')
    ];
    await demoAutomationPage.fileInput.setInputFiles(files);
    await page.waitForTimeout(5000);
});