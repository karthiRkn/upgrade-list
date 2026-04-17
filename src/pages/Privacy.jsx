export default function Privacy() {
  return (
    <div className="bg-background text-text min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 font-heading">Privacy Policy</h1>
        
        <div className="space-y-6 text-muted leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-text mb-4 font-heading">Information We Collect</h2>
            <p>When you contact us through our website, we collect information such as your name, email address, phone number, and project details to respond to your inquiry.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text mb-4 font-heading">How We Use Your Information</h2>
            <p>We use the information you provide to:</p>
            <ul className="list-disc list-inside ml-4 mt-2 space-y-2">
              <li>Respond to your inquiries and provide quotes</li>
              <li>Communicate about your project</li>
              <li>Improve our services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text mb-4 font-heading">Data Security</h2>
            <p>We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text mb-4 font-heading">Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at hello@upgrade.agency</p>
          </section>

          <p className="text-sm mt-8">Last updated: 2025</p>
        </div>
      </div>
    </div>
  )
}
