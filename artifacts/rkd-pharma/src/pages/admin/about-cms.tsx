import { AdminLayout } from "@/components/layout/AdminLayout";

export default function AdminAboutCMS() {
  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">About Content CMS</h1>
        <p className="text-slate-500 mt-1">Update company story, vision, mission and values.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center text-slate-500">
        About page CMS under construction.
      </div>
    </AdminLayout>
  );
}
