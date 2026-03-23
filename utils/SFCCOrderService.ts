import axios from "axios";
import { SFCCAccessTokenFactory } from "./SFCCAccessTokenFactory";

export class SFCCOrderService {
  private static readonly BASE_URL =
    "https://uat-na02.order.marykayintouch.com/s/marykayintouch-us/dw/shop/v20_8";

  /**
   * Search order by order number
   */
  public static async searchOrder(orderNo: string, app: string): Promise<any> {
    if (!orderNo) {
      throw new Error("orderNo is required");
    }

    // ✅ Step 1: Get Access Token
    const token = await SFCCAccessTokenFactory.generateSFCCAccessTokenByBYAapName(app);

    if (!token) {
      throw new Error("Failed to generate access token");
    }

    // ✅ Step 2: Build Request Body
    const requestBody = {
      count: 10,
      db_start_record_: 0,
      query: {
        bool_query: {
          must: [
            {
              term_query: {
                fields: ["orderNo"],
                operator: "is",
                values: [orderNo]
              }
            }
          ]
        }
      },
      select: "(hits.(data.(**)),count)",
      start: 0
    };

    try {
      // ✅ Step 3: Call API
      const response = await axios.post(
        `${this.BASE_URL}/order_search`,
        requestBody,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          }
        }
      );

      return response.data;

    } catch (error: any) {
      console.error(
        "SFCC Order Search Failed:",
        error.response?.data || error.message
      );
      throw error;
    }
  }
}