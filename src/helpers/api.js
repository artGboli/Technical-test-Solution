import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const API_URL = process.env.API_URL || "http://localhost:3100/api/3/campaigns";
const API_TOKEN = process.env.API_TOKEN || "mock-api-token";

/**
 * Fetch campaigns from the API.
 * @returns {Promise<Array>} List of campaigns
 */
export async function fetchCampaigns() {
  try {
    const response = await axios.get(API_URL, {
      headers: { "Api-Token": API_TOKEN },
    });
    const campaigns = response.data.campaigns || response.data || [];
    return campaigns;
  } catch (error) {
    console.error("Error fetching campaigns:", error.message);
    return [];
  }
}
