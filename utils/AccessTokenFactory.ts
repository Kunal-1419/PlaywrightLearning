import axios from "axios";

export class AccessTokenFactory {
  /**
   * Get access token using client credentials
   */
  public static async getAccessTokenByClientIdAndClientSecret( authEndpoint: string, clientId: string,  clientSecret: string  ): Promise<string | null> {
    // Sanitize endpoint (same as C#)
    authEndpoint = authEndpoint.replace(/\/\.\.\//g, "").replace(/\.\./g, "");

    try {
      const response = await axios.post(
        authEndpoint,
        new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          grant_type: "client_credentials",
        }),
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      if (response.status === 200) {
        return response.data.access_token;
      }

      return null;
    } catch (error: any) {
      console.error("Error fetching access token:", error.message);
      return null;
    }
  }
}