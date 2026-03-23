import { SecretClient } from "@azure/keyvault-secrets";
import { ClientSecretCredential } from "@azure/identity";

export class AzureKeyVaultFactory {
  private static readonly keyVaultUri = "https://kv-qap-int.vault.azure.net/";

  private static _clientId: string = "xxxxxxxxxxxxxxxxxxxxxxxx";
  private static _clientSecret: string = "xxxxxxxxxxxxxxxxxx";
  private static _tenantId: string = "xxxxxxxxxxxxx";

  /**
   * Get secret from Azure Key Vault
   */
  public static async getAzureKey(vaultKey: string): Promise<string> {
    let secret: string = "";

    try {
      const credential = new ClientSecretCredential( this._tenantId,  this._clientId,   this._clientSecret   );

      const client = new SecretClient(this.keyVaultUri, credential);

      const response = await client.getSecret(vaultKey);
      secret = response.value || "";

    } catch (error: any) {
      console.error(
        `Error occurred during reading from Azure Key Vault: ${error.message}`
      );
      throw error;
    }

    return secret;
  }


}