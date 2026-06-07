import { AdminLayout } from "@/components/layout/AdminLayout";
import { useGetAboutContent, useUpdateAboutContent, getGetAboutContentQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, RefreshCw, Info, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function AdminAboutCMS() {
  const { toast } = useToast();
  const qc = useQueryClient();
  const { data: content, isLoading } = useGetAboutContent({
    query: { queryKey: getGetAboutContentQueryKey() }
  });
  const updateMutation = useUpdateAboutContent();

  const [form, setForm] = useState({
    story: "", vision: "", mission: "", values: "",
    infrastructure: "", distributionNetwork: "", qualityAssurance: "",
    certifications: "", timeline: "",
  });
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (content) {
      setForm({
        story: content.story ?? "",
        vision: content.vision ?? "",
        mission: content.mission ?? "",
        values: (() => {
          try {
            const v = JSON.parse(content.values ?? "[]");
            return Array.isArray(v) ? v.join(", ") : content.values ?? "";
          } catch { return content.values ?? ""; }
        })(),
        infrastructure: content.infrastructure ?? "",
        distributionNetwork: content.distributionNetwork ?? "",
        qualityAssurance: content.qualityAssurance ?? "",
        certifications: content.certifications ?? "",
        timeline: (() => {
          try {
            const t = JSON.parse(content.timeline ?? "[]");
            if (Array.isArray(t)) {
              return t.map((e: { year: string; event: string }) => `${e.year}: ${e.event}`).join("\n");
            }
            return content.timeline ?? "";
          } catch { return content.timeline ?? ""; }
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
    const valuesArr = form.values.split(",").map(v => v.trim()).filter(Boolean);
    const timelineArr = form.timeline
      .split("\n")
      .map(l => l.trim())
      .filter(Boolean)
      .map(line => {
        const match = line.match(/^(\d{4}):\s*(.+)$/);
        return match ? { year: match[1], event: match[2] } : { year: "", event: line };
      });

    updateMutation.mutate({
      data: {
        story: form.story,
        vision: form.vision,
        mission: form.mission,
        values: JSON.stringify(valuesArr),
        infrastructure: form.infrastructure,
        distributionNetwork: form.distributionNetwork,
        qualityAssurance: form.qualityAssurance,
        certifications: form.certifications,
        timeline: JSON.stringify(timelineArr),
      }
    }, {
      onSuccess: () => {
        toast({ title: "About Page Updated", description: "Changes are now live on the website." });
        qc.invalidateQueries({ queryKey: getGetAboutContentQueryKey() });
        setDirty(false);
      },
      onError: () => toast({ variant: "destructive", title: "Error", description: "Failed to save changes." }),
    });
  };

  const handleReset = () => {
    if (content) {
      setForm({
        story: content.story ?? "",
        vision: content.vision ?? "",
        mission: content.mission ?? "",
        values: (() => {
          try {
            const v = JSON.parse(content.values ?? "[]");
            return Array.isArray(v) ? v.join(", ") : content.values ?? "";
          } catch { return content.values ?? ""; }
        })(),
        infrastructure: content.infrastructure ?? "",
        distributionNetwork: content.distributionNetwork ?? "",
        qualityAssurance: content.qualityAssurance ?? "",
        certifications: content.certifications ?? "",
        timeline: (() => {
          try {
            const t = JSON.parse(content.timeline ?? "[]");
            if (Array.isArray(t)) return t.map((e: { year: string; event: string }) => `${e.year}: ${e.event}`).join("\n");
            return content.timeline ?? "";
          } catch { return content.timeline ?? ""; }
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
            <Info className="h-5 w-5 text-primary" />
            <h1 className="text-3xl font-bold text-slate-900">About Page CMS</h1>
          </div>
          <p className="text-slate-500 text-sm">Edit company story, vision, mission, and values. Changes go live immediately.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <a href="/about" target="_blank" rel="noopener noreferrer">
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
          {/* Core Identity */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary inline-block" />
              Company Story & Identity
            </h2>
            <div className="space-y-4">
              <div>
                <Label>Company Story</Label>
                <Textarea
                  value={form.story}
                  onChange={e => set("story", e.target.value)}
                  placeholder="The founding story of RKD Pharma..."
                  className="mt-1" rows={5}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Vision</Label>
                  <Textarea
                    value={form.vision}
                    onChange={e => set("vision", e.target.value)}
                    placeholder="Long-term vision statement..."
                    className="mt-1" rows={3}
                  />
                </div>
                <div>
                  <Label>Mission</Label>
                  <Textarea
                    value={form.mission}
                    onChange={e => set("mission", e.target.value)}
                    placeholder="Mission statement..."
                    className="mt-1" rows={3}
                  />
                </div>
              </div>
              <div>
                <Label>Core Values <span className="text-slate-400 font-normal">(comma-separated)</span></Label>
                <Input
                  value={form.values}
                  onChange={e => set("values", e.target.value)}
                  placeholder="Integrity, Speed, Reliability, Quality, Care"
                  className="mt-1"
                />
              </div>
            </div>
          </div>

          {/* Operations */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
              Operations & Quality
            </h2>
            <div className="space-y-4">
              <div>
                <Label>Infrastructure</Label>
                <Textarea
                  value={form.infrastructure}
                  onChange={e => set("infrastructure", e.target.value)}
                  placeholder="Storage facilities, warehousing, cold chain..."
                  className="mt-1" rows={3}
                />
              </div>
              <div>
                <Label>Distribution Network</Label>
                <Textarea
                  value={form.distributionNetwork}
                  onChange={e => set("distributionNetwork", e.target.value)}
                  placeholder="Cities served, delivery coverage..."
                  className="mt-1" rows={3}
                />
              </div>
              <div>
                <Label>Quality Assurance</Label>
                <Textarea
                  value={form.qualityAssurance}
                  onChange={e => set("qualityAssurance", e.target.value)}
                  placeholder="Quality control processes, authenticity..."
                  className="mt-1" rows={3}
                />
              </div>
              <div>
                <Label>Certifications & Licenses</Label>
                <Textarea
                  value={form.certifications}
                  onChange={e => set("certifications", e.target.value)}
                  placeholder="ISO certifications, drug license, etc..."
                  className="mt-1" rows={2}
                />
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500 inline-block" />
              Company Timeline
            </h2>
            <div>
              <Label>
                Milestones{" "}
                <span className="text-slate-400 font-normal">(format: YYYY: Event description, one per line)</span>
              </Label>
              <Textarea
                value={form.timeline}
                onChange={e => set("timeline", e.target.value)}
                placeholder={"2012: RKD Pharma founded in Ranip, Ahmedabad\n2014: Expanded product range to specialty injections\n2016: Started emergency medicine delivery services"}
                className="mt-1 font-mono text-sm" rows={8}
              />
              <p className="text-xs text-slate-400 mt-1">
                {form.timeline.split("\n").filter(l => l.trim()).length} milestones
              </p>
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
