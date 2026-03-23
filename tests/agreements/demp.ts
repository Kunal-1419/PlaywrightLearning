import {test as base} from '@playwright/test'
import { logger } from '../../utils/logger/logger';

type MyFixture = {
    myFixture : void
}

export const test = base.extend<MyFixture>({
    myFixture: async ({}, use)=>{
//setup
    logger.info('Setting up things for test to run');

    // page.goto('uat.agree.com');

        await use();


        //teardown
    logger.info('Tearing down the things');


    }

})