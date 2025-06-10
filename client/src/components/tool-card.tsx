import { Link } from "wouter";
import { Star, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

const categoryGradients = {
  writing: "from-blue-500 to-indigo-600",
  design: "from-purple-500 to-pink-600",
  development: "from-green-500 to-teal-600",
  productivity: "from-indigo-500 to-blue-600",
  video: "from-red-500 to-orange-600",
  business: "from-teal-500 to-cyan-600",
  health: "from-emerald-500 to-green-600",
  audio: "from-orange-500 to-red-600",
  research: "from-cyan-500 to-blue-600",
  automation: "from-yellow-500 to-orange-600",
  legal: "from-slate-500 to-gray-600",
  marketing: "from-pink-500 to-purple-600",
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

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const categoryKey = tool.category as keyof typeof categoryColors;

  return (
    <Card className="hover:shadow-md transition-shadow duration-200 cursor-pointer group">
      <Link href={`/tool/${tool.id}`}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              {tool.logoUrl ? (
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center p-2 shadow-sm">
                  <img 
                    src={tool.logoUrl} 
                    alt={`${tool.name} logo`}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.parentElement?.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                </div>
              ) : null}
              <div className={`w-12 h-12 bg-gradient-to-r ${categoryGradients[categoryKey]} rounded-xl flex items-center justify-center text-lg ${tool.logoUrl ? 'hidden' : ''}`}>
                {categoryIcons[categoryKey]}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                  {tool.name}
                </h4>
                <Badge className={`mt-1 ${categoryColors[categoryKey]}`}>
                  {tool.category.charAt(0).toUpperCase() + tool.category.slice(1)}
                </Badge>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-700">
                {tool.rating || "N/A"}
              </span>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {tool.description}
          </p>

          {tool.dailyFreeLimit && (
            <div className="mb-3">
              <Badge variant="outline" className="text-xs text-emerald-600 border-emerald-200 bg-emerald-50">
                {tool.dailyFreeLimit}
              </Badge>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Badge className={pricingColors[tool.pricing as keyof typeof pricingColors]}>
                {tool.pricing.charAt(0).toUpperCase() + tool.pricing.slice(1)}
              </Badge>
              <span className="text-xs text-gray-500">{tool.users}</span>
            </div>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark">
              View Details
              <ArrowRight className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
