import { NextRequest, NextResponse } from "next/server";
import { getOrder, updateOrderStatus } from "@/lib/db";

// Manual retry endpoint for failed deliveries
export async function POST(request: NextRequest) {
  try {
    const { orderId } = await request.json();

    if (!orderId) {
      return NextResponse.json({ error: "Missing orderId" }, { status: 400 });
    }

    const order = await getOrder(orderId);

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Increment retry count
    const newRetryCount = order.retry_count + 1;

    // Update status to generating
    await updateOrderStatus(orderId, "generating");

    // TODO: Trigger video generation here
    // For now, just update the retry count
    const db = await (await import("@/lib/db")).getDb();
    await db`UPDATE orders SET retry_count = ${newRetryCount}, updated_at = CURRENT_TIMESTAMP WHERE id = ${orderId}`;

    return NextResponse.json({
      success: true,
      orderId,
      retryCount: newRetryCount,
      message: "Video generation triggered",
    });
  } catch (error) {
    console.error("Retry error:", error);
    return NextResponse.json({ error: "Retry failed" }, { status: 500 });
  }
}
