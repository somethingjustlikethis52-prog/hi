import { WaffoPancake } from "@waffo/pancake-ts";

// Initialize Waffo Pancake client
let client: WaffoPancake | null = null;

export function getWaffoClient() {
  if (!client) {
    const merchantId = process.env.WAFFO_MERCHANT_ID;
    const privateKey = process.env.WAFFO_PRIVATE_KEY;

    if (!merchantId || !privateKey) {
      throw new Error(
        "Waffo Pancake credentials not configured. " +
        "Please set WAFFO_MERCHANT_ID and WAFFO_PRIVATE_KEY in .env.local"
      );
    }

    client = new WaffoPancake({
      merchantId,
      privateKey,
    });
  }
  return client;
}

export function isWaffoConfigured() {
  return !!(process.env.WAFFO_MERCHANT_ID && process.env.WAFFO_PRIVATE_KEY);
}
