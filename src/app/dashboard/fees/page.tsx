"use client"

import * as React from 'react';
import { cn } from '@/lib/utils';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  CreditCard, 
  Download, 
  AlertCircle, 
  FileText, 
  GraduationCap, 
  Printer, 
  Loader2, 
  Smartphone, 
  Building2, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  RefreshCcw
} from 'lucide-react';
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
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function FeesPage() {
  const { toast } = useToast();
  const [user, setUser] = React.useState<any>(null);
  const [fees, setFees] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedInvoice, setSelectedInvoice] = React.useState<any>(null);
  const [isReceiptOpen, setIsReceiptOpen] = React.useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState<'UPI' | 'Card' | 'Net Banking'>('UPI');
  const [isProcessing, setIsProcessing] = React.useState(false);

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

  const handlePay = async () => {
    if (!selectedInvoice) return;
    
    setIsProcessing(true);
    try {
      const updatedRecord = { 
        ...selectedInvoice, 
        status: 'Paid', 
        paymentMethod,
        date: new Date().toISOString().split('T')[0],
        paidDate: new Date().toISOString()
      };
      
      const response = await fetch('/api/data/fee_records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedRecord)
      });

      if (response.ok) {
        toast({ title: "Payment Verified", description: `Amount of ₹${selectedInvoice.amount.toLocaleString()} processed via ${paymentMethod}.` });
        setIsPaymentOpen(false);
        if (user) fetchFees(user.id);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Gateway Error", description: "Could not finalize payment record." });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-8 print:hidden animate-in fade-in duration-500 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary uppercase">Financial Ledger</h1>
            <p className="text-muted-foreground font-medium">Academic node billing and persistent transaction history.</p>
          </div>
          <Button variant="outline" size="icon" onClick={() => fetchFees(user.id)} disabled={loading}>
            <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Total Disbursed" value={`₹${totalPaid.toLocaleString()}`} icon={CheckCircle2} className="bg-white" />
          <StatCard 
            label="Outstanding Balance" 
            value={`₹${pendingDues.toLocaleString()}`} 
            icon={AlertCircle} 
            className={cn("bg-white", pendingDues > 0 && "border-l-4 border-l-amber-500 shadow-amber-50")} 
          />
          <StatCard label="Audit Status" value={pendingDues > 0 ? "ACTION REQ" : "VERIFIED"} icon={ShieldCheck} className="bg-white" />
        </div>

        <Card className="border-none shadow-sm overflow-hidden bg-white">
          <CardHeader className="bg-slate-50/50 border-b">
            <CardTitle className="text-xl font-black uppercase tracking-tight">Active Billing Node</CardTitle>
            <CardDescription className="text-xs font-bold uppercase tracking-widest opacity-60">Real-time sync with institutional accounts office</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="pl-6">Invoice ID</TableHead>
                  <TableHead>Service Segment</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due/Paid Date</TableHead>
                  <TableHead>Settlement Status</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={6} className="h-48 text-center text-[10px] font-black uppercase text-muted-foreground italic">Syncing Financial Registry...</TableCell></TableRow>
                ) : fees.length > 0 ? fees.map((f) => (
                  <TableRow key={f.id} className="hover:bg-slate-50 transition-colors group">
                    <TableCell className="pl-6 font-mono text-xs font-bold text-primary">{f.id}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-sm uppercase">{f.type} Fee</span>
                        {f.paymentMethod && <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Via {f.paymentMethod}</span>}
                      </div>
                    </TableCell>
                    <TableCell className="font-black">₹{f.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-xs font-medium text-muted-foreground">{f.date || f.dueDate}</TableCell>
                    <TableCell>
                      <Badge 
                        className={cn(
                          "border-none px-3 py-1 text-[9px] font-black uppercase tracking-widest",
                          f.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        )}
                        variant="outline"
                      >
                        {f.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      {f.status === 'Paid' ? (
                        <Button variant="ghost" size="sm" className="font-black text-[10px] uppercase hover:bg-primary/5" onClick={() => { setSelectedInvoice(f); setIsReceiptOpen(true); }}>
                          <FileText className="mr-2 h-3.5 w-3.5" /> View Receipt
                        </Button>
                      ) : (
                        <Button variant="default" size="sm" className="font-black text-[10px] uppercase shadow-lg shadow-primary/20 h-9" onClick={() => { setSelectedInvoice(f); setIsPaymentOpen(true); }}>
                          Initialize Payment <ChevronRight className="ml-1 h-3 w-3" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={6} className="h-48 text-center text-muted-foreground italic">No fee records located in session data.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Payment Selection Dialog */}
      <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
        <DialogContent className="sm:max-w-[450px] rounded-3xl overflow-hidden p-0 border-none shadow-2xl">
          <DialogHeader className="bg-primary p-8 text-white">
            <DialogTitle className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
              <CreditCard className="h-6 w-6" /> Secure Gateway
            </DialogTitle>
            <DialogDescription className="text-white/70 font-medium">Finalize settlement for {selectedInvoice?.type} Fee.</DialogDescription>
          </DialogHeader>
          <div className="p-8 space-y-8 bg-white">
            <div className="flex justify-between items-center p-5 rounded-2xl bg-slate-50 border-2 border-slate-100">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Payable Amount</p>
                <p className="text-3xl font-black text-primary">₹{selectedInvoice?.amount.toLocaleString()}</p>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-black text-[9px] px-3 uppercase">{selectedInvoice?.id}</Badge>
            </div>

            <div className="space-y-4">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Payment Method</Label>
              <RadioGroup value={paymentMethod} onValueChange={(v: any) => setPaymentMethod(v)} className="grid gap-3">
                <div className={cn(
                  "flex items-center space-x-3 p-4 rounded-xl border transition-all cursor-pointer",
                  paymentMethod === 'UPI' ? "bg-primary/5 border-primary shadow-sm" : "hover:bg-slate-50 border-slate-100"
                )} onClick={() => setPaymentMethod('UPI')}>
                  <RadioGroupItem value="UPI" id="upi" />
                  <Smartphone className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <Label htmlFor="upi" className="font-bold cursor-pointer">UPI Transfer</Label>
                    <p className="text-[9px] text-muted-foreground font-bold">GPay, PhonePe, Paytm</p>
                  </div>
                </div>
                <div className={cn(
                  "flex items-center space-x-3 p-4 rounded-xl border transition-all cursor-pointer",
                  paymentMethod === 'Card' ? "bg-primary/5 border-primary shadow-sm" : "hover:bg-slate-50 border-slate-100"
                )} onClick={() => setPaymentMethod('Card')}>
                  <RadioGroupItem value="Card" id="card" />
                  <CreditCard className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <Label htmlFor="card" className="font-bold cursor-pointer">Credit / Debit Card</Label>
                    <p className="text-[9px] text-muted-foreground font-bold">Visa, Mastercard, RuPay</p>
                  </div>
                </div>
                <div className={cn(
                  "flex items-center space-x-3 p-4 rounded-xl border transition-all cursor-pointer",
                  paymentMethod === 'Net Banking' ? "bg-primary/5 border-primary shadow-sm" : "hover:bg-slate-50 border-slate-100"
                )} onClick={() => setPaymentMethod('Net Banking')}>
                  <RadioGroupItem value="Net Banking" id="nb" />
                  <Building2 className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <Label htmlFor="nb" className="font-bold cursor-pointer">Net Banking</Label>
                    <p className="text-[9px] text-muted-foreground font-bold">All major institutional banks</p>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </div>
          <DialogFooter className="p-8 bg-slate-50/50 border-t">
            <Button variant="ghost" className="font-bold uppercase text-[10px]" onClick={() => setIsPaymentOpen(false)}>Cancel</Button>
            <Button className="h-12 px-8 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/25" onClick={handlePay} disabled={isProcessing}>
              {isProcessing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Verifying...</> : `Confirm ₹${selectedInvoice?.amount.toLocaleString()}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Enhanced Receipt Dialog */}
      <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden border-none shadow-2xl rounded-3xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Fee Receipt</DialogTitle>
            <DialogDescription>Institutional proof of payment generated by UniNexus Node.</DialogDescription>
          </DialogHeader>
          <div className="bg-white p-10 space-y-10" id="printable-receipt">
            <div className="flex justify-between items-start border-b-2 border-slate-100 pb-10">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-primary">
                  <GraduationCap className="h-10 w-10" />
                  <span className="text-3xl font-black tracking-tighter uppercase">UniNexus AI</span>
                </div>
                <div className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] bg-slate-50 px-3 py-1 rounded-full w-fit">Institutional Receipt Node</div>
              </div>
              <div className="text-right space-y-1">
                <h2 className="text-4xl font-black uppercase text-slate-900">Receipt</h2>
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Verified Digital Document</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12">
              <div className="space-y-4">
                <div>
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest mb-1">Passenger / Student Node</p>
                  <p className="text-xl font-black text-slate-900 uppercase">{user.name}</p>
                  <p className="text-xs font-mono font-bold text-primary mt-1">ID: {user.id}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest mb-1">Academic Segment</p>
                  <p className="text-xs font-bold">{user.course || "General Registry"}</p>
                </div>
              </div>
              <div className="text-right space-y-4">
                <div>
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest mb-1">Transaction Node</p>
                  <p className="text-sm font-mono font-black">{selectedInvoice?.id}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest mb-1">Settlement Status</p>
                  <p className="text-sm font-black text-green-600 uppercase flex items-center justify-end gap-2">
                    <ShieldCheck className="h-4 w-4" /> Fully Reconciled
                  </p>
                </div>
              </div>
            </div>

            <div className="border-2 border-slate-100 rounded-3xl overflow-hidden shadow-inner">
               <div className="bg-slate-50 p-4 border-b-2 border-slate-100 flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Description</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Amount</span>
               </div>
               <div className="p-8 flex justify-between items-center">
                  <div className="space-y-1">
                    <p className="text-lg font-black uppercase text-slate-900">{selectedInvoice?.type} Fee</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">Session Node 2024-25 • Method: {selectedInvoice?.paymentMethod || "Direct"}</p>
                  </div>
                  <p className="text-3xl font-black text-slate-900">₹{selectedInvoice?.amount.toLocaleString()}</p>
               </div>
            </div>

            <div className="flex justify-between items-center pt-6 opacity-60">
               <div className="space-y-1">
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Digital Auth Key</p>
                  <p className="text-[9px] font-mono font-bold">AUTH-SYNC-{Date.now()}-NODE</p>
               </div>
               <div className="text-right space-y-1">
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Paid On</p>
                  <p className="text-xs font-black uppercase">{selectedInvoice?.date || new Date().toLocaleDateString()}</p>
               </div>
            </div>

            <div className="pt-10 border-t-2 border-slate-100 text-center space-y-2">
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em]">Institutional Verification Required • System Generated Node</p>
              <p className="text-[10px] text-muted-foreground italic font-medium">Thank you for your timely institutional settlement.</p>
            </div>
          </div>
          <DialogFooter className="bg-slate-50 p-6 border-t flex gap-3 justify-end print:hidden">
            <Button variant="outline" size="sm" className="font-bold uppercase text-[10px]" onClick={() => setIsReceiptOpen(false)}>Close Node</Button>
            <Button size="sm" className="font-black uppercase text-[10px] px-6 shadow-lg shadow-primary/20" onClick={() => window.print()}>
              <Printer className="mr-2 h-4 w-4" /> Push to Printer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
