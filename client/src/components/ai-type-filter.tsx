import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

interface AITypeFilterProps {
  selectedAITypes: string[];
  selectedCategories: string[];
  selectedPricing: string[];
  onAITypesChange: (aiTypes: string[]) => void;
  onCategoriesChange: (categories: string[]) => void;
  onPricingChange: (pricing: string[]) => void;
  aiTypeCounts: Record<string, number>;
  categoryCounts: Record<string, number>;
}

const aiTypes = [
  { id: "all", label: "All AI Types", icon: "🤖" },
  { id: "generative", label: "Generative AI", icon: "✨" },
  { id: "agentic", label: "Agentic AI", icon: "🧠" },
  { id: "agents", label: "AI Agents", icon: "🤵" },
  { id: "traditional", label: "Traditional AI", icon: "⚙️" },
];

const categories = [
  { id: "all", label: "All Categories", icon: "📁" },
  { id: "writing", label: "Writing & Content", icon: "✍️" },
  { id: "design", label: "Design & Art", icon: "🎨" },
  { id: "development", label: "Development", icon: "💻" },
  { id: "productivity", label: "Productivity", icon: "📈" },
  { id: "video", label: "Video & Audio", icon: "🎬" },
  { id: "business", label: "Business", icon: "💼" },
  { id: "health", label: "Health & Wellness", icon: "⚕️" },
  { id: "audio", label: "Audio & Music", icon: "🎵" },
  { id: "research", label: "Research & Analytics", icon: "🔬" },
  { id: "automation", label: "Automation & Workflow", icon: "⚙️" },
  { id: "legal", label: "Legal & Compliance", icon: "⚖️" },
  { id: "marketing", label: "Marketing & SEO", icon: "📢" },
];

const pricingOptions = [
  { id: "free", label: "Free" },
  { id: "freemium", label: "Freemium" },
  { id: "paid", label: "Paid" },
];

export default function AITypeFilter({
  selectedAITypes,
  selectedCategories,
  selectedPricing,
  onAITypesChange,
  onCategoriesChange,
  onPricingChange,
  aiTypeCounts,
  categoryCounts,
}: AITypeFilterProps) {
  const handleAITypeChange = (aiTypeId: string, checked: boolean) => {
    if (aiTypeId === "all") {
      onAITypesChange(checked ? ["all"] : []);
    } else {
      let newAITypes = [...selectedAITypes.filter(t => t !== "all")];
      
      if (checked) {
        newAITypes.push(aiTypeId);
      } else {
        newAITypes = newAITypes.filter(t => t !== aiTypeId);
      }
      
      onAITypesChange(newAITypes);
    }
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    if (categoryId === "all") {
      onCategoriesChange(checked ? ["all"] : []);
    } else {
      let newCategories = [...selectedCategories.filter(c => c !== "all")];
      
      if (checked) {
        newCategories.push(categoryId);
      } else {
        newCategories = newCategories.filter(c => c !== categoryId);
      }
      
      onCategoriesChange(newCategories);
    }
  };

  const handlePricingChange = (pricingId: string, checked: boolean) => {
    let newPricing = [...selectedPricing];
    
    if (checked) {
      newPricing.push(pricingId);
    } else {
      newPricing = newPricing.filter(p => p !== pricingId);
    }
    
    onPricingChange(newPricing);
  };

  return (
    <Card className="sticky top-24">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Types</h3>
        
        <div className="space-y-3 mb-6">
          {aiTypes.map((aiType) => {
            const isChecked = selectedAITypes.includes(aiType.id) || 
                              (aiType.id === "all" && selectedAITypes.length === 0);
            
            return (
              <div key={aiType.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={aiType.id}
                    checked={isChecked}
                    onCheckedChange={(checked) => 
                      handleAITypeChange(aiType.id, checked as boolean)
                    }
                  />
                  <label
                    htmlFor={aiType.id}
                    className="text-gray-700 cursor-pointer flex items-center space-x-2"
                  >
                    <span>{aiType.icon}</span>
                    <span>{aiType.label}</span>
                  </label>
                </div>
                <span className="text-sm text-gray-500">
                  {aiTypeCounts[aiType.id] || 0}
                </span>
              </div>
            );
          })}
        </div>

        <Separator className="my-6" />

        <h4 className="text-md font-semibold text-gray-900 mb-4">Categories</h4>
        <div className="space-y-3 mb-6">
          {categories.map((category) => {
            const isChecked = selectedCategories.includes(category.id) || 
                              (category.id === "all" && selectedCategories.length === 0);
            
            return (
              <div key={category.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={category.id}
                    checked={isChecked}
                    onCheckedChange={(checked) => 
                      handleCategoryChange(category.id, checked as boolean)
                    }
                  />
                  <label
                    htmlFor={category.id}
                    className="text-gray-700 cursor-pointer flex items-center space-x-2"
                  >
                    <span>{category.icon}</span>
                    <span>{category.label}</span>
                  </label>
                </div>
                <span className="text-sm text-gray-500">
                  {categoryCounts[category.id] || 0}
                </span>
              </div>
            );
          })}
        </div>

        <Separator className="my-6" />

        <h4 className="text-md font-semibold text-gray-900 mb-4">Pricing</h4>
        <div className="space-y-3">
          {pricingOptions.map((pricing) => (
            <div key={pricing.id} className="flex items-center space-x-3">
              <Checkbox
                id={pricing.id}
                checked={selectedPricing.includes(pricing.id)}
                onCheckedChange={(checked) => 
                  handlePricingChange(pricing.id, checked as boolean)
                }
              />
              <label
                htmlFor={pricing.id}
                className="text-gray-700 cursor-pointer"
              >
                {pricing.label}
              </label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}