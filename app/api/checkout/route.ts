import { NextRequest, NextResponse } from "next/server";
import { createOrder, getDb, updateOrderStatus } from "@/lib/db";
import { getWaffoClient, isWaffoConfigured } from "@/lib/waffo";
import { validateOrderContent } from "@/lib/prompt-screening";
import { randomUUID } from "crypto";

export async function POST(request: NextRequest) {
  try {
    // Initialize database
    const db = await getDb();

    // Check if orders are paused
    if (process.env.ORDERS_PAUSED === "true") {
      return NextResponse.json(
        { error: "Orders are temporarily paused. Please try again later." },
        { status: 429 }
      );
    }

    // Check daily order limit
    const maxOrders = parseInt(process.env.MAX_ORDERS_PER_DAY || "10");
    const today = new Date().toISOString().split("T")[0];
    const todayOrdersResult = await db`
      SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = ${today}
    ` as any[];
    const todayOrders = { count: Number(todayOrdersResult[0].count) };

    if (todayOrders.count >= maxOrders) {
      return NextResponse.json(
        { error: `Daily order limit reached (${maxOrders}). Please try again tomorrow.` },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Validate required fields
    const {
      childName,
      childAge,
      achievement,
      petOrWish,
      email,
      addCall,
      addSecondChild,
      secondChildName,
      secondChildAge,
    } = body;

    if (!childName || !childAge || !achievement || !email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Screen user content for safety before processing
    const contentValidation = await validateOrderContent({
      childName,
      achievement,
      petOrWish: petOrWish || undefined,
      secondChildName: secondChildName || undefined,
    });

    if (!contentValidation.valid) {
      return NextResponse.json(
        { error: contentValidation.message || "Content screening failed" },
        { status: 400 }
      );
    }

    // Calculate total
    const basePrice = 19;
    const callPrice = 5;
    const secondChildPrice = 8;

    const total = basePrice + (addCall ? callPrice : 0) + (addSecondChild ? secondChildPrice : 0);

    // Generate order ID
    const orderId = `ORD_${randomUUID().slice(0, 16)}`;

    // Save order to database
    const now = new Date().toISOString();
    await createOrder({
      id: orderId,
      child_name: childName,
      child_age: parseInt(childAge),
      achievement,
      pet_or_wish: petOrWish || undefined,
      email,
      add_call: !!addCall,
      add_second_child: !!addSecondChild,
      second_child_name: secondChildName || undefined,
      second_child_age: secondChildAge ? parseInt(secondChildAge) : undefined,
      total_amount: total,
      currency: "USD",
      payment_status: "pending",
      retry_count: 0,
      created_at: now,
      updated_at: now,
    });

    // Check if Waffo is configured
    if (!isWaffoConfigured()) {
      // Mock checkout for development
      return NextResponse.json({
        orderId,
        checkoutUrl: `/checkout/mock?orderId=${orderId}`,
        mock: true,
        message: "Waffo not configured - using mock checkout",
      });
    }

    // Create real Waffo checkout session
    const client = getWaffoClient();
    const storeId = process.env.WAFFO_STORE_ID!;
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    // Waffo only supports single product per checkout
    // Use the base product and include add-ons in metadata
    const session = await client.checkout.anonymous.create(
      {
        productId: process.env.BASE_VIDEO_ID!,
        currency: "USD",
        buyerEmail: email,
        successUrl: `${baseUrl}/success?orderId=${orderId}`,
        orderMerchantExternalId: orderId,
        metadata: {
          orderId,
          childName,
          childAge,
          addCall: addCall ? "yes" : "no",
          addSecondChild: addSecondChild ? "yes" : "no",
          totalAmount: total.toString(),
        },
      },
      { idempotencyKey: `MER_${process.env.WAFFO_MERCHANT_ID}-${orderId}` }
    );

    // Update order with Waffo session info
    await updateOrderStatus(orderId, "pending", {
      checkout_session_id: session.sessionId,
    });

    return NextResponse.json({
      orderId,
      checkoutUrl: session.checkoutUrl,
      mock: false,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: `Failed to create order: ${errorMessage}` },
      { status: 500 }
    );
  }
}
