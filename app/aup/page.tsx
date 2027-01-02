export default function AUPPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-800 mb-8">AI-Generated Content Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: January 2, 2027</p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Prohibited Content</h2>
            <p className="text-gray-700">
              You agree NOT to provide information intended to generate content that is:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mt-2 space-y-2">
              <li><strong>Sexual/NSFW</strong> - Pornographic, sexually explicit, or suggestive content involving minors</li>
              <li><strong>Non-Consensual Intimate Imagery (NCII)</strong> - Any intimate or sexual content created without the explicit consent of all individuals depicted, including deepfake intimate imagery</li>
              <li><strong>Violence/Gore</strong> - Graphic violence, self-harm, or harm to children</li>
              <li><strong>Hate Speech</strong> - Content promoting hatred, discrimination, or harassment based on race, religion, gender, sexuality, or disability</li>
              <li><strong>Child Safety Violations</strong> - Any content that exploits, endangers, or sexualizes children (CSAM)</li>
              <li><strong>Deepfakes/Impersonation</strong> - Content impersonating real people without consent, or creating misleading deepfakes</li>
              <li><strong>Copyright/Trademark Infringement</strong> - Content violating others&apos; intellectual property rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Enforcement</h2>
            <p className="text-gray-700">
              If we detect or receive reports of prohibited content:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mt-2">
              <li>We will immediately delete the content</li>
              <li>We may suspend or terminate your account</li>
              <li>We will report illegal content (especially CSAM) to law enforcement</li>
              <li>No refund will be provided for orders violating this policy</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">3. Reporting Violations</h2>
            <p className="text-gray-700">
              To report content that violates this policy, email:
            </p>
            <p className="text-purple-600 mt-2">
              <a href="mailto:maviskwan714@gmail.com" className="hover:underline">maviskwan714@gmail.com</a>
            </p>
            <p className="text-gray-700 mt-2">
              Include: the order ID, description of the violation, and any supporting evidence.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Content Review</h2>
            <p className="text-gray-700">
              We reserve the right to review all generated content for policy compliance. Reviews are conducted by human moderators within 24 hours of generation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">5. User Responsibility</h2>
            <p className="text-gray-700">
              You are solely responsible for the information you provide. You confirm that all information is truthful, appropriate, and intended for legitimate personal use.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
