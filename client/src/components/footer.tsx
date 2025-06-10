import { Link } from "wouter";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">AI Tools Directory</h3>
            <p className="text-gray-600 text-sm">
              Discover the best AI tools for productivity, creativity, and automation. 
              Comprehensive directory with usage limits and categorization.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://twitter.com/ai-tools-directory"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/ai-tools-directory"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="View our GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/company/ai-tools-directory"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Connect on LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@ai-tools-directory.com"
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Send us an email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="#ai-types" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                  AI Types
                </a>
              </li>
              <li>
                <a href="#categories" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                  Pricing Models
                </a>
              </li>
            </ul>
          </div>

          {/* AI Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Popular Categories</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-600 text-sm">Generative AI</span>
              </li>
              <li>
                <span className="text-gray-600 text-sm">AI Agents</span>
              </li>
              <li>
                <span className="text-gray-600 text-sm">Development Tools</span>
              </li>
              <li>
                <span className="text-gray-600 text-sm">Content Creation</span>
              </li>
              <li>
                <span className="text-gray-600 text-sm">Productivity</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <a href="mailto:legal@ai-tools-directory.com" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                  Contact Legal
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © 2025 AI Tools Directory. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <span className="text-gray-500 text-sm">Last updated: January 2025</span>
              <span className="text-gray-500 text-sm">97 tools listed</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}