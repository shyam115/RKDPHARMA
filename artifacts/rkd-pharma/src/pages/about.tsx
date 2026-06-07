import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetAboutContent } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Shield, Target, Eye, Award, Clock, Users } from "lucide-react";

export default function About() {
  const { data: content, isLoading } = useGetAboutContent();

  return (
    <PublicLayout>
      <div className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1585435557343-3b092031a831?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block px-3 py-1 rounded-full glass-dark text-secondary text-sm font-bold uppercase tracking-wider mb-6">
            Company Profile
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">About RKD Pharma</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">Delivering trust and critical care medicines across Gujarat since 2012.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        {isLoading ? (
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <Skeleton className="h-10 w-1/3 bg-slate-100" />
              <Skeleton className="h-64 w-full bg-slate-100" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-40 w-full bg-slate-100" />
              <Skeleton className="h-40 w-full bg-slate-100" />
              <Skeleton className="h-40 w-full bg-slate-100" />
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <div className="sticky top-28">
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-900 tracking-tight">Our Story</h2>
                <div className="w-16 h-1 bg-secondary mb-8"></div>
                <div className="prose prose-lg prose-slate text-slate-600 font-light leading-relaxed mb-12">
                  <p className="whitespace-pre-wrap">{content?.story}</p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-50 p-6 border border-slate-100 flex flex-col items-center text-center">
                    <Clock className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-bold text-3xl text-slate-900 mb-1">12+</h4>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Years Exp.</p>
                  </div>
                  <div className="bg-slate-50 p-6 border border-slate-100 flex flex-col items-center text-center">
                    <BuildingIcon className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-bold text-3xl text-slate-900 mb-1">1000+</h4>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Hospitals</p>
                  </div>
                  <div className="bg-slate-50 p-6 border border-slate-100 flex flex-col items-center text-center">
                    <Award className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-bold text-3xl text-slate-900 mb-1">100%</h4>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Quality</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="bg-white p-10 border border-slate-200 shadow-xl hover:border-primary/20 transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Eye className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900">Our Vision</h3>
                    <p className="text-slate-600 leading-relaxed font-light">{content?.vision}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-10 border border-slate-200 shadow-xl hover:border-secondary/20 transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
                    <Target className="w-8 h-8 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900">Our Mission</h3>
                    <p className="text-slate-600 leading-relaxed font-light">{content?.mission}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-10 border border-slate-200 shadow-xl hover:border-accent/20 transition-colors relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <Shield className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900">Our Values</h3>
                    <p className="text-slate-600 leading-relaxed font-light">{content?.values}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}

// Temporary icon component since Building isn't exported from lucide-react in this exact version apparently, though it usually is. Using Users as fallback in imports but let's define a simple building icon just in case or use Users.
function BuildingIcon(props: any) {
  return <Users {...props} />;
}
