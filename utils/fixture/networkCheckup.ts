import {Page, test as standardTest } from '@playwright/test';
import os from 'os';
import { logger } from '../logger/logger';

type NetworkErros = {
    url:  string;
    status: number;
}

export const test = standardTest.extend<{pageWithNetworkChecks : Page}>({
    pageWithNetworkChecks : [async ({page}, use, testInfo) => {
        //setup
        let networkErros : NetworkErros[] = [];
        page.on('response', (response)=>{
            const url = response.url();
            const status =  response.status();
            logger.debug(`url : ${url}${os.EOL} status :${status}` );

            if (status >= 400){
                const errorRequest : NetworkErros = {
                    url, 
                    status
                }
                networkErros.push(errorRequest);
            }
        })

        await use(page);

        //teardown
        if(networkErros.length>=1){
            await testInfo.attach('network-request-erros.json', {
                body: JSON.stringify(networkErros, null, 2),
                contentType: 'application/json',
            });
            throw new Error(
                `Network Errers detected : ${networkErros.length}, `
            );
        }
    }, {auto: true}]
})

export { expect } from '@playwright/test'