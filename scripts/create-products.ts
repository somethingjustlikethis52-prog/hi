import { WaffoPancake } from "@waffo/pancake-ts";
import { randomUUID } from "crypto";
import { config } from "dotenv";
import path from "path";

// Load .env.local
config({ path: path.resolve(process.cwd(), ".env.local") });

// Load environment variables
const merchantId = process.env.WAFFO_MERCHANT_ID;
const privateKey = process.env.WAFFO_PRIVATE_KEY;
const storeId = process.env.WAFFO_STORE_ID;

if (!merchantId || !privateKey || !storeId) {
  console.error("Missing environment variables. Check .env.local");
  process.exit(1);
}

const client = new WaffoPancake({
  merchantId,
  privateKey,
});

async function createProducts() {
  console.log("Creating products...\n");

  // Product 1: Base video - $19
  const baseVideo = await client.onetimeProducts.create(
    {
      storeId,
      name: "AI Santa Video - Base",
      description: "Personalized AI Christmas video with Santa calling your child by name",
      prices: { USD: { amount: "19.00", taxCategory: "digital_goods" } },
    },
    { idempotencyKey: `MER_${merchantId}-${randomUUID()}` }
  );
  console.log("✅ Base Video created:", baseVideo.product?.id);

  // Product 2: Phone call add-on - $5
  const phoneCall = await client.onetimeProducts.create(
    {
      storeId,
      name: "Santa Phone Call Add-on",
      description: "Add a personal phone call from Santa",
      prices: { USD: { amount: "5.00", taxCategory: "digital_goods" } },
    },
    { idempotencyKey: `MER_${merchantId}-${randomUUID()}` }
  );
  console.log("✅ Phone Call created:", phoneCall.product?.id);

  // Product 3: Second child add-on - $8
  const secondChild = await client.onetimeProducts.create(
    {
      storeId,
      name: "Second Child Add-on",
      description: "Add a second child to the same video",
      prices: { USD: { amount: "8.00", taxCategory: "digital_goods" } },
    },
    { idempotencyKey: `MER_${merchantId}-${randomUUID()}` }
  );
  console.log("✅ Second Child created:", secondChild.product?.id);

  console.log("\n📝 Save these Product IDs for later:");
  console.log(`BASE_VIDEO_ID=${baseVideo.data?.id}`);
  console.log(`PHONE_CALL_ID=${phoneCall.data?.id}`);
  console.log(`SECOND_CHILD_ID=${secondChild.data?.id}`);
}

createProducts().catch(console.error);
