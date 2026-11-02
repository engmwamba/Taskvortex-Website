/** SAMPLE DATA ONLY — all pricing/benefits are demonstrative and not commercial offers. */
export type Plan = {
  id: string; name: string; price: number; currency: "USD"; frequency: "month";
  description: string; features: string[]; highlighted?: boolean; label?: string;
};
export const plans: Plan[] = [
  { id: "silver", name: "Silver", price: 9.99, currency: "USD", frequency: "month", description: "A welcoming starting point for new online workers.", features: ["Introductory work guides", "Basic assignment previews", "Learning resources", "Email notifications"] },
  { id: "gold", name: "Gold", price: 19.99, currency: "USD", frequency: "month", description: "Learn more and develop a consistent workflow.", features: ["Everything in Silver", "Additional learning paths", "Practice quality checklists", "Progress tracking"], label: "POPULAR" },
  { id: "diamond", name: "Diamond", price: 29.99, currency: "USD", frequency: "month", description: "A broad set of tools for more experienced members.", features: ["Everything in Gold", "Extended skills library", "Advanced work templates", "Expanded learning resources"], highlighted: true, label: "FEATURED" },
  { id: "titanium", name: "Titanium", price: 49.99, currency: "USD", frequency: "month", description: "The complete example membership experience.", features: ["Everything in Diamond", "Full sample resource catalog", "Advanced workflow guides", "Early feature previews"] },
];
