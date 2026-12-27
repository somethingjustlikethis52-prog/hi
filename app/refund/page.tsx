import Link from "next/link";

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-red-800 mb-8">Refund Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 27, 2026</p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Commitment</h2>
            <p className="text-gray-700">
              At AI Santa Videos, we want every family to have a magical Christmas experience. We stand behind the quality of our personalized videos and offer a fair refund policy to ensure your satisfaction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Refund Eligibility</h2>
            <p className="text-gray-700">We offer a <strong>full refund</strong> or <strong>free redo</strong> in the following situations:</p>
            <ul className="list-disc pl-6 text-gray-700 mt-2 space-y-2">
              <li>
                <strong>Technical Errors:</strong> The video contains wrong child name, incorrect age, poor audio quality, or other technical issues
              </li>
              <li>
                <strong>Delivery Failure:</strong> Video is not delivered within 24 hours of payment confirmation due to our system error
              </li>
              <li>
                <strong>Non-Delivery:</strong> Video fails to deliver due to our technical issues
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Refund Process</h2>
            <ol className="list-decimal pl-6 text-gray-700 mt-2 space-y-2">
              <li>
                Email us at <a href="mailto:maviskwan714@gmail.com" className="text-red-600 hover:underline">maviskwan714@gmail.com</a> with your order details
              </li>
              <li>
                Describe the issue you experienced
              </li>
              <li>
                We will respond within 24 hours with a resolution (redo or refund)
              </li>
              <li>
                If refund is approved, it will be processed within <strong>5-10 business days</strong> to your original payment method
              </li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Non-Refundable Situations</h2>
            <p className="text-gray-700">Refunds are <strong>not available</strong> for:</p>
            <ul className="list-disc pl-6 text-gray-700 mt-2 space-y-2">
              <li>Change of mind after video has been delivered successfully</li>
              <li>Incorrect information provided by the customer (wrong name, age, etc.)</li>
              <li>Subjective dissatisfaction with AI-generated content quality when no technical errors exist</li>
              <li>Orders completed more than 30 days ago</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Redo Policy</h2>
            <p className="text-gray-700">
              In many cases, we can offer a <strong>free redo</strong> instead of a refund. If the video has minor issues (wrong detail, style preference), we'll regenerate the video at no additional cost. Redos are typically completed within 24 hours.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact Us</h2>
            <p className="text-gray-700">
              For refund requests or questions about our policy, please contact us:
            </p>
            <ul className="list-none pl-6 text-gray-700 mt-2 space-y-2">
              <li><strong>Email:</strong> <a href="mailto:maviskwan714@gmail.com" className="text-red-600 hover:underline">maviskwan714@gmail.com</a></li>
              <li><strong>Response Time:</strong> Within 24 hours</li>
            </ul>
          </section>

          <section className="bg-red-50 border border-red-200 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-bold text-red-800 mb-2">Need Help?</h3>
            <p className="text-gray-700">
              We're here to help make this Christmas special for your family. If you have any concerns, don't hesitate to reach out. We'll work with you to find the best solution.
            </p>
          </section>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="text-red-600 hover:underline font-medium">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
