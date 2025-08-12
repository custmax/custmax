import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - Custmax',
  description: 'Terms of Service for Custmax AI Code Generation Platform',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
          <div className="prose prose-invert max-w-none">
            <p className="text-gray-400 mb-6">
                Last updated: 2025-07-10
            </p>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">4. Account Registration</h2>
              <p className="text-gray-300 leading-relaxed">
                To access certain features of Custmax, you may be required to register for an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate and complete.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">5. Subscription and Payments</h2>
              <p className="text-gray-300 leading-relaxed">
                Some features of Custmax require a paid subscription. Payments are processed securely via Stripe. By subscribing, you authorize us to charge your payment method for recurring fees. All fees are non-refundable except as required by law.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">6. Acceptable Use</h2>
              <p className="text-gray-300 leading-relaxed">
                You agree not to use Custmax for any unlawful, harmful, or abusive purpose. You will not attempt to gain unauthorized access to any part of the platform or interfere with its operation.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">7. Intellectual Property</h2>
              <p className="text-gray-300 leading-relaxed">
                All content, trademarks, and intellectual property on Custmax are owned by Custmax or its licensors. You may use generated code for your own projects, but you may not resell or redistribute the platform or its content without permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">8. AI-Generated Content</h2>
              <p className="text-gray-300 leading-relaxed">
                Custmax uses AI to generate code and website content. While we strive for accuracy, you are responsible for reviewing and testing all generated output before use. Custmax is not liable for any errors or issues arising from AI-generated content.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">9. Termination</h2>
              <p className="text-gray-300 leading-relaxed">
                We reserve the right to suspend or terminate your access to Custmax at any time, with or without notice, for conduct that violates these terms or is otherwise harmful to the platform or other users.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">10. Limitation of Liability</h2>
              <p className="text-gray-300 leading-relaxed">
                Custmax is provided &quotas is&quot without warranties of any kind. We are not liable for any damages resulting from your use of the platform, including but not limited to loss of data, profits, or business interruption.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">11. Changes to Terms</h2>
              <p className="text-gray-300 leading-relaxed">
                We may update these Terms of Service from time to time. Continued use of Custmax after changes constitutes acceptance of the new terms. Please review this page periodically for updates.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">12. Contact Us</h2>
              <p className="text-gray-300 leading-relaxed">
                If you have any questions about these Terms, please contact us at hello@custmax.com.
              </p>
            </section>

            <footer className="mt-12 text-center text-gray-500 text-sm">
              &copy; 2025 CustMax. AI website builder and digital marketing platform. All rights reserved.
            </footer>

            {/* Add more sections as needed */}
          </div>
        </div>
      </div>
    </div>
  );
}