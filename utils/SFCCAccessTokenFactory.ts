import axios from "axios";
import { schedulingPolicy } from "node:cluster";
import { AzureKeyVaultFactory } from "./AzureKeyVaultFactory";
import { AccessTokenFactory } from "./AccessTokenFactory";
import { ConfigDictionary } from "./ConfigDictionary";
import { StorageKey } from "./StorageKey";

export class SFCCAccessTokenFactory {
  /**
   * Get access token using client credentials
   */
  private static readonly cloud = 'sfcc';
  public static async generateSFCCAccessTokenByBYAapName(app: string): Promise<string | null> {
    var accessToken = "";
    if (!app || !app.trim()) {
      throw new Error("App parameter is required");
    }
    if (app.includes("[Shop]")) {
      //upcomming
    }
    // ================= DATA / META =================
    else if (app.includes("[Data/Meta]")) {
      const appModified = app.replace("[Data/Meta]", "").toLowerCase();

      const clientId = await AzureKeyVaultFactory.getAzureKey(`clientId-${appModified}-${this.cloud.toLowerCase()}`, );

      const clientSecret = await AzureKeyVaultFactory.getAzureKey(`clientSecret-${appModified}-${this.cloud.toLowerCase()}`,);

      const authEndpoint = (await ConfigDictionary.Storage.get(StorageKey.AuthEndpointOcapiSfcc,)) ?? "";
      
      accessToken = (await AccessTokenFactory.getAccessTokenByClientIdAndClientSecret(authEndpoint, clientId, clientSecret, )) ?? "";
    }

    return accessToken;
  }
}
