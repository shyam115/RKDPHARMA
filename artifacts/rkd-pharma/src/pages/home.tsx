import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Clock, Award, Pill, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { useGetHomeContent, useGetFeaturedProducts, getGetHomeContentQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: cms, isLoading: cmsLoading } = useGetHomeContent({
    query: { queryKey: getGetHomeContentQueryKey() }
  });
  const { data: featured } = useGetFeaturedProducts();

  const headline = cms?.heroHeadline ?? "Delivering Life-Saving Medicines With Precision & Trust";
  const subheading = cms?.heroSubheading ?? "RKD Pharma is Ahmedabad's premier pharmaceutical distributor, specializing in critical care, antibiotics, and specialty injections since 2012.";
  const cta1 = cms?.heroCta1 ?? "Explore Products";
  const cta2 = cms?.heroCta2 ?? "Contact Us";
  const introTitle = cms?.introTitle ?? "About RKD Pharma";
  const introText = cms?.introText ?? "RKD Pharma is a leading pharmaceutical distributor based in Ahmedabad, Gujarat. Since 2012, we have been supplying life-saving drugs and emergency medicines to hospitals, clinics, and healthcare facilities across India with special rates and fast services.";
  const whyTitle = cms?.whyChooseTitle ?? "Why Choose RKD Pharma";
  const whyPoints: string[] = (() => {
    try {
      const pts = JSON.parse(cms?.whyChoosePoints ?? "[]");
      return Array.isArray(pts) ? pts : [];
    } catch {
      return [
        "Special Rates for all products",
        "Fast Delivery Services",
        "Authentic & Quality Products",
        "Wide range of Life Saving Drugs",
        "Emergency Medicine Specialists",
        "Trusted by leading hospitals since 2012",
      ];
    }
  })();

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay bg-gradient-to-r from-primary/80 to-secondary/80" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            {cmsLoading ? (
              <>
                <Skeleton className="h-16 w-full mb-4 bg-white/20" />
                <Skeleton className="h-8 w-3/4 mb-8 bg-white/20" />
              </>
            ) : (
              <>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{headline}</h1>
                <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">{subheading}</p>
              </>
            )}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                <Link href="/products">{cta1}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-transparent border-white text-white hover:bg-white/10 hover:text-white">
                <Link href="/contact">{cta2} <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
              <ShieldCheck className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Quality Assured</h3>
              <p className="text-muted-foreground">We partner only with WHO-GMP certified manufacturers to ensure the highest standards.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
              <Clock className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Fast Service</h3>
              <p className="text-muted-foreground">Emergency medicines delivered rapidly to ICUs and hospitals when every second counts.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
              <Award className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Extensive Range</h3>
              <p className="text-muted-foreground">Comprehensive portfolio of specialty injections and critical care drugs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + Why Choose */}
      {(introText || whyPoints.length > 0) && (
        <section className="py-16 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">{introTitle}</h2>
                <p className="text-slate-600 leading-relaxed">{introText}</p>
              </div>
              {whyPoints.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{whyTitle}</h3>
                  <ul className="space-y-3">
                    {whyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featured && featured.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Products</h2>
              <p className="text-slate-500">Key life-saving medicines from our catalog</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {featured.slice(0, 8).map(p => (
                <Link key={p.id} href={`/products/${p.id}`}>
                  <div className="group bg-slate-50 border border-slate-100 rounded-xl p-4 hover:border-primary hover:shadow-md transition-all cursor-pointer">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <span className="text-primary font-bold text-sm">{p.name.charAt(0)}</span>
                    </div>
                    <p className="font-semibold text-slate-800 text-sm leading-tight mb-1 line-clamp-2">{p.name}</p>
                    <p className="text-xs text-slate-400">{p.brandName}</p>
                    <span className="text-xs text-primary font-medium mt-1 inline-block">{p.category}</span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button variant="outline" asChild>
                <Link href="/products">View All {271}+ Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Specialities</h2>
            <p className="text-muted-foreground">Comprehensive range of critical care and specialty medicines.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {['Antibiotics', 'Emergency Medicines', 'Life Saving Drugs', 'Specialty Injections', 'Critical Care Medicines', 'ICU Medicines', 'Anaesthesia Products', 'Anti Infectives'].map(cat => (
              <Link key={cat} href={`/products?category=${encodeURIComponent(cat)}`}>
                <div className="group bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center cursor-pointer hover:border-primary hover:shadow-md transition-all">
                  <Pill className="h-8 w-8 mx-auto text-secondary mb-3 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold text-sm md:text-base">{cat}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Need Emergency Medicines?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">Our dedicated team is available to fulfill urgent requirements for hospitals and clinics across Gujarat.</p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact">Get in Touch Now</Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
