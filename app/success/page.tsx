"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "unknown";

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-cream-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-3xl font-bold text-green-600 mb-2">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">
          Thank you for your order. Santa is preparing a personalized video for your child.
        </p>

        <div className="bg-green-50 rounded-lg p-4 mb-6 text-left">
          <p className="text-sm text-gray-500 mb-1">Order ID</p>
          <p className="font-mono text-sm break-all">{orderId}</p>
        </div>

        <div className="space-y-3 text-left text-sm text-gray-600 mb-6">
          <p>✓ Your order has been received</p>
          <p>✓ Payment confirmed</p>
          <p>✓ Santa is preparing the personalized video</p>
          <p className="font-bold text-green-700">📧 You will receive an email with the video within 24 hours</p>
          <p className="text-xs text-gray-500 mt-4">
            Download link expires in 30 days. Check spam folder if you don&apos;t see the email.
          </p>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-gray-700">
          <p className="font-bold mb-1">⚠️ Demo Mode</p>
          <p>This is a demo. In production, the video would be generated and emailed automatically.</p>
        </div>

        <a
          href="/"
          className="inline-block mt-6 text-red-600 hover:text-red-700 font-medium"
        >
          ← Back to Home
        </a>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
