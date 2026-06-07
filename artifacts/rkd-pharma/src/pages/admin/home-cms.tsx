import { AdminLayout } from "@/components/layout/AdminLayout";
import { useGetHomeContent, useUpdateHomeContent, getGetHomeContentQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, RefreshCw, Home, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function AdminHomeCMS() {
  const { toast } = useToast();
  const qc = useQueryClient();
  const { data: content, isLoading } = useGetHomeContent({
    query: { queryKey: getGetHomeContentQueryKey() }
  });
  const updateMutation = useUpdateHomeContent();

  const [form, setForm] = useState({
    heroHeadline: "",
    heroSubheading: "",
    heroCta1: "",
    heroCta2: "",
    introTitle: "",
    introText: "",
    whyChooseTitle: "",
    whyChoosePoints: "",
  });
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (content) {
      setForm({
        heroHeadline: content.heroHeadline ?? "",
        heroSubheading: content.heroSubheading ?? "",
        heroCta1: content.heroCta1 ?? "",
        heroCta2: content.heroCta2 ?? "",
        introTitle: content.introTitle ?? "",
        introText: content.introText ?? "",
        whyChooseTitle: content.whyChooseTitle ?? "",
        whyChoosePoints: (() => {
          try {
            const pts = JSON.parse(content.whyChoosePoints ?? "[]");
            return Array.isArray(pts) ? pts.join("\n") : content.whyChoosePoints ?? "";
          } catch { return content.whyChoosePoints ?? ""; }
        })(),
      });
      setDirty(false);
    }
  }, [content]);

  const set = (k: keyof typeof form, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    setDirty(true);
  };

  const handleSave = () => {
    const points = form.whyChoosePoints
      .split("\n")
      .map(l => l.trim())
      .filter(Boolean);

    updateMutation.mutate({
      data: {
        heroHeadline: form.heroHeadline,
        heroSubheading: form.heroSubheading,
        heroCta1: form.heroCta1,
        heroCta2: form.heroCta2,
        introTitle: form.introTitle,
        introText: form.introText,
        whyChooseTitle: form.whyChooseTitle,
        whyChoosePoints: JSON.stringify(points),
      }
    }, {
      onSuccess: () => {
        toast({ title: "Homepage Updated", description: "Changes are now live on the website." });
        qc.invalidateQueries({ queryKey: getGetHomeContentQueryKey() });
        setDirty(false);
      },
      onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to save changes." }),
    });
  };

  const handleReset = () => {
    if (content) {
      setForm({
        heroHeadline: content.heroHeadline ?? "",
        heroSubheading: content.heroSubheading ?? "",
        heroCta1: content.heroCta1 ?? "",
        heroCta2: content.heroCta2 ?? "",
        introTitle: content.introTitle ?? "",
        introText: content.introText ?? "",
        whyChooseTitle: content.whyChooseTitle ?? "",
        whyChoosePoints: (() => {
          try {
            const pts = JSON.parse(content.whyChoosePoints ?? "[]");
            return Array.isArray(pts) ? pts.join("\n") : content.whyChoosePoints ?? "";
          } catch { return content.whyChoosePoints ?? ""; }
        })(),
      });
      setDirty(false);
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Home className="h-5 w-5 text-primary" />
            <h1 className="text-3xl font-bold text-slate-900">Homepage CMS</h1>
          </div>
          <p className="text-slate-500 text-sm">Changes save instantly and reflect live on the public website.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <a href="/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" /> Preview
            </a>
          </Button>
          {dirty && (
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RefreshCw className="mr-2 h-4 w-4" /> Reset
            </Button>
          )}
          <Button onClick={handleSave} disabled={updateMutation.isPending || !dirty}>
            {updateMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Save Changes
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-24"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>
      ) : (
        <div className="space-y-6">
          {/* Hero Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary inline-block" />
              Hero Section
            </h2>
            <div className="space-y-4">
              <div>
                <Label>Hero Headline</Label>
                <Input
                  value={form.heroHeadline}
                  onChange={e => set("heroHeadline", e.target.value)}
                  placeholder="Main heading shown in the hero banner"
                  className="mt-1 text-base"
                />
                <p className="text-xs text-slate-400 mt-1">{form.heroHeadline.length} chars</p>
              </div>
              <div>
                <Label>Hero Subheading</Label>
                <Textarea
                  value={form.heroSubheading}
                  onChange={e => set("heroSubheading", e.target.value)}
                  placeholder="Subtitle shown below the headline"
                  className="mt-1" rows={2}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Primary Button Label</Label>
                  <Input value={form.heroCta1} onChange={e => set("heroCta1", e.target.value)} placeholder="e.g. Explore Products" className="mt-1" />
                </div>
                <div>
                  <Label>Secondary Button Label</Label>
                  <Input value={form.heroCta2} onChange={e => set("heroCta2", e.target.value)} placeholder="e.g. Contact Us" className="mt-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Intro Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
              Introduction Section
            </h2>
            <div className="space-y-4">
              <div>
                <Label>Section Title</Label>
                <Input value={form.introTitle} onChange={e => set("introTitle", e.target.value)} placeholder="e.g. About RKD Pharma" className="mt-1" />
              </div>
              <div>
                <Label>Introduction Text</Label>
                <Textarea
                  value={form.introText}
                  onChange={e => set("introText", e.target.value)}
                  placeholder="Introductory paragraph about RKD Pharma..."
                  className="mt-1" rows={4}
                />
              </div>
            </div>
          </div>

          {/* Why Choose Section */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500 inline-block" />
              "Why Choose Us" Section
            </h2>
            <div className="space-y-4">
              <div>
                <Label>Section Title</Label>
                <Input value={form.whyChooseTitle} onChange={e => set("whyChooseTitle", e.target.value)} placeholder="e.g. Why Choose RKD Pharma" className="mt-1" />
              </div>
              <div>
                <Label>Bullet Points <span className="text-slate-400 font-normal">(one per line)</span></Label>
                <Textarea
                  value={form.whyChoosePoints}
                  onChange={e => set("whyChoosePoints", e.target.value)}
                  placeholder={"Special Rates for all products\nFast Delivery Services\nAuthentic & Quality Products"}
                  className="mt-1 font-mono text-sm" rows={8}
                />
                <p className="text-xs text-slate-400 mt-1">
                  {form.whyChoosePoints.split("\n").filter(l => l.trim()).length} bullet points
                </p>
              </div>
            </div>
          </div>

          {dirty && (
            <div className="flex justify-end pt-2">
              <Button onClick={handleSave} disabled={updateMutation.isPending} size="lg">
                {updateMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Save All Changes
              </Button>
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
