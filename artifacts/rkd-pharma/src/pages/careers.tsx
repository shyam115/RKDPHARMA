import { PublicLayout } from "@/components/layout/PublicLayout";
import { useGetCareers, getGetCareersQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, Clock, ChevronRight } from "lucide-react";
import { Link } from "wouter";

export default function Careers() {
  const { data: careers, isLoading } = useGetCareers({
    query: { queryKey: getGetCareersQueryKey() }
  });

  const activeCareers = careers?.filter(c => c.isActive) || [];

  return (
    <PublicLayout>
      <div className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Join Our Team</h1>
          <p className="text-lg text-slate-600">
            Build a rewarding career at RKD Pharma and help us ensure life-saving medicines reach those who need them most.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-slate-900">Open Positions</h2>
          
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-32 w-full rounded-xl" />
              <Skeleton className="h-32 w-full rounded-xl" />
              <Skeleton className="h-32 w-full rounded-xl" />
            </div>
          ) : activeCareers.length > 0 ? (
            <div className="space-y-6">
              {activeCareers.map(career => (
                <div key={career.id} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-primary/50 transition-colors group">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{career.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
                        <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {career.department}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {career.location}</span>
                        <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {career.type}</span>
                      </div>
                      <p className="text-slate-600 line-clamp-2">{career.description}</p>
                    </div>
                    <Button asChild className="shrink-0 group-hover:bg-primary">
                      <Link href="/contact">
                        Apply Now <ChevronRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-dashed border-slate-300 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-8 w-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No Open Positions Currently</h3>
              <p className="text-slate-500 mb-6">We don't have any specific openings right now, but we are always looking for great talent.</p>
              <Button asChild variant="outline">
                <Link href="/contact">Send General Application</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
