import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-800 mb-8 text-center">Contact Us</h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          We&apos;re here to help make every birthday magical!
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Customer Service */}
          <div className="bg-white border-2 border-purple-200 rounded-2xl p-8 shadow-lg">
            <div className="text-4xl mb-4">📧</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Customer Service</h2>
            <p className="text-gray-600 mb-4">
              For order inquiries, technical issues, or general questions:
            </p>
            <a
              href="mailto:maviskwan714@gmail.com"
              className="block text-center bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full transition-colors"
            >
              Email Us
            </a>
            <p className="text-sm text-gray-500 text-center mt-4">
              Response time: Within 24 hours
            </p>
          </div>

          {/* Refund Requests */}
          <div className="bg-white border-2 border-purple-200 rounded-2xl p-8 shadow-lg">
            <div className="text-4xl mb-4">💰</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Refund Requests</h2>
            <p className="text-gray-600 mb-4">
              For refund or redo requests, please include your order details:
            </p>
            <Link
              href="/refund"
              className="block text-center bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full transition-colors"
            >
              View Refund Policy
            </Link>
            <p className="text-sm text-gray-500 text-center mt-4">
              Refunds processed within 5-10 business days
            </p>
          </div>
        </div>

        {/* FAQ Quick Links */}
        <div className="max-w-3xl mx-auto mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Quick Links</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Link
              href="/pricing"
              className="bg-white border border-purple-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
            >
              <h3 className="font-bold text-purple-800 mb-2">💲 Pricing</h3>
              <p className="text-sm text-gray-600">View our plans</p>
            </Link>
            <Link
              href="/terms"
              className="bg-white border border-purple-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
            >
              <h3 className="font-bold text-purple-800 mb-2">📋 Terms</h3>
              <p className="text-sm text-gray-600">Service terms</p>
            </Link>
            <Link
              href="/privacy"
              className="bg-white border border-purple-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
            >
              <h3 className="font-bold text-purple-800 mb-2">🔒 Privacy</h3>
              <p className="text-sm text-gray-600">Privacy policy</p>
            </Link>
          </div>
        </div>

        {/* Business Hours */}
        <div className="max-w-3xl mx-auto mt-12 bg-purple-50 border border-purple-200 rounded-lg p-8 text-center">
          <h2 className="text-xl font-bold text-purple-800 mb-4">🕐 Response Times</h2>
          <div className="grid md:grid-cols-3 gap-6 text-gray-700">
            <div>
              <p className="font-bold">General Inquiries</p>
              <p className="text-sm">Within 24 hours</p>
            </div>
            <div>
              <p className="font-bold">Technical Issues</p>
              <p className="text-sm">Within 12 hours</p>
            </div>
            <div>
              <p className="font-bold">Refund Requests</p>
              <p className="text-sm">Within 24 hours</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="text-purple-600 hover:underline font-medium">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
