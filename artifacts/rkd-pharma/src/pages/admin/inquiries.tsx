import { AdminLayout } from "@/components/layout/AdminLayout";
import { useGetInquiries, getGetInquiriesQueryKey, useUpdateInquiry } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminInquiries() {
  const { data: inquiriesPage, isLoading, refetch } = useGetInquiries({ limit: 50 }, {
    query: { queryKey: getGetInquiriesQueryKey({ limit: 50 }) }
  });
  
  const updateMutation = useUpdateInquiry();
  const { toast } = useToast();

  const handleMarkReplied = (id: number) => {
    updateMutation.mutate({ id, data: { status: 'replied' } }, {
      onSuccess: () => {
        toast({ title: "Success", description: "Inquiry marked as replied" });
        refetch();
      },
      onError: () => {
        toast({ variant: "destructive", title: "Error", description: "Failed to update inquiry" });
      }
    });
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Inquiries</h1>
        <p className="text-slate-500 mt-1">Manage messages received from the contact form.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center p-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiriesPage?.data?.map((inquiry) => (
                <TableRow key={inquiry.id}>
                  <TableCell className="text-slate-500 text-sm">{new Date(inquiry.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="font-medium">{inquiry.name}</TableCell>
                  <TableCell className="text-sm">
                    {inquiry.email}
                    {inquiry.phone && <span className="block text-xs text-slate-400">{inquiry.phone}</span>}
                  </TableCell>
                  <TableCell>{inquiry.subject || '-'}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      inquiry.status === 'new' ? 'bg-blue-100 text-blue-700' :
                      inquiry.status === 'replied' ? 'bg-green-100 text-green-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {inquiry.status.toUpperCase()}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    {inquiry.status !== 'replied' && (
                      <Button variant="outline" size="sm" onClick={() => handleMarkReplied(inquiry.id)}>
                        <CheckCircle2 className="mr-2 h-4 w-4" /> Mark Replied
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              {(!inquiriesPage?.data || inquiriesPage.data.length === 0) && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                    No inquiries found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </AdminLayout>
  );
}
