import { useParams, useLocation } from "wouter";
import { ArrowLeft, ExternalLink, Bookmark, Star, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import CommentsSection from "@/components/comments-section";
import SocialShare from "@/components/social-share";
import toolsData from "@/data/tools.json";
import type { Tool } from "@shared/schema";

const categoryColors = {
  writing: "bg-blue-100 text-blue-800",
  design: "bg-purple-100 text-purple-800", 
  development: "bg-green-100 text-green-800",
  productivity: "bg-indigo-100 text-indigo-800",
  video: "bg-red-100 text-red-800",
  business: "bg-teal-100 text-teal-800",
  health: "bg-emerald-100 text-emerald-800",
  audio: "bg-orange-100 text-orange-800",
  research: "bg-cyan-100 text-cyan-800",
  automation: "bg-yellow-100 text-yellow-800",
  legal: "bg-slate-100 text-slate-800",
  marketing: "bg-pink-100 text-pink-800",
};

const categoryIcons = {
  writing: "✍️",
  design: "🎨",
  development: "💻",
  productivity: "📈",
  video: "🎬",
  business: "💼",
  health: "⚕️",
  audio: "🎵",
  research: "🔬",
  automation: "⚙️",
  legal: "⚖️",
  marketing: "📢",
};

const pricingColors = {
  free: "bg-green-100 text-green-800",
  freemium: "bg-blue-100 text-blue-800",
  paid: "bg-amber-100 text-amber-800",
};

export default function ToolDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  
  const toolId = parseInt(params.id || "0");
  const tools = toolsData as Tool[];
  const tool = tools.find(t => t.id === toolId);

  if (!tool) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <div className="text-6xl mb-4">🚫</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Tool Not Found</h1>
            <p className="text-gray-600 mb-4">
              The AI tool you're looking for doesn't exist.
            </p>
            <Button onClick={() => setLocation("/")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Directory
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Directory</span>
            </Button>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">🤖</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">AI Tools Directory</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tool Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-primary/20 to-primary/30 rounded-xl flex items-center justify-center text-2xl">
                {categoryIcons[tool.category as keyof typeof categoryIcons]}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{tool.name}</h1>
                <div className="flex items-center space-x-4">
                  <Badge className={categoryColors[tool.category as keyof typeof categoryColors]}>
                    {tool.category.charAt(0).toUpperCase() + tool.category.slice(1)} & Content
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="font-medium text-gray-700">{tool.rating}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-500">{tool.users}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  About this tool
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {tool.fullDescription || tool.description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  Key Features
                </h2>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>AI-powered content generation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Multiple styles and customization options</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Professional quality output</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>Easy-to-use interface</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Tool Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Pricing:</span>
                    <Badge className={pricingColors[tool.pricing as keyof typeof pricingColors]}>
                      {tool.pricing.charAt(0).toUpperCase() + tool.pricing.slice(1)}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">API Available:</span>
                    <span className="text-gray-900 font-medium">
                      {tool.apiAvailable ? "Yes" : "No"}
                    </span>
                  </div>
                  {tool.founded && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Founded:</span>
                      <span className="text-gray-900 font-medium">{tool.founded}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <Button asChild className="w-full">
                <a
                  href={tool.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center"
                >
                  Visit Website
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </Button>
              <Button variant="outline" className="w-full">
                <Bookmark className="h-4 w-4 mr-2" />
                Save for Later
              </Button>
            </div>
          </div>
        </div>

        {/* Social Sharing Section */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Share this tool</h3>
          <SocialShare
            title={`${tool.name} - AI Tool Review`}
            description={tool.description}
            url={`https://ai-tools-directory.com/tool/${tool.id}`}
          />
        </div>

        {/* Comments Section */}
        <CommentsSection toolId={tool.id} toolName={tool.name} />
      </main>
    </div>
  );
}
