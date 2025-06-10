import { useState, useMemo } from "react";
import Header from "@/components/header";
import SearchBar from "@/components/search-bar";
import AITypeFilter from "@/components/ai-type-filter";
import ToolCard from "@/components/tool-card";
import AddToolModal from "@/components/add-tool-modal";
import Footer from "@/components/footer";
import SocialShare from "@/components/social-share";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import toolsData from "@/data/tools.json";
import type { Tool, Category, PricingModel } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAITypes, setSelectedAITypes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPricing, setSelectedPricing] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("popular");
  const [isAddToolModalOpen, setIsAddToolModalOpen] = useState(false);

  const tools = toolsData as Tool[];

  // Filter and search logic
  const filteredTools = useMemo(() => {
    let filtered = tools;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (tool) =>
          tool.name.toLowerCase().includes(query) ||
          tool.description.toLowerCase().includes(query) ||
          tool.category.toLowerCase().includes(query) ||
          tool.aiType?.toLowerCase().includes(query)
      );
    }

    // AI Type filter
    if (selectedAITypes.length > 0 && !selectedAITypes.includes("all")) {
      filtered = filtered.filter((tool) =>
        selectedAITypes.includes(tool.aiType || "")
      );
    }

    // Category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes("all")) {
      filtered = filtered.filter((tool) =>
        selectedCategories.includes(tool.category)
      );
    }

    // Pricing filter
    if (selectedPricing.length > 0) {
      filtered = filtered.filter((tool) =>
        selectedPricing.includes(tool.pricing)
      );
    }

    // Sort
    switch (sortBy) {
      case "newest":
        filtered = filtered.sort((a, b) => (b.founded || "0").localeCompare(a.founded || "0"));
        break;
      case "name":
        filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "category":
        filtered = filtered.sort((a, b) => a.category.localeCompare(b.category));
        break;
      default: // popular
        filtered = filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return filtered;
  }, [searchQuery, selectedAITypes, selectedCategories, selectedPricing, sortBy, tools]);

  // AI Type counts
  const aiTypeCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: tools.length,
      generative: tools.filter(t => t.aiType === "generative").length,
      agentic: tools.filter(t => t.aiType === "agentic").length,
      agents: tools.filter(t => t.aiType === "agents").length,
      traditional: tools.filter(t => t.aiType === "traditional").length,
    };
    return counts;
  }, [tools]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: tools.length,
      writing: tools.filter(t => t.category === "writing").length,
      design: tools.filter(t => t.category === "design").length,
      development: tools.filter(t => t.category === "development").length,
      productivity: tools.filter(t => t.category === "productivity").length,
      video: tools.filter(t => t.category === "video").length,
      business: tools.filter(t => t.category === "business").length,
      health: tools.filter(t => t.category === "health").length,
      audio: tools.filter(t => t.category === "audio").length,
      research: tools.filter(t => t.category === "research").length,
      automation: tools.filter(t => t.category === "automation").length,
      legal: tools.filter(t => t.category === "legal").length,
      marketing: tools.filter(t => t.category === "marketing").length,
    };
    return counts;
  }, [tools]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onAddToolClick={() => setIsAddToolModalOpen(true)} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Discover the Best AI Tools for 2025
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            Find and explore cutting-edge AI tools to boost your productivity, creativity, and workflow. 
            97+ tools with daily usage limits and hierarchical categorization.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span>🤖 4 AI Types</span>
            <span>📁 12 Categories</span>
            <span>💰 Free & Premium Options</span>
            <span>📊 Usage Limits Displayed</span>
          </div>
          
          {/* Social Proof Section */}
          <div className="mt-8 bg-blue-50 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 text-center">
              Trusted by Developers and Creators Worldwide
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">97+</div>
                <div className="text-sm text-gray-600">AI Tools Listed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">50K+</div>
                <div className="text-sm text-gray-600">Monthly Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">Daily</div>
                <div className="text-sm text-gray-600">Updated Content</div>
              </div>
            </div>
            
            {/* Social Sharing */}
            <div className="mt-6 flex justify-center">
              <SocialShare
                title="AI Tools Directory - Discover the Best AI Tools for 2025"
                description="Find and explore cutting-edge AI tools with 97+ tools, daily usage limits, and hierarchical categorization."
              />
            </div>
          </div>
          
          {/* User Testimonials */}
          <div className="mt-12 bg-gray-100 rounded-lg p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
              What Users Say About Our Directory
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-gray-700 text-sm italic mb-3">
                  "Finally found a comprehensive AI tools directory with actual usage limits. Saved me hours of research!"
                </p>
                <div className="text-xs text-gray-500">— Sarah M., Product Manager</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-gray-700 text-sm italic mb-3">
                  "The hierarchical categorization makes it so easy to find exactly what I need. Love the daily limit info!"
                </p>
                <div className="text-xs text-gray-500">— Alex K., Developer</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-gray-700 text-sm italic mb-3">
                  "Best curated list of AI tools I've found. The mobile design works perfectly on my phone."
                </p>
                <div className="text-xs text-gray-500">— Maria L., Designer</div>
              </div>
            </div>
          </div>
        </header>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search AI tools..."
          />
        </div>

        {/* Featured Calculator Section */}
        <div className="mb-8 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Need Calculators? 🧮
              </h2>
              <p className="text-gray-700 mb-4">
                Access 200+ professional calculators for finance, health, math, conversions, and more on BestUtils.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">Finance & Investment</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Health & Fitness</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Math & Science</span>
                <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">Unit Conversion</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="bg-purple-600 hover:bg-purple-700">
                <a 
                  href="https://bestutils.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2"
                >
                  <span>Visit BestUtils</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6 lg:sticky lg:top-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Filter AI Tools</h2>
              <AITypeFilter
                selectedAITypes={selectedAITypes}
                selectedCategories={selectedCategories}
                selectedPricing={selectedPricing}
                onAITypesChange={setSelectedAITypes}
                onCategoriesChange={setSelectedCategories}
                onPricingChange={setSelectedPricing}
                aiTypeCounts={aiTypeCounts}
                categoryCounts={categoryCounts}
              />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {filteredTools.length} AI Tools Found
                </h3>
                <p className="text-gray-600">
                  Showing the latest and most popular AI tools
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <label className="text-sm text-gray-600">Sort by:</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="category">Category</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Tool Cards Grid */}
            {filteredTools.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No tools found
                </h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategories([]);
                    setSelectedPricing([]);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <AddToolModal
        isOpen={isAddToolModalOpen}
        onClose={() => setIsAddToolModalOpen(false)}
      />
      
      <Footer />
    </div>
  );
}
