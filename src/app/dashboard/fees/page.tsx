
"use client"

import * as React from 'react';
import { cn } from '@/lib/utils';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CreditCard, Download, AlertCircle, FileText, GraduationCap, Printer, Loader2 } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export default function FeesPage() {
  const { toast } = useToast();
  const [user, setUser] = React.useState<any>(null);
  const [fees, setFees] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedInvoice, setSelectedInvoice] = React.useState<any>(null);
  const [isReceiptOpen, setIsReceiptOpen] = React.useState(false);

  const fetchFees = async (studentId: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/data/fee_records?studentId=${studentId}&t=${Date.now()}`);
      const data = await res.json();
      setFees(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      fetchFees(u.id);
    }
  }, []);

  const totalPaid = fees.filter(f => f.status === 'Paid').reduce((s, f) => s + f.amount, 0);
  const pendingDues = fees.filter(f => f.status !== 'Paid').reduce((s, f) => s + f.amount, 0);

  const handlePay = async (invoice: any) => {
    toast({ title: "Processing Payment", description: "Secure institutional gateway connecting..." });
    try {
      const updatedRecord = { 
        ...invoice, 
        status: 'Paid', 
        date: new Date().toISOString().split('T')[0] 
      };
      
      const response = await fetch('/api/data/fee_records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedRecord)
      });

      if (response.ok) {
        toast({ title: "Success", description: "Payment verified and sync with ledger complete." });
        if (user) fetchFees(user.id);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Gateway Error", description: "Could not finalize payment record." });
    }
  };

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-6 print:hidden animate-in fade-in duration-500">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Fee Management</h1>
          <p className="text-muted-foreground font-medium">View and manage your academic and service fees.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Total Paid" value={`₹${totalPaid.toLocaleString()}`} icon={CreditCard} />
          <StatCard 
            label="Pending Dues" 
            value={`₹${pendingDues.toLocaleString()}`} 
            icon={AlertCircle} 
            className={pendingDues > 0 ? "bg-amber-50" : ""} 
          />
          <StatCard label="Dues Status" value={pendingDues > 0 ? "Outstanding" : "Cleared"} icon={Download} />
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>All academic and hostel fee records.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Fee Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={6} className="h-32 text-center text-xs font-black uppercase text-muted-foreground">Syncing ledger...</TableCell></TableRow>
                ) : fees.length > 0 ? fees.map((f) => (
                  <TableRow key={f.id}>
                    <TableCell className="font-mono text-xs font-bold">{f.id}</TableCell>
                    <TableCell className="font-medium">{f.type} Fee</TableCell>
                    <TableCell>₹{f.amount.toLocaleString()}</TableCell>
                    <TableCell>{f.date || f.dueDate}</TableCell>
                    <TableCell>
                      <Badge 
                        className={cn(
                          "border-none px-3",
                          f.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        )}
                        variant="outline"
                      >
                        {f.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {f.status === 'Paid' ? (
                        <Button variant="ghost" size="sm" onClick={() => { setSelectedInvoice(f); setIsReceiptOpen(true); }}>
                          <FileText className="mr-2 h-4 w-4" /> Receipt
                        </Button>
                      ) : (
                        <Button variant="default" size="sm" onClick={() => handlePay(f)}>Pay Now</Button>
                      )}
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={6} className="h-32 text-center text-muted-foreground italic">No fee records found.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden border-none shadow-2xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Fee Receipt</DialogTitle>
            <DialogDescription>Institutional proof of payment.</DialogDescription>
          </DialogHeader>
          <div className="bg-white p-8 space-y-8" id="printable-receipt">
            <div className="flex justify-between items-start border-b pb-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <GraduationCap className="h-8 w-8" />
                  <span className="text-2xl font-black tracking-tight">UniNexus AI</span>
                </div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Digital Payment Confirmation</div>
              </div>
              <div className="text-right"><h2 className="text-3xl font-black uppercase">Receipt</h2></div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-muted-foreground">Student Details</p>
                <p className="text-lg font-bold">{user.name}</p>
                <p className="text-sm font-mono text-muted-foreground">{user.id}</p>
              </div>
              <div className="text-right space-y-1">
                <p className="text-sm font-bold">No: <span className="font-mono">{selectedInvoice?.id}</span></p>
                <p className="text-sm font-bold text-green-600">Status: FULLY PAID</p>
              </div>
            </div>

            <div className="border rounded-xl overflow-hidden p-6 bg-slate-50 flex justify-between items-center">
               <div className="space-y-1">
                 <p className="font-bold">{selectedInvoice?.type} Fee</p>
                 <p className="text-xs text-muted-foreground">Session 2024-25</p>
               </div>
               <p className="text-2xl font-black">₹{selectedInvoice?.amount.toLocaleString()}</p>
            </div>

            <div className="pt-8 border-t text-center space-y-2">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Computer Generated Document • No signature required</p>
              <p className="text-[10px] text-muted-foreground italic">Thank you for your timely payment.</p>
            </div>
          </div>
          <DialogFooter className="bg-slate-50 p-4 border-t flex gap-2 justify-end print:hidden">
            <Button variant="outline" size="sm" onClick={() => setIsReceiptOpen(false)}>Close</Button>
            <Button size="sm" onClick={() => window.print()}><Printer className="mr-2 h-4 w-4" /> Print</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
