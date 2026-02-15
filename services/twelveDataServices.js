const axios = require("axios");

const BASE_URL = "https://api.twelvedata.com";

async function getGoldPrice() {
  try {
    const response = await axios.get(`${BASE_URL}/time_series`, {
      params: {
        symbol: "XAU/USD",
        interval: "1min",
        outputsize: 50,
        apikey: process.env.TWELVE_DATA_API_KEY
      }
    });

    return response.data;
  } catch (error) {
    console.error("Error fetch Twelve Data:", error.message);
    return null;
  }
}

module.exports = { getGoldPrice };
