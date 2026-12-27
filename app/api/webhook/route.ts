import { NextRequest, NextResponse } from "next/server";
import { updateOrderStatus, getOrder } from "@/lib/db";
import { verifyWebhook } from "@waffo/pancake-ts";

// Webhook handler for Waffo payment notifications
export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get("x-waffo-signature");

    // Verify webhook signature (if in production)
    if (process.env.WAFFO_ENVIRONMENT === "prod" && signature) {
      try {
        // verifyWebhook throws if invalid, returns event if valid
        verifyWebhook(body, signature, { environment: "prod" });
      } catch (error) {
        console.error("Webhook verification error:", error);
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
      }
    }

    const event = JSON.parse(body);

    // Handle payment success
    if (event.type === "payment.success" || event.type === "order.paid") {
      const orderId = event.data?.orderMerchantExternalId || event.data?.orderId;

      if (orderId) {
        // Update order status to paid
        await updateOrderStatus(orderId, "paid");

        // TODO: Trigger video generation here
        // For now, just mark as paid so admin can manually process
        console.log(`Order ${orderId} marked as paid - ready for video generation`);
      }
    }

    // Handle payment failure
    if (event.type === "payment.failed" || event.type === "order.failed") {
      const orderId = event.data?.orderMerchantExternalId || event.data?.orderId;

      if (orderId) {
        await updateOrderStatus(orderId, "failed");
        console.log(`Order ${orderId} marked as failed`);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
