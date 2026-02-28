
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CreditCard, Download, AlertCircle, Printer, FileText, GraduationCap } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { studentSpecificData } from '@/lib/mock-data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

interface Invoice {
  id: string;
  type: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending';
}

export default function FeesPage() {
  const [user, setUser] = React.useState<User | null>(null);
  const { toast } = useToast();
  const [hostelPaid, setHostelPaid] = React.useState(false);
  const [selectedInvoice, setSelectedInvoice] = React.useState<Invoice | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = React.useState(false);

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) return null;

  const enrollment = studentSpecificData[user.id] || {};

  // Dynamically generate invoices based on enrollment
  const allInvoices: Invoice[] = [
    { id: 'INV-2024-001', type: 'Tuition Fee (Sem 1)', amount: 15000, date: 'Aug 01, 2024', status: 'Paid' },
  ];

  if (enrollment.transport) {
    allInvoices.push({ id: 'INV-2024-002', type: 'Transport Fee', amount: 2000, date: 'Aug 05, 2024', status: 'Paid' });
  }

  if (enrollment.hostel) {
    allInvoices.push({ 
      id: 'INV-2024-003', 
      type: 'Hostel Fee', 
      amount: 5000, 
      date: hostelPaid ? 'Sep 05, 2024' : '-', 
      status: hostelPaid ? 'Paid' : 'Pending' 
    });
  }

  const totalPaid = allInvoices
    .filter(inv => inv.status === 'Paid')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const pendingDues = allInvoices
    .filter(inv => inv.status === 'Pending')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const handleShowReceipt = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsReceiptOpen(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const handlePay = () => {
    toast({
      title: "Initiating Payment",
      description: "Secure payment window opening...",
    });
    setTimeout(() => {
      setHostelPaid(true);
      toast({
        title: "Payment Successful",
        description: "Your Hostel Fee has been successfully processed.",
      });
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 print:hidden">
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
          <StatCard label="Next Due Date" value={pendingDues > 0 ? "Sept 15, 2024" : "N/A"} icon={Download} />
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>A detailed list of all your fee payments and receipts.</CardDescription>
            </div>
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
                {allInvoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className="font-mono text-xs font-bold">{inv.id}</TableCell>
                    <TableCell className="font-medium">{inv.type}</TableCell>
                    <TableCell>₹{inv.amount.toLocaleString()}</TableCell>
                    <TableCell>{inv.date}</TableCell>
                    <TableCell>
                      <Badge 
                        className={inv.status === 'Paid' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-amber-100 text-amber-700 hover:bg-amber-100'}
                        variant="outline"
                      >
                        {inv.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {inv.status === 'Paid' ? (
                        <Button variant="ghost" size="sm" onClick={() => handleShowReceipt(inv)}>
                          <FileText className="mr-2 h-4 w-4" /> Receipt
                        </Button>
                      ) : (
                        <Button variant="default" size="sm" onClick={handlePay}>Pay Now</Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden border-none shadow-2xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Fee Payment Receipt</DialogTitle>
            <DialogDescription>
              Digital confirmation of your fee payment for {selectedInvoice?.type}.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-white p-8 space-y-8" id="printable-receipt">
            <div className="flex justify-between items-start border-b pb-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <GraduationCap className="h-8 w-8" />
                  <span className="text-2xl font-black tracking-tight">UniNexus AI</span>
                </div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-widest">
                  Integrated Student ERP Platform<br />
                  Campus Road, Cyber City, 11001
                </div>
              </div>
              <div className="text-right space-y-1">
                <h2 className="text-3xl font-black uppercase text-slate-900">Receipt</h2>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Digital Payment Confirmation</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-muted-foreground">Billed To</p>
                <p className="text-lg font-bold">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.course}</p>
                <p className="text-sm text-muted-foreground font-mono">{user.id}</p>
              </div>
              <div className="text-right space-y-1">
                <p className="text-[10px] font-black uppercase text-muted-foreground">Invoice Details</p>
                <p className="text-sm font-bold">No: <span className="font-mono">{selectedInvoice?.id}</span></p>
                <p className="text-sm font-bold">Date: {selectedInvoice?.date}</p>
                <p className="text-sm font-bold text-green-600">Status: FULLY PAID</p>
              </div>
            </div>

            <div className="border rounded-xl overflow-hidden">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-bold text-slate-900">Description</TableHead>
                    <TableHead className="text-right font-bold text-slate-900">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="py-6">
                      <p className="font-bold">{selectedInvoice?.type}</p>
                      <p className="text-xs text-muted-foreground">Academic Year 2024-25 • Session 1</p>
                    </TableCell>
                    <TableCell className="text-right font-mono font-bold text-lg">₹{selectedInvoice?.amount.toLocaleString()}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="flex justify-end pt-4">
              <div className="w-64 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-bold">₹{selectedInvoice?.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (Inclusive)</span>
                  <span className="font-bold">₹0.00</span>
                </div>
                <div className="flex justify-between items-center border-t pt-3">
                  <span className="text-lg font-black uppercase">Total Paid</span>
                  <span className="text-2xl font-black text-primary">₹{selectedInvoice?.amount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                This is a computer generated document. No signature required.
              </div>
              <p className="text-[10px] text-muted-foreground italic">
                Thank you for your payment. For any discrepancies, please contact the accounts department at accounts@uninexus.edu.
              </p>
            </div>
          </div>

          <DialogFooter className="bg-slate-50 p-4 border-t flex flex-row justify-between items-center print:hidden">
            <p className="text-xs text-muted-foreground font-medium">UniNexus Secure Billing v2.4</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsReceiptOpen(false)}>Close</Button>
              <Button size="sm" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" /> Print Receipt
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
