import { type FrameLocator, type Locator, type Page } from "@playwright/test";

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
    readonly singleframe: FrameLocator;
    readonly MultipleFramesLevelOne: FrameLocator;
    readonly MultipleFramesLevelTwo: FrameLocator;
    readonly MultipleFrameContainer: Locator;

    constructor(page: Page){
        this.page = page;
        this.singleframe = this.page.frameLocator('#singleframe');
        this.iFrameurl = 'https://demo.automationtesting.in/Frames.html';
        this.singleIFrameButton = this.page.getByRole("link", {name: 'Single Iframe'});
        this.singleIFrameHeading = this.singleframe.getByText('iFrame Demo');
        this.singleIFrameInput =  this.singleframe.getByRole('textbox');
        this.nestedIFrameButton = this.page.getByRole('link', {name: 'Iframe with in an Iframe'});
        this.MultipleFramesLevelOne = this.page.frameLocator('[src="MultipleFrames.html"]');
        this.nestedIFrameFistLevelHeading = this.MultipleFramesLevelOne.getByText('Nested iFrames');
        this.MultipleFramesLevelTwo = this.MultipleFramesLevelOne.frameLocator('[src="SingleFrame.html"]');
        this.nestedIFrameSecondLevelHeading = this.MultipleFramesLevelTwo.getByText('iFrame Demo');
        this.nestedIFrameSecondLevelInput = this.MultipleFramesLevelTwo.getByRole('textbox');
        this.fileInput = this.page.locator('input[type="file"]')
        this.fileInputUrl = 'https://demo.automationtesting.in/FileUpload.html';
        this.MultipleFrameContainer = this.page.locator('div#Multiple');
    }
    async goto(page: Page, url: string){
        await page.goto(url, {waitUntil: 'domcontentloaded'});
    }
}