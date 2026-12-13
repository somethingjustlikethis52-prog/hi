"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function MockCheckoutContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "unknown";

  const handleMockPayment = () => {
    // Simulate successful payment
    window.location.href = `/success?orderId=${orderId}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-cream-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="text-6xl mb-4">🎅</div>
        <h1 className="text-2xl font-bold text-red-800 mb-2">Mock Payment</h1>
        <p className="text-gray-600 mb-6">
          This is a demo checkout page. In production, this would show the Waffo Pancake payment form.
        </p>

        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
          <p className="text-sm text-gray-500 mb-1">Order ID</p>
          <p className="font-mono text-sm">{orderId}</p>
        </div>

        <button
          onClick={handleMockPayment}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
        >
          Simulate Payment ($19 USD)
        </button>

        <p className="text-xs text-gray-500 mt-4">
          Click to simulate a successful payment and see the success page.
        </p>
      </div>
    </div>
  );
}

export default function MockCheckoutPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <MockCheckoutContent />
    </Suspense>
  );
}
