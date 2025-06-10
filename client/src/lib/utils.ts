import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUserCount(count: string): string {
  return count || "N/A";
}

export function getCategoryDisplayName(category: string): string {
  const categoryNames = {
    writing: "Writing & Content",
    design: "Design & Art", 
    development: "Development",
    productivity: "Productivity",
    video: "Video & Audio",
    business: "Business",
  };
  
  return categoryNames[category as keyof typeof categoryNames] || category;
}

export function getPricingDisplayName(pricing: string): string {
  return pricing.charAt(0).toUpperCase() + pricing.slice(1);
}
