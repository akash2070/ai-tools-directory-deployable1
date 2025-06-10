import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

interface CategoryFilterProps {
  selectedCategories: string[];
  selectedPricing: string[];
  onCategoriesChange: (categories: string[]) => void;
  onPricingChange: (pricing: string[]) => void;
  categoryCounts: Record<string, number>;
}

const categories = [
  { id: "all", label: "All Tools", count: "allToolsCount" },
  { id: "writing", label: "Writing & Content", count: "writingToolsCount" },
  { id: "design", label: "Design & Art", count: "designToolsCount" },
  { id: "development", label: "Development", count: "devToolsCount" },
  { id: "productivity", label: "Productivity", count: "productivityToolsCount" },
  { id: "video", label: "Video & Audio", count: "videoToolsCount" },
  { id: "business", label: "Business", count: "businessToolsCount" },
  { id: "health", label: "Health & Wellness", count: "healthToolsCount" },
  { id: "audio", label: "Audio & Music", count: "audioToolsCount" },
  { id: "research", label: "Research & Analytics", count: "researchToolsCount" },
  { id: "automation", label: "Automation & Workflow", count: "automationToolsCount" },
  { id: "legal", label: "Legal & Compliance", count: "legalToolsCount" },
  { id: "marketing", label: "Marketing & SEO", count: "marketingToolsCount" },
];

const pricingOptions = [
  { id: "free", label: "Free" },
  { id: "freemium", label: "Freemium" },
  { id: "paid", label: "Paid" },
];

export default function CategoryFilter({
  selectedCategories,
  selectedPricing,
  onCategoriesChange,
  onPricingChange,
  categoryCounts,
}: CategoryFilterProps) {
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
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
        
        <div className="space-y-3">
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
                    className="text-gray-700 cursor-pointer"
                  >
                    {category.label}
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
