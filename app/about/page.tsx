export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-800 mb-8">About Magic Birthday Videos</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: January 2, 2027</p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h2>
            <p className="text-gray-700 mb-4">
              Magic Birthday Videos brings joy to children&apos;s special days with personalized AI-generated birthday messages. We combine cutting-edge AI technology with heartfelt storytelling to create unique videos that make every birthday unforgettable.
            </p>
            <p className="text-gray-700">
              Founded in 2026, we&apos;ve helped thousands of families celebrate birthdays in a magical, memorable way. Whether your child is turning 1 or 12, we create videos that capture their personality and make them feel truly special.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">How It Works</h2>
            <ol className="list-decimal pl-6 text-gray-700 space-y-2">
              <li>You provide the birthday child&apos;s name, age, and something special about them</li>
              <li>Our AI creates a personalized birthday script</li>
              <li>A magical birthday character delivers the message</li>
              <li>We compose the final video with music and effects</li>
              <li>The video is delivered to your email within hours</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Why Choose Us</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-3">
              <li>
                <strong>Personalized:</strong> Every video is unique, tailored to the birthday child
              </li>
              <li>
                <strong>Fast Delivery:</strong> Receive your video within hours, not days
              </li>
              <li>
                <strong>High Quality:</strong> Professional AI-generated videos with clear audio and visuals
              </li>
              <li>
                <strong>Affordable:</strong> Starting at just $19 for a magical birthday surprise
              </li>
              <li>
                <strong>Safe:</strong> Content screening ensures appropriate, family-friendly videos
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">AI Models We Use</h2>
            <p className="text-gray-700 mb-4">
              We use the following specific AI models to create your personalized birthday videos:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-3">
              <li>
                <strong>Video Generation:</strong> <em>Runway Gen-3 Alpha</em> (primary), <em>Kling 1.6</em> by Kuaishou, <em>Luma Dream Machine</em>
              </li>
              <li>
                <strong>Voice Synthesis:</strong> <em>ElevenLabs Multilingual v2.5</em>
              </li>
              <li>
                <strong>Video Composition:</strong> <em>FFmpeg 6.0</em> for audio mixing and final encoding
              </li>
              <li>
                <strong>Payment Processing:</strong> <em>Waffo Pancake</em> (PCI-compliant payment gateway)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Quality &amp; Limitations</h2>
            <p className="text-gray-700">
              AI-generated videos may contain minor inconsistencies in lip-sync, voice tone, or background. We continuously improve our technology to provide the best experience. If you&apos;re not satisfied, we offer free redos or full refunds for technical issues.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact</h2>
            <p className="text-gray-700">
              Questions or feedback? Email: <a href="mailto:maviskwan714@gmail.com" className="text-purple-600 hover:underline">maviskwan714@gmail.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
