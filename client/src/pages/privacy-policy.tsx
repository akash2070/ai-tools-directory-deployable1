import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-600">Last updated: January 2025</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information We Collect</h2>
            <div className="space-y-4 text-gray-700">
              <h3 className="text-lg font-medium text-gray-900">Analytics Data</h3>
              <p>We use Google Analytics to understand how visitors interact with our website. This includes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Page views and user sessions</li>
                <li>Device and browser information</li>
                <li>Geographic location (country/city level)</li>
                <li>Traffic sources and referral data</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">How We Use Information</h2>
            <div className="space-y-4 text-gray-700">
              <p>We use collected information to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Improve website performance and user experience</li>
                <li>Understand which AI tools are most popular</li>
                <li>Optimize our content and categorization</li>
                <li>Generate usage statistics and insights</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Third-Party Services</h2>
            <div className="space-y-4 text-gray-700">
              <h3 className="text-lg font-medium text-gray-900">Google Analytics</h3>
              <p>
                Our website uses Google Analytics, a web analytics service provided by Google, Inc. 
                Google Analytics uses cookies to help analyze how users use the site.
              </p>
              <p>
                You can opt-out of Google Analytics by installing the 
                <a href="https://tools.google.com/dlpage/gaoptout" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                  Google Analytics Opt-out Browser Add-on
                </a>.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Data Security</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                We implement appropriate security measures to protect your information. Our website uses 
                HTTPS encryption to secure data transmission between your browser and our servers.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights</h2>
            <div className="space-y-4 text-gray-700">
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Disable cookies in your browser settings</li>
                <li>Opt-out of Google Analytics tracking</li>
                <li>Request information about data we collect</li>
                <li>Contact us with privacy-related questions</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                If you have questions about this Privacy Policy, please contact us at:
                <br />
                Email: privacy@ai-tools-directory.com
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to This Policy</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}