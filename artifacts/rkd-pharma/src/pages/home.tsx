import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Clock, Award, Pill } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay bg-gradient-to-r from-primary/80 to-secondary/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Delivering Life-Saving Medicines With Precision & Trust
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
              RKD Pharma is Ahmedabad's premier pharmaceutical distributor, specializing in critical care, antibiotics, and specialty injections since 2012.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                <Link href="/products">Explore Products</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-transparent border-white text-white hover:bg-white/10 hover:text-white">
                <Link href="/contact">Contact Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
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

      {/* Categories */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Specialities</h2>
            <p className="text-muted-foreground">Comprehensive range of critical care and specialty medicines.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {['Antibiotics', 'Emergency Medicines', 'Life Saving Drugs', 'Specialty Injections', 'Critical Care', 'ICU Medicines', 'Anaesthesia', 'Anti Infectives'].map(cat => (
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
