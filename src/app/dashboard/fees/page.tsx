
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
  RefreshCcw,
  Receipt,
  QrCode,
  Banknote,
  Landmark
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
import { ScrollArea } from '@/components/ui/scroll-area';

export default function FeesPage() {
  const { toast } = useToast();
  const [user, setUser] = React.useState<any>(null);
  const [fees, setFees] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedInvoice, setSelectedInvoice] = React.useState<any>(null);
  const [isReceiptOpen, setIsReceiptOpen] = React.useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState<'UPI' | 'Bank Transfer' | 'Cash in Office'>('UPI');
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
        toast({ title: "Settlement Confirmed", description: `Amount of ₹${selectedInvoice.amount.toLocaleString()} reconciled via ${paymentMethod}.` });
        setIsPaymentOpen(false);
        if (user) fetchFees(user.id);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Gateway Error", description: "Could not finalize settlement record." });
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
          <Button variant="outline" size="icon" onClick={() => fetchFees(user.id)} disabled={loading} className="h-12 w-12 rounded-2xl border-2">
            <RefreshCcw className={cn("h-5 w-5", loading && "animate-spin")} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Disbursed" value={`₹${totalPaid.toLocaleString()}`} icon={CheckCircle2} className="bg-white border-b-4 border-b-green-500 shadow-xl rounded-2xl" />
          <StatCard 
            label="Outstanding" 
            value={`₹${pendingDues.toLocaleString()}`} 
            icon={AlertCircle} 
            className={cn("bg-white border-b-4 rounded-2xl shadow-xl", pendingDues > 0 ? "border-b-amber-500 shadow-amber-50" : "border-b-primary")} 
          />
          <StatCard label="Audit Status" value={pendingDues > 0 ? "RECON REQUIRED" : "VERIFIED"} icon={ShieldCheck} className="bg-white border-b-4 border-b-primary rounded-2xl shadow-xl" />
        </div>

        <Card className="border-none shadow-2xl overflow-hidden bg-white rounded-[2rem] md:rounded-[2.5rem]">
          <CardHeader className="bg-slate-50/50 border-b p-6 md:p-8">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-xl md:text-2xl font-black uppercase tracking-tighter">Active Billing Grid</CardTitle>
                <CardDescription className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Real-time sync with accounts office</CardDescription>
              </div>
              <Badge variant="outline" className="bg-white px-4 py-1.5 font-black text-[9px] uppercase border-slate-200 hidden sm:flex">SYNCED LEDGER</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/80">
                  <TableRow>
                    <TableHead className="pl-6 md:pl-8 py-5 text-[9px] md:text-[10px] font-black uppercase tracking-widest">Invoice Node</TableHead>
                    <TableHead className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">Service Segment</TableHead>
                    <TableHead className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">Amount</TableHead>
                    <TableHead className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">Status</TableHead>
                    <TableHead className="text-right pr-6 md:pr-8 text-[9px] md:text-[10px] font-black uppercase tracking-widest">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow><TableCell colSpan={5} className="h-48 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground animate-pulse italic">Syncing Financial Registry...</TableCell></TableRow>
                  ) : fees.length > 0 ? fees.map((f) => (
                    <TableRow key={f.id} className="hover:bg-slate-50/50 transition-colors group">
                      <TableCell className="pl-6 md:pl-8 py-6 font-mono text-[10px] md:text-[11px] font-black text-primary">{f.id}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-black text-xs uppercase text-slate-800">{f.type}</span>
                          <span className="text-[9px] font-bold text-muted-foreground uppercase">{f.date || f.dueDate}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-black text-sm">₹{f.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge 
                          className={cn(
                            "border-none px-3 py-1 text-[8px] md:text-[9px] font-black uppercase tracking-widest shadow-sm",
                            f.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                          )}
                          variant="outline"
                        >
                          {f.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6 md:pr-8">
                        {f.status === 'Paid' ? (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="font-black text-[9px] md:text-[10px] uppercase tracking-widest hover:bg-primary/5 h-10 px-4" 
                            onClick={() => { setSelectedInvoice(f); setIsReceiptOpen(true); }}
                          >
                            <Receipt className="mr-2 h-4 w-4 text-primary" /> Bill
                          </Button>
                        ) : (
                          <Button 
                            variant="default" 
                            size="sm" 
                            className="font-black text-[9px] md:text-[10px] uppercase tracking-widest shadow-xl shadow-primary/20 h-10 px-6 rounded-xl hover:scale-105 active:scale-95 transition-all" 
                            onClick={() => { setSelectedInvoice(f); setIsPaymentOpen(true); }}
                          >
                            Settle <ChevronRight className="ml-1 h-3.5 w-3.5" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow><TableCell colSpan={5} className="h-48 text-center text-muted-foreground italic text-xs font-bold uppercase opacity-40">No financial records detected.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Selection Dialog */}
      <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
        <DialogContent className="sm:max-w-[480px] rounded-[2.5rem] overflow-hidden p-0 border-none shadow-2xl w-[95vw]">
          <DialogHeader className="bg-primary p-8 md:p-10 text-white">
            <DialogTitle className="text-2xl md:text-3xl font-black uppercase tracking-tighter flex items-center gap-4">
              <CreditCard className="h-8 w-8" /> Secure Gateway
            </DialogTitle>
            <DialogDescription className="text-white/70 font-bold text-[10px] md:text-xs uppercase tracking-widest">Institutional Settlement Portal</DialogDescription>
          </DialogHeader>
          <div className="p-6 md:p-10 space-y-8 bg-white">
            <div className="flex justify-between items-center p-5 rounded-2xl bg-slate-50 border-2 border-slate-100 shadow-inner">
              <div className="space-y-1">
                <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Payable Node</p>
                <p className="text-2xl md:text-3xl font-black text-primary tracking-tighter">₹{selectedInvoice?.amount.toLocaleString()}</p>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-black text-[9px] px-3 py-1.5 uppercase rounded-lg">{selectedInvoice?.id}</Badge>
            </div>

            <div className="space-y-4">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Payment Protocol</Label>
              <RadioGroup value={paymentMethod} onValueChange={(v: any) => setPaymentMethod(v)} className="grid gap-3">
                <div className={cn(
                  "flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer",
                  paymentMethod === 'UPI' ? "bg-primary/5 border-primary shadow-lg" : "hover:bg-slate-50 border-slate-100"
                )} onClick={() => setPaymentMethod('UPI')}>
                  <RadioGroupItem value="UPI" id="upi" />
                  <Smartphone className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <Label htmlFor="upi" className="font-black uppercase text-[10px] cursor-pointer text-slate-800">UPI Instant Transfer</Label>
                    <p className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">GPay, PhonePe, Node</p>
                  </div>
                </div>
                <div className={cn(
                  "flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer",
                  paymentMethod === 'Bank Transfer' ? "bg-primary/5 border-primary shadow-lg" : "hover:bg-slate-50 border-slate-100"
                )} onClick={() => setPaymentMethod('Bank Transfer')}>
                  <RadioGroupItem value="Bank Transfer" id="bt" />
                  <Landmark className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <Label htmlFor="bt" className="font-black uppercase text-[10px] cursor-pointer text-slate-800">Net Banking / Transfer</Label>
                    <p className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">Major institutional bank nodes</p>
                  </div>
                </div>
                <div className={cn(
                  "flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer",
                  paymentMethod === 'Cash in Office' ? "bg-primary/5 border-primary shadow-lg" : "hover:bg-slate-50 border-slate-100"
                )} onClick={() => setPaymentMethod('Cash in Office')}>
                  <RadioGroupItem value="Cash in Office" id="cio" />
                  <Banknote className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <Label htmlFor="cio" className="font-black uppercase text-[10px] cursor-pointer text-slate-800">Cash in Office</Label>
                    <p className="text-[8px] text-muted-foreground font-bold uppercase tracking-widest">Institutional Accounts Counter</p>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </div>
          <DialogFooter className="p-6 md:p-10 bg-slate-50/50 border-t flex flex-row items-center justify-between gap-4">
            <Button variant="ghost" className="font-black uppercase text-[9px] md:text-[10px] tracking-widest px-4 shrink-0" onClick={() => setIsPaymentOpen(false)}>Abort</Button>
            <Button className="h-12 px-6 rounded-xl font-black uppercase tracking-[0.1em] shadow-2xl shadow-primary/30 flex-1 text-[10px]" onClick={handlePay} disabled={isProcessing}>
              {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : `Confirm ₹${selectedInvoice?.amount.toLocaleString()}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Micro-Bill Professional Receipt Dialog */}
      <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
        <DialogContent className="max-w-md p-0 overflow-hidden border-none shadow-2xl rounded-[2rem] md:rounded-[2.5rem] w-[95vw]">
          <DialogHeader className="sr-only">
            <DialogTitle>Institutional Fee Bill</DialogTitle>
            <DialogDescription>Micro-bill node generated by UniNexus Node.</DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[85vh]">
            <div className="bg-white p-8 md:p-10 space-y-10" id="printable-receipt">
              <div className="text-center space-y-4 border-b-2 border-dashed pb-8">
                <div className="flex justify-center text-primary mb-2">
                  <GraduationCap className="h-10 w-10" />
                </div>
                <h2 className="text-2xl font-black tracking-tighter uppercase">UniNexus AI</h2>
                <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em]">Official Financial Node • VLR</p>
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest">
                  <ShieldCheck className="h-3 w-3" /> Reconciled Transaction
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tight">
                  <span className="text-muted-foreground">Invoice ID</span>
                  <span className="font-black text-slate-900">{selectedInvoice?.id}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tight">
                  <span className="text-muted-foreground">Date Node</span>
                  <span className="font-black text-slate-900">{selectedInvoice?.date || new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tight border-t border-slate-100 pt-4">
                  <span className="text-muted-foreground">Student Identity</span>
                  <span className="font-black text-slate-900 text-right">{user.name}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tight">
                  <span className="text-muted-foreground">ID Node</span>
                  <span className="font-mono font-black text-primary">{user.id}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tight border-t border-slate-100 pt-4">
                  <span className="text-muted-foreground">Payment Method</span>
                  <span className="font-black text-slate-900">{selectedInvoice?.paymentMethod || "Institutional Node"}</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 space-y-4 border-2 border-slate-100 shadow-inner">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase text-muted-foreground">Service Node</span>
                  <span className="text-xs font-black uppercase text-slate-900">{selectedInvoice?.type} Fee</span>
                </div>
                <div className="flex justify-between items-center border-t border-slate-200 pt-4">
                  <span className="text-[10px] font-black uppercase text-primary tracking-widest">Total INR</span>
                  <span className="text-3xl font-black text-slate-900 tracking-tighter">₹{selectedInvoice?.amount.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 py-4 opacity-60">
                <QrCode className="h-20 w-20 text-slate-900" />
                <p className="text-[8px] font-mono font-bold text-center leading-tight">
                  AUTH-KEY: SYNC-{Date.now()}<br/>
                  VALIDATED INSTITUTIONAL NODE
                </p>
              </div>

              <div className="pt-6 border-t-2 border-dashed text-center space-y-2">
                <p className="text-[8px] font-black text-muted-foreground uppercase tracking-[0.2em]">Digital Document • No Signature Required</p>
                <p className="text-[10px] text-slate-500 italic font-bold">Thank you for your timely settlement.</p>
              </div>
            </div>
          </ScrollArea>
          <DialogFooter className="bg-slate-50 p-6 md:p-8 border-t flex flex-row gap-3 justify-end print:hidden shrink-0">
            <Button variant="outline" size="sm" className="font-black uppercase text-[9px] tracking-widest h-10 px-4 rounded-xl border-2 flex-1" onClick={() => setIsReceiptOpen(false)}>Close</Button>
            <Button size="sm" className="font-black uppercase text-[9px] tracking-widest h-10 px-6 rounded-xl shadow-2xl shadow-primary/30 flex-1" onClick={() => window.print()}>
              <Printer className="mr-2 h-4 w-4" /> Print
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
