import { test, expect } from "@playwright/test";
import { logger } from "../utils/logger/logger";
import { AzureKeyVaultFactory } from "../utils/AzureKeyVaultFactory";
import { AccessTokenFactory } from "../utils/AccessTokenFactory";
import { StorageKey } from "../utils/StorageKey";
import { ConfigDictionary } from "../utils/ConfigDictionary";
import { SFCCAccessTokenFactory } from "../utils/SFCCAccessTokenFactory";
import { SFCCOrderService } from "../utils/SFCCOrderService";


test("has title", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  logger.info(`Navigating to: https://playwright.dev/`);
  logger.step(`Navigating to: https://playwright.dev/`);
  logger.error(`Navigating to: https://playwright.dev/`);
  logger.debug(`Navigating to: https://playwright.dev/`);
  logger.warn(`Navigating to: https://playwright.dev/`);
  await expect(page).toHaveTitle(/Playwright/);
});

test("get started link", async ({ page }) => {
   var secNa1 =  await AzureKeyVaultFactory.getAzureKey("clientId-ocapi-na01-sfcc"); 
   var secNa2 =  await AzureKeyVaultFactory.getAzureKey("clientSecret-ocapi-na01-sfcc"); 
   var secEu1 =  await AzureKeyVaultFactory.getAzureKey("clientId-ocapi-eu01-sfcc"); 
   var secEu2 =  await AzureKeyVaultFactory.getAzureKey("clientSecret-ocapi-eu01-sfcc"); 
   logger.info(secEu1)
   logger.info(secEu2)
   logger.info(secNa1)
   logger.info(secNa2)
});


test("generate access token", async ({ page }) => {
  const authEndpoint = await ConfigDictionary.Storage.get(StorageKey.AuthEndpointOcapiSfcc)??"";
  var clientId = await AzureKeyVaultFactory.getAzureKey("clientId-ocapi-na02-sfcc");
  var clientSecret = await AzureKeyVaultFactory.getAzureKey("clientSecret-ocapi-na02-sfcc");
  var acc = await AccessTokenFactory.getAccessTokenByClientIdAndClientSecret(authEndpoint,clientId,clientSecret) ??"";
  logger.info(acc)
});



test("generate access", async ({ page }) => {
  var acc = await SFCCOrderService.searchOrder("00083538","[Data/Meta]OCAPI-NA02")??"";
  logger.info(acc)
});
