import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetTestimonials, getGetTestimonialsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const { data: testimonials, isLoading } = useGetTestimonials({
    query: { queryKey: getGetTestimonialsQueryKey() }
  });

  return (
    <PublicLayout>
      <div className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Client Testimonials</h1>
          <p className="text-lg text-slate-600">
            Don't just take our word for it. Hear what doctors, hospitals, and healthcare professionals say about our services.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-64 w-full rounded-2xl" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials?.map(testimonial => (
              <div key={testimonial.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
                <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10" />
                <div className="flex text-amber-400 mb-6">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'fill-current' : 'text-slate-200'}`} />
                  ))}
                </div>
                <p className="text-slate-700 leading-relaxed mb-8 italic">"{testimonial.message}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 border border-slate-200">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">{testimonial.role}{testimonial.company ? `, ${testimonial.company}` : ''}</p>
                  </div>
                </div>
              </div>
            ))}

            {(!testimonials || testimonials.length === 0) && (
              <div className="col-span-full text-center py-20 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <p className="text-lg">Testimonials are currently being updated.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
