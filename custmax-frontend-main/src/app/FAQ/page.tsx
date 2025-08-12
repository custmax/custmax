'use client';

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

const FAQPage = () => (
  <div className="min-h-screen bg-black text-white flex flex-col">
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
              width={160} // 你可以根据实际 logo 尺寸调整
              height={40}
              alt="Custmax Logo"
                className="rounded object-cover"
            />
          </div>
        </div>
      </div>
    </header>

    {/* Main Content */}
    <main className="container mx-auto px-4 py-16 flex-1">
      <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-12 text-center">
        Frequently Asked Questions
      </h1>
      <div className="max-w-4xl mx-auto space-y-10">
        <section>
          <h2 className="text-xl font-semibold mb-2">What is custmax?</h2>
          <p className="text-gray-300">
            custmax is an AI-powered platform that allows you to build custom software applications without coding. It uses natural language processing to understand your requirements and generate functional software based on your descriptions.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">Do I need coding experience to use custmax?</h2>
          <p className="text-gray-300">
            No, you don&apos;t need any coding experience to use custmax. Our platform is designed to be user-friendly and accessible to non-technical users. You can describe your software needs in plain language, and our AI will handle the technical implementation.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">What types of applications can I build with custmax?</h2>
          <p className="text-gray-300">
            custmax is versatile and can be used to build a wide range of applications, including but not limited to: custom SaaS replacements, backoffice tools, personal productivity apps, customer portals, and business process automation tools. You can also use it for rapid prototyping and creating MVPs.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">What kind of integrations does custmax support?</h2>
          <p className="text-gray-300">
            custmax is packed with a wide range of integrations to enhance your application&apos;s functionality. These include sending emails, SMS messages, connecting to various LLM (Language Model) APIs, querying databases, and many more. These integrations allow you to create powerful, feature-rich applications without worrying about the underlying technical complexities.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">How are custmax applications deployed?</h2>
          <p className="text-gray-300">
            With custmax, you don&apos;t need to worry about complex deployment processes. Your applications are instantly usable and shareable as soon as you create them. Simply use and share the URL of your app with others. There&apos;s no need for separate hosting or deployment steps, making it incredibly easy to get your application up and running quickly.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">How does the natural language development process work?</h2>
          <p className="text-gray-300">
            You simply describe your software requirements in conversational language. Our AI interprets your instructions and generates the necessary code and structure for your application. You can then review, test, and refine your app through further conversation with the AI.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2">Is my data secure with custmax?</h2>
          <p className="text-gray-300">
            Yes, we take data security very seriously. custmax includes built-in user management and authentication systems. We use industry-standard encryption and security practices to protect your data and your users&apos; information.
          </p>
        </section>
      </div>
    </main>

    {/* Footer */}
    <footer className="border-t mt-16 py-8">
      <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
        <p>&copy; 2025 CustMax. All rights reserved.</p>
      </div>
    </footer>
  </div>
);

export default FAQPage;