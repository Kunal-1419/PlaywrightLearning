import { type Locator, type Page } from "@playwright/test";

export class Demo_AutomationPages {
    readonly page: Page;
    readonly iFrameurl: string;
    readonly singleIFrameButton: Locator;
    readonly singleIFrameHeading: Locator;
    readonly singleIFrameInput: Locator;
    readonly nestedIFrameButton: Locator;
    readonly nestedIFrameFistLevelHeading: Locator;
    readonly nestedIFrameSecondLevelHeading: Locator;
    readonly nestedIFrameSecondLevelInput: Locator;
    readonly fileInput: Locator;
    readonly fileInputUrl: string;

    constructor(page: Page){
        this.page = page;
        this.iFrameurl = 'https://demo.automationtesting.in/Frames.html';
        this.singleIFrameButton = this.page.getByRole("link", {name: 'Single Iframe'});
        this.singleIFrameHeading = this.page.frameLocator('#singleframe').getByText('iFrame Demo');
        this.singleIFrameInput =  this.page.frameLocator('#singleframe').getByRole('textbox');
        this.nestedIFrameButton = this.page.getByRole('link', {name: 'Iframe with in an Iframe'});
        this.nestedIFrameFistLevelHeading = this.page.frameLocator('[src="MultipleFrames.html"]').getByText('Nested iFrames');
        this.nestedIFrameSecondLevelHeading = this.page.frameLocator('[src="MultipleFrames.html"]').frameLocator('[src="SingleFrame.html"]').getByText('iFrame Demo');
        this.nestedIFrameSecondLevelInput = this.page.frameLocator('[src="MultipleFrames.html"]').frameLocator('[src="SingleFrame.html"]').getByRole('textbox');
        this.fileInput = this.page.locator('input[type="file"]')
        this.fileInputUrl = 'https://demo.automationtesting.in/FileUpload.html';
    }
    async goto(page: Page, url: string){
        await page.goto(url, {waitUntil: 'domcontentloaded'});
    }
}