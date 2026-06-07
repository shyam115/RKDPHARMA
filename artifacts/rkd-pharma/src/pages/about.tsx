import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetAboutContent } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Shield, Target, Eye } from "lucide-react";

export default function About() {
  const { data: content, isLoading } = useGetAboutContent({
    query: {
      // Use fallback data if API is not ready
      initialData: {
        id: 1,
        story: "RKD Pharma was established in 2012 with a primary goal of ensuring life-saving drugs reach those in need safely, securely, and swiftly. Based in Ahmedabad, Gujarat, we have built a reputation of unwavering trust among hospitals and healthcare providers.",
        vision: "To be the most reliable and preferred pharmaceutical distribution partner in India, ensuring zero delays for critical care medicines.",
        mission: "We strive to bridge the gap between quality manufacturers and healthcare institutions by providing an efficient, transparent, and robust supply chain.",
        values: "Integrity, Speed, Quality, Compassion, and Excellence.",
        infrastructure: "State-of-the-art cold chain storage facilities adhering to WHO-GMP guidelines.",
        distributionNetwork: "Serving over 50 cities across Gujarat and neighboring states.",
        qualityAssurance: "100% compliance with storage and transit regulations for specialty injections.",
        certifications: "ISO 9001:2015 certified distribution network.",
        timeline: "2012: Inception, 2015: Expanded to cold chain, 2018: Partnered with top 10 brands, 2023: Served 1000+ hospitals."
      } as any
    }
  });

  return (
    <PublicLayout>
      <div className="bg-slate-50 py-16 md:py-24 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">About RKD Pharma</h1>
            <p className="text-lg text-slate-600">
              Delivering trust, one medicine at a time since 2012.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {isLoading ? (
          <div className="space-y-8">
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-32 w-full" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-primary">Our Story</h2>
              <p className="text-slate-700 leading-relaxed mb-6 whitespace-pre-wrap">
                {content?.story}
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <h4 className="font-bold text-xl text-primary mb-2">12+</h4>
                  <p className="text-sm text-slate-600">Years of Trust</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <h4 className="font-bold text-xl text-primary mb-2">1000+</h4>
                  <p className="text-sm text-slate-600">Hospitals Served</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex gap-6">
                <Eye className="w-12 h-12 text-secondary shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-3">Our Vision</h3>
                  <p className="text-slate-600 leading-relaxed">{content?.vision}</p>
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex gap-6">
                <Target className="w-12 h-12 text-secondary shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-3">Our Mission</h3>
                  <p className="text-slate-600 leading-relaxed">{content?.mission}</p>
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex gap-6">
                <Shield className="w-12 h-12 text-secondary shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-3">Our Values</h3>
                  <p className="text-slate-600 leading-relaxed">{content?.values}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
