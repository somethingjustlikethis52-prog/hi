export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-800 mb-8">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: January 2, 2027</p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Information We Collect</h2>
            <p className="text-gray-700">We collect the following information when you place an order:</p>
            <ul className="list-disc pl-6 text-gray-700 mt-2">
              <li><strong>Child&apos;s name</strong> - Used in the personalized video</li>
              <li><strong>Child&apos;s age</strong> - Used to tailor the message</li>
              <li><strong>Special details/description</strong> - Used to personalize the birthday message</li>
              <li><strong>Birthday wish or favorites (optional)</strong> - Used if provided</li>
              <li><strong>Parent email</strong> - Used to deliver the video</li>
              <li><strong>Payment information</strong> - Processed by Waffo (we don&apos;t store card details)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">2. How We Store &amp; Protect Data</h2>
            <p className="text-gray-700">
              Data is stored in encrypted databases. Access is limited to authorized personnel only. We use industry-standard security measures to protect against unauthorized access, alteration, or destruction of data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">3. Third-Party Sharing</h2>
            <p className="text-gray-700">We share data only with:</p>
            <ul className="list-disc pl-6 text-gray-700 mt-2">
              <li><strong>Waffo</strong> - Payment processing</li>
              <li><strong>AI service providers</strong> - Video and voice generation</li>
              <li><strong>Email service provider</strong> - Video delivery</li>
              <li><strong>Cloud storage</strong> - Video hosting</li>
            </ul>
            <p className="text-gray-700 mt-2">We do not sell or rent your data to third parties.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Your Rights</h2>
            <p className="text-gray-700">You have the right to:</p>
            <ul className="list-disc pl-6 text-gray-700 mt-2">
              <li><strong>Access</strong> - Request a copy of your data</li>
              <li><strong>Correct</strong> - Update inaccurate information</li>
              <li><strong>Delete</strong> - Request deletion of your data</li>
              <li><strong>Export</strong> - Receive your data in a portable format</li>
            </ul>
            <p className="text-gray-700 mt-2">
              To exercise these rights, email: <a href="mailto:maviskwan714@gmail.com" className="text-purple-600 hover:underline">maviskwan714@gmail.com</a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Data Retention</h2>
            <p className="text-gray-700">
              Order data is retained for 12 months after delivery. Video files are stored for 30 days then automatically deleted. You can request earlier deletion at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">6. Children&apos;s Privacy</h2>
            <p className="text-gray-700">
              We do not knowingly collect data directly from children. All information is provided by parents/guardians. Videos are for personal family use only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Contact</h2>
            <p className="text-gray-700">
              Privacy questions: <a href="mailto:maviskwan714@gmail.com" className="text-purple-600 hover:underline">maviskwan714@gmail.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
