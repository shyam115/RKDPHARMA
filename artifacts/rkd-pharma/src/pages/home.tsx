import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Clock, Award, Pill, CheckCircle2, Activity, Building, Truck } from "lucide-react";
import { Link } from "wouter";
import { useGetHomeContent, useGetFeaturedProducts, getGetHomeContentQueryKey, useGetCompanyStats } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: cms, isLoading: cmsLoading } = useGetHomeContent({
    query: { queryKey: getGetHomeContentQueryKey() }
  });
  const { data: featured } = useGetFeaturedProducts();
  const { data: stats } = useGetCompanyStats();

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
      return Array.isArray(pts) && pts.length > 0 ? pts : [
        "Special Rates for all products",
        "Fast Delivery Services",
        "Authentic & Quality Products",
        "Wide range of Life Saving Drugs",
        "Emergency Medicine Specialists",
        "Trusted by leading hospitals since 2012"
      ];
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
      <section className="relative min-h-[90vh] flex items-center bg-slate-900 text-white overflow-hidden py-24">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-secondary/40" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 max-w-3xl">
            {cmsLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-16 w-full bg-white/10" />
                <Skeleton className="h-16 w-3/4 bg-white/10" />
                <Skeleton className="h-24 w-full bg-white/10 mt-6" />
              </div>
            ) : (
              <>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-dark text-secondary mb-6 text-sm font-semibold tracking-wider uppercase">
                  <Activity size={16} /> B2B Pharma Distributor
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">{headline}</h1>
                <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl leading-relaxed font-light">{subheading}</p>
              </>
            )}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90 text-white rounded-none px-8 h-14 text-lg font-semibold">
                <Link href="/products">{cta1}</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary rounded-none px-8 h-14 text-lg font-semibold transition-all">
                <Link href="/contact">{cta2}</Link>
              </Button>
            </div>
          </div>
          
          <div className="lg:col-span-5 hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-dark p-6 flex flex-col items-center justify-center text-center aspect-square transform -translate-y-4">
                <Building className="h-10 w-10 text-secondary mb-3" />
                <div className="text-4xl font-bold text-white mb-1">{stats?.citiesServed ?? "100"}+</div>
                <div className="text-slate-300 text-sm font-medium uppercase tracking-wider">Cities Served</div>
              </div>
              <div className="glass-dark p-6 flex flex-col items-center justify-center text-center aspect-square transform translate-y-4">
                <Pill className="h-10 w-10 text-secondary mb-3" />
                <div className="text-4xl font-bold text-white mb-1">{stats?.totalProducts ?? "2500"}+</div>
                <div className="text-slate-300 text-sm font-medium uppercase tracking-wider">Products</div>
              </div>
              <div className="glass-dark p-6 flex flex-col items-center justify-center text-center aspect-square transform -translate-y-4">
                <Truck className="h-10 w-10 text-secondary mb-3" />
                <div className="text-4xl font-bold text-white mb-1">24/7</div>
                <div className="text-slate-300 text-sm font-medium uppercase tracking-wider">Emergency Delivery</div>
              </div>
              <div className="glass-dark p-6 flex flex-col items-center justify-center text-center aspect-square transform translate-y-4">
                <Award className="h-10 w-10 text-secondary mb-3" />
                <div className="text-4xl font-bold text-white mb-1">{new Date().getFullYear() - 2012}+</div>
                <div className="text-slate-300 text-sm font-medium uppercase tracking-wider">Years Exp.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background relative -mt-10 z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 glass-card bg-white shadow-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary tracking-tight">Quality Assured</h3>
              <p className="text-muted-foreground leading-relaxed">We partner only with WHO-GMP certified manufacturers to ensure the highest standards for all medicines.</p>
            </div>
            <div className="p-10 glass-card bg-white shadow-xl flex flex-col items-center text-center md:-mt-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                <Clock className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary tracking-tight">Fast Service</h3>
              <p className="text-muted-foreground leading-relaxed">Emergency medicines delivered rapidly to ICUs and hospitals when every single second counts.</p>
            </div>
            <div className="p-10 glass-card bg-white shadow-xl flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-primary tracking-tight">Extensive Range</h3>
              <p className="text-muted-foreground leading-relaxed">Comprehensive portfolio of specialty injections, life-saving drugs, and critical care medicines.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + Why Choose */}
      {(introText || whyPoints.length > 0) && (
        <section className="py-24 bg-white border-t border-slate-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-block px-3 py-1 rounded-full bg-primary/5 text-primary text-sm font-bold uppercase tracking-wider mb-6">
                  Company Overview
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">{introTitle}</h2>
                <div className="w-20 h-1 bg-secondary mb-8"></div>
                <p className="text-lg text-slate-600 leading-relaxed font-light">{introText}</p>
                <Button variant="outline" className="mt-8 rounded-none border-2 border-primary text-primary hover:bg-primary hover:text-white h-12 px-8 font-semibold" asChild>
                  <Link href="/about">Learn More About Us</Link>
                </Button>
              </div>
              
              {whyPoints.length > 0 && (
                <div className="bg-slate-50 p-10 lg:p-12 border border-slate-100 shadow-sm relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-[100px] pointer-events-none"></div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-8">{whyTitle}</h3>
                  <ul className="space-y-5">
                    {whyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0" />
                        <span className="text-slate-700 font-medium text-lg">{pt}</span>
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
        <section className="py-24 bg-slate-50 border-t border-slate-200">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <div className="inline-block px-3 py-1 rounded-full bg-primary/5 text-primary text-sm font-bold uppercase tracking-wider mb-4">
                  Product Catalog
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Medicines</h2>
                <p className="text-lg text-slate-500 font-light">Key life-saving medicines and specialty injections from our comprehensive catalog.</p>
              </div>
              <Button variant="ghost" asChild className="text-primary hover:text-primary hover:bg-primary/5 font-semibold group">
                <Link href="/products">View All Products <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.slice(0, 8).map(p => (
                <Link key={p.id} href={`/products/${p.id}`}>
                  <div className="group bg-white border border-slate-100 p-6 hover:border-primary/30 hover:shadow-xl transition-all cursor-pointer h-full flex flex-col">
                    <div className="h-40 mb-6 bg-slate-50 rounded flex items-center justify-center p-4 group-hover:bg-primary/5 transition-colors overflow-hidden">
                      {p.imageUrl ? (
                        <img src={p.imageUrl} alt={p.name} className="w-full h-full object-contain mix-blend-multiply" />
                      ) : (
                        <Pill className="w-16 h-16 text-slate-300 group-hover:text-primary/40 transition-colors" />
                      )}
                    </div>
                    <div className="flex flex-col flex-1">
                      <span className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">{p.category}</span>
                      <h3 className="font-bold text-slate-900 text-lg leading-tight mb-2 group-hover:text-primary transition-colors">{p.name}</h3>
                      <p className="text-sm text-slate-500 mb-4 line-clamp-2">{p.composition}</p>
                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-400">Brand</span>
                        <span className="text-sm font-bold text-primary">{p.brandName}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-6 text-slate-900 tracking-tight">Our Specialties</h2>
            <div className="w-16 h-1 bg-secondary mx-auto mb-6"></div>
            <p className="text-lg text-slate-500 font-light">Comprehensive range of critical care and specialty medicines for hospitals and clinics.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Antibiotics', 'Emergency Medicines', 'Life Saving Drugs', 'Specialty Injections', 'Critical Care Medicines', 'ICU Medicines', 'Anaesthesia Products', 'Anti Infectives'].map(cat => (
              <Link key={cat} href={`/products?category=${encodeURIComponent(cat)}`}>
                <div className="group bg-slate-50 p-8 border border-slate-100 text-center cursor-pointer hover:bg-primary hover:border-primary hover:shadow-lg transition-all flex flex-col items-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                    <Pill className="h-8 w-8 text-secondary group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="font-bold text-slate-900 group-hover:text-white transition-colors">{cat}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">Need Emergency Medicines?</h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">Our dedicated team is available to fulfill urgent requirements for hospitals and clinics across Gujarat.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white rounded-none px-10 h-14 text-lg font-bold w-full sm:w-auto" asChild>
              <Link href="/contact">Get in Touch Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary rounded-none px-10 h-14 text-lg font-bold w-full sm:w-auto transition-all" asChild>
              <a href="tel:+919537731072">Call +91 9537731072</a>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
