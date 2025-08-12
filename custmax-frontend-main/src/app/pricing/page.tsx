'use client'
import { Button } from '@/components/ui/button';
import { PricingCards } from '@/components/payment/PricingCards';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from "next/image";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/90 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-800">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Image
                src="/custmax-logo.jpg" 
                width={160}
                height={40}
                alt="Custmax Logo" 
                className="w-40 h- rounded object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Start building for free, then upgrade to unlock more features and capabilities.
          </p>
        </div>

        <PricingCards />        {/* FAQ Section */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">
                Can I cancel my subscription at any time?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Yes, you can cancel your subscription at any time. You&apos;ll continue to have access to Pro features until the end of your billing period.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">
                What happens to my projects if I downgrade?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Your projects will remain accessible, but you&apos;ll be limited to the features available in your new plan. Private projects may become read-only if you downgrade to the free plan.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">
                Do you offer refunds?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We offer a 30-day money-back guarantee for all paid plans. If you&apos;re not satisfied, contact our support team for a full refund.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 CustMax. AI website builder and digital marketing platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
