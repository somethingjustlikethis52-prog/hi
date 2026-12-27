import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-red-800 mb-8 text-center">Pricing</h1>
        <p className="text-center text-gray-600 mb-12">
          Simple, transparent pricing for personalized Santa videos
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Base Package */}
          <div className="bg-white border-2 border-red-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Base Video</h2>
              <div className="text-5xl font-bold text-red-600 mb-2">$19</div>
              <p className="text-gray-500">USD per video</p>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Personalized Santa video</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Child&apos;s name mentioned</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Personal achievement included</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Delivery within 24 hours</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Downloadable MP4 file</span>
              </li>
            </ul>
            <Link
              href="/"
              className="block text-center bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full mt-6 transition-colors"
            >
              Order Now
            </Link>
          </div>

          {/* With Add-ons */}
          <div className="bg-gradient-to-br from-red-50 to-cream-50 border-2 border-red-300 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow relative">
            <div className="absolute -top-3 right-6 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
              Popular
            </div>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">With Add-ons</h2>
              <div className="text-5xl font-bold text-red-600 mb-2">$32</div>
              <p className="text-gray-500">USD (all included)</p>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Everything in Base Video</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span><strong>Santa Phone Call (+$5)</strong></span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span><strong>Second Child (+$8)</strong></span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Priority delivery</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Free redo if not satisfied</span>
              </li>
            </ul>
            <Link
              href="/"
              className="block text-center bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full mt-6 transition-colors"
            >
              Order Now
            </Link>
          </div>
        </div>

        {/* Add-ons Detail */}
        <div className="max-w-3xl mx-auto mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Individual Add-ons</h2>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-6 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-gray-800">Santa Phone Call</h3>
                <p className="text-gray-600 text-sm">Add a personal phone call from Santa</p>
              </div>
              <div className="text-2xl font-bold text-red-600">+$5</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-gray-800">Second Child</h3>
                <p className="text-gray-600 text-sm">Add another child to the same video</p>
              </div>
              <div className="text-2xl font-bold text-red-600">+$8</div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Pricing FAQ</h2>
          <div className="space-y-4">
            <div className="border-b pb-4">
              <h3 className="font-bold text-lg mb-2">Is there a refund policy?</h3>
              <p className="text-gray-600">Yes! Free redo or full refund if the video has technical issues or isn&apos;t delivered within 24 hours.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-bold text-lg mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-600">We accept all major credit cards (Visa, Mastercard, Amex) via Waffo Pancake secure checkout.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-bold text-lg mb-2">What AI models do you use?</h3>
              <p className="text-gray-600">
                We use <strong>Runway Gen-3 Alpha</strong> for video generation, <strong>ElevenLabs Multilingual v2.5</strong> for voice synthesis, and <strong>HeyGen</strong> for avatar animation. Full details on our{" "}
                <Link href="/about" className="text-red-600 hover:underline">About page</Link>.
              </p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-bold text-lg mb-2">Are there bulk discounts?</h3>
              <p className="text-gray-600">Contact us for orders of 10+ videos. We offer special pricing for families and organizations.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
