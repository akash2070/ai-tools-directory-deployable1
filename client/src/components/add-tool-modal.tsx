import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { insertToolSchema, type InsertTool } from "@shared/schema";

interface AddToolModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const categories = [
  { value: "writing", label: "Writing & Content" },
  { value: "design", label: "Design & Art" },
  { value: "development", label: "Development" },
  { value: "productivity", label: "Productivity" },
  { value: "video", label: "Video & Audio" },
  { value: "business", label: "Business" },
  { value: "health", label: "Health & Wellness" },
  { value: "audio", label: "Audio & Music" },
  { value: "research", label: "Research & Analytics" },
  { value: "automation", label: "Automation & Workflow" },
  { value: "legal", label: "Legal & Compliance" },
  { value: "marketing", label: "Marketing & SEO" },
];

const aiTypes = [
  { value: "generative", label: "Generative AI" },
  { value: "agentic", label: "Agentic AI" },
  { value: "agents", label: "AI Agents" },
  { value: "traditional", label: "Traditional AI" },
];

const pricingModels = [
  { value: "free", label: "Free" },
  { value: "freemium", label: "Freemium" },
  { value: "paid", label: "Paid" },
];

export default function AddToolModal({ isOpen, onClose }: AddToolModalProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertTool>({
    resolver: zodResolver(insertToolSchema),
    defaultValues: {
      name: "",
      description: "",
      fullDescription: "",
      category: "",
      aiType: "",
      website: "",
      pricing: "",
      apiAvailable: false,
      submitterName: "",
      dailyFreeLimit: "",
    },
  });

  const onSubmit = async (data: InsertTool) => {
    setIsSubmitting(true);
    
    try {
      // Log the submitted data to console as requested
      console.log("New AI Tool Submitted:", data);
      
      // Show success message
      toast({
        title: "Tool Submitted Successfully!",
        description: "Your AI tool submission has been received. Check the console for details.",
      });
      
      // Reset form and close modal
      form.reset();
      onClose();
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your tool. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Add New AI Tool</DialogTitle>
          <p className="text-gray-600">Share an amazing AI tool with the community</p>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tool Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., ChatGPT, DALL-E" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="aiType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>AI Type *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select AI type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {aiTypes.map((aiType) => (
                          <SelectItem key={aiType.value} value={aiType.value}>
                            {aiType.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pricing"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pricing Model *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select pricing model" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {pricingModels.map((pricing) => (
                          <SelectItem key={pricing.value} value={pricing.value}>
                            {pricing.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description *</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={4}
                      placeholder="Describe what this AI tool does and how it helps users..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fullDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Description</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      placeholder="Optional: Provide a more detailed description for the tool detail page..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Website URL *</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="apiAvailable"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>API Available</FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(value === "true")}
                      defaultValue={field.value ? "true" : "false"}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Not sure" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="false">Not sure</SelectItem>
                        <SelectItem value="true">Yes</SelectItem>
                        <SelectItem value="false">No</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="submitterName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Optional - for credit" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="dailyFreeLimit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Daily Free Limit</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 25 images/day, 10,000 words/day, No daily limit" {...field} />
                  </FormControl>
                  <FormDescription>
                    Specify what users can access for free each day, or "No daily limit" if unlimited
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-end space-x-4 pt-4 border-t border-gray-200">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Adding Tool..." : "Add Tool"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
