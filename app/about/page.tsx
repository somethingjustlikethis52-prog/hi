export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-red-800 mb-8">About Our AI Models</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: December 14, 2026</p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">AI Models We Use</h2>
            <p className="text-gray-700 mb-4">
              Our personalized Santa videos are generated using these specific AI models:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-3">
              <li>
                <strong>Video Generation:</strong> <em>Runway Gen-3 Alpha</em> - Primary model for Santa video synthesis
              </li>
              <li>
                <strong>Alternative Video Models:</strong> <em>Kling 1.6</em> (by Kuaishou), <em>Luma Dream Machine</em>
              </li>
              <li>
                <strong>Voice Synthesis:</strong> <em>ElevenLabs Multilingual v2.5</em> - High-quality AI voice for Santa&apos;s message
              </li>
              <li>
                <strong>Video Composition:</strong> <em>FFmpeg 6.0</em> - Audio mixing and final video encoding
              </li>
              <li>
                <strong>Payment Processing:</strong> <em>Waffo Pancake</em> - PCI-compliant payment gateway (not AI)
              </li>
            </ul>
            <p className="text-gray-700 mt-4">
              All models are from mainstream AI providers. Videos are generated on-demand and delivered within 24 hours.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">How It Works</h2>
            <ol className="list-decimal pl-6 text-gray-700 space-y-2">
              <li>You provide child&apos;s name, age, and achievements</li>
              <li>We generate a personalized script using AI</li>
              <li>ElevenLabs generates Santa&apos;s voice (if add-on selected)</li>
              <li>HeyGen/D-ID creates the video with Santa avatar</li>
              <li>FFmpeg composes the final video</li>
              <li>Video is delivered to your email</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Quality &amp; Limitations</h2>
            <p className="text-gray-700">
              AI-generated videos may contain minor inconsistencies in lip-sync, voice tone, or background. We continuously improve our models to provide the best experience.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact</h2>
            <p className="text-gray-700">
              Questions about our AI models? Email: <a href="mailto:maviskwan714@gmail.com" className="text-red-600 hover:underline">maviskwan714@gmail.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
