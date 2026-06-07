import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetFaqs, getGetFaqsQueryKey } from "@workspace/api-client-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { HelpCircle } from "lucide-react";

export default function Faqs() {
  const { data: faqs, isLoading } = useGetFaqs({
    query: { queryKey: getGetFaqsQueryKey() }
  });

  // Fallback FAQs if none from API
  const displayFaqs = faqs && faqs.length > 0 ? faqs : [
    { id: 1, question: "How quickly can you deliver emergency medicines?", answer: "For hospitals within Ahmedabad, we ensure delivery within 1-2 hours for critical emergencies. For other cities in Gujarat, we strive for same-day delivery." },
    { id: 2, question: "Do you supply cold-chain products?", answer: "Yes, we have specialized cold-chain infrastructure to ensure vaccines and specialty injections are maintained at strict temperature controls (2°C to 8°C) during storage and transit." },
    { id: 3, question: "Are your products WHO-GMP certified?", answer: "Absolutely. We exclusively partner with manufacturers who hold WHO-GMP certifications, ensuring the highest global standards of quality and safety." },
    { id: 4, question: "How can a hospital tie up with RKD Pharma?", answer: "You can reach out to us via the contact form or call Mr. Rakesh Patel directly. We will schedule a meeting to understand your requirements and set up a specialized supply contract." }
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <HelpCircle className="h-12 w-12 mx-auto text-secondary mb-4" />
          <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">Find answers to common questions about our products, delivery, and services.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-3xl">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : (
          <Accordion type="single" collapsible className="w-full space-y-4">
            {displayFaqs.map((faq, index) => (
              <AccordionItem key={faq.id || index} value={`item-${index}`} className="bg-white border border-slate-200 rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-6 text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </PublicLayout>
  );
}
