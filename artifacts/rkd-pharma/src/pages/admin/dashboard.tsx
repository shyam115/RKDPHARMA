import { AdminLayout } from "@/components/layout/AdminLayout";

export default function Dashboard() {
  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8 text-slate-900">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Products", value: "245" },
          { label: "Total Brands", value: "18" },
          { label: "New Inquiries", value: "5" },
          { label: "Gallery Items", value: "32" },
        ].map(stat => (
          <div key={stat.label} className="bg-white p-6 rounded-xl border shadow-sm">
            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
