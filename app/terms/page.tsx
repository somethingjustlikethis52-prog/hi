export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-800 mb-8">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: January 2, 2027</p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Service Description</h2>
            <p className="text-gray-700">
              Magic Birthday Videos (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) provides personalized AI-generated birthday video messages. Customers provide information about the birthday child (name, age, special details), and we generate a personalized video message delivered via email.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Eligibility &amp; Account</h2>
            <p className="text-gray-700">
              You must be at least 18 years old to place an order. By ordering, you confirm you are the parent or legal guardian of the child featured in the video. No account is required to purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">3. Pricing &amp; Refunds</h2>
            <p className="text-gray-700">
              <strong>Base price:</strong> $19 USD per video. Add-ons available (birthday song +$5, sibling/friend +$8).
            </p>
            <p className="text-gray-700 mt-2">
              <strong>Refund Policy:</strong> We offer free redo or full refund if:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mt-2">
              <li>The video contains technical errors (wrong name, poor audio quality)</li>
              <li>Delivery fails due to our system error</li>
              <li>Video is not delivered within 24 hours of payment</li>
            </ul>
            <p className="text-gray-700 mt-2">
              Refunds are processed within 5-10 business days to the original payment method.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">4. AI-Generated Content &amp; IP</h2>
            <p className="text-gray-700">
              All videos are generated using specific AI models:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mt-2">
              <li><strong>Video Generation:</strong> Runway Gen-3 Alpha (primary), Kling 1.6, Luma Dream Machine</li>
              <li><strong>Voice Synthesis:</strong> ElevenLabs Multilingual v2.5</li>
              <li><strong>Video Composition:</strong> FFmpeg 6.0</li>
            </ul>
            <p className="text-gray-700 mt-2">
              You retain ownership of the information you provide. We grant you a personal, non-transferable license to use the generated video for personal, non-commercial purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Acceptable Use</h2>
            <p className="text-gray-700">
              You agree not to provide information that is:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mt-2">
              <li>False, misleading, or impersonating another person</li>
              <li>Offensive, defamatory, or harmful</li>
              <li>Intended to generate inappropriate content for children</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">6. Disclaimer &amp; Liability</h2>
            <p className="text-gray-700">
              Videos are AI-generated and may contain minor inaccuracies. We are not liable for any emotional distress, misunderstandings, or indirect damages arising from use of our service. Our liability is limited to the amount paid for the specific order.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Termination</h2>
            <p className="text-gray-700">
              We reserve the right to refuse service or terminate orders that violate these terms, with full refund provided.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">8. Contact</h2>
            <p className="text-gray-700">
              For questions or disputes, email us at: <a href="mailto:maviskwan714@gmail.com" className="text-purple-600 hover:underline">maviskwan714@gmail.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
