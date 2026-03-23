import { StorageKey } from "./StorageKey";

export class ConfigDictionary {
  public static readonly Storage: ReadonlyMap<StorageKey, string> = new Map<StorageKey, string>([
    [StorageKey.AuthEndpointOcapiSfcc,    "https://account.demandware.com/dw/oauth2/access_token"],
  ]);
}