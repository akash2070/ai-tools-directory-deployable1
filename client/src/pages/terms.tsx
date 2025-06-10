import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Terms() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms & Conditions</h1>
          <p className="text-gray-600">Last updated: January 2025</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Acceptance of Terms</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                By accessing and using AI Tools Directory, you accept and agree to be bound by the terms 
                and provision of this agreement. If you do not agree to abide by the above, please do not 
                use this service.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Use License</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                Permission is granted to temporarily download one copy of AI Tools Directory materials 
                for personal, non-commercial transitory viewing only. This is the grant of a license, 
                not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to reverse engineer any software contained in the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Tool Information Disclaimer</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                The information about AI tools provided on this website is for general informational 
                purposes only. We strive to keep the information up to date and correct, but we make 
                no representations or warranties of any kind about:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>The completeness, accuracy, reliability, or availability of the tool information</li>
                <li>The current pricing, features, or limitations of listed tools</li>
                <li>The daily usage limits or restrictions imposed by tool providers</li>
                <li>The continued availability or functionality of external AI tools</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">External Links</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                Our website contains links to external AI tools and services. We do not endorse or 
                assume responsibility for the content, privacy policies, or practices of any third-party 
                websites or services. You acknowledge and agree that we shall not be responsible for any 
                damages or losses caused by your use of any third-party content, goods, or services.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">User Contributions</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                If you submit tool recommendations or other content to our website, you grant us a 
                non-exclusive, royalty-free, worldwide license to use, reproduce, modify, and distribute 
                your contributions for the purpose of improving our directory.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Prohibited Uses</h2>
            <div className="space-y-4 text-gray-700">
              <p>You may not use our service:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>For any unlawful purpose or to solicit others to unlawful acts</li>
                <li>To violate any international, federal, provincial, or state regulations, rules, or laws</li>
                <li>To transmit, or procure the sending of, any advertising or promotional material</li>
                <li>To impersonate or attempt to impersonate the company, employees, or other users</li>
                <li>To engage in any automated use of the system without express written consent</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Limitation of Liability</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                In no event shall AI Tools Directory or its suppliers be liable for any damages 
                (including, without limitation, damages for loss of data or profit, or due to business 
                interruption) arising out of the use or inability to use the materials on our website, 
                even if we have been notified orally or in writing of the possibility of such damage.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Revisions and Errata</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                The materials appearing on our website may include technical, typographical, or 
                photographic errors. We do not warrant that any of the materials on its website are 
                accurate, complete, or current. We may make changes to the materials at any time 
                without notice.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                If you have any questions about these Terms & Conditions, please contact us at:
                <br />
                Email: legal@ai-tools-directory.com
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}