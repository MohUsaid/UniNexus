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
  QrCode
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
      // Ensure we see all records including Hostel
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
            <p className="text-muted-foreground font-medium">Academic node billing and persistent transaction history nodes.</p>
          </div>
          <Button variant="outline" size="icon" onClick={() => fetchFees(user.id)} disabled={loading} className="h-12 w-12 rounded-2xl border-2">
            <RefreshCcw className={cn("h-5 w-5", loading && "animate-spin")} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Institutional Disbursed" value={`₹${totalPaid.toLocaleString()}`} icon={CheckCircle2} className="bg-white border-b-4 border-b-green-500 shadow-xl rounded-2xl" />
          <StatCard 
            label="Outstanding Parameters" 
            value={`₹${pendingDues.toLocaleString()}`} 
            icon={AlertCircle} 
            className={cn("bg-white border-b-4 rounded-2xl shadow-xl", pendingDues > 0 ? "border-b-amber-500 shadow-amber-50" : "border-b-primary")} 
          />
          <StatCard label="Settlement Audit" value={pendingDues > 0 ? "ACTION REQ" : "VERIFIED"} icon={ShieldCheck} className="bg-white border-b-4 border-b-primary rounded-2xl shadow-xl" />
        </div>

        <Card className="border-none shadow-2xl overflow-hidden bg-white rounded-[2.5rem]">
          <CardHeader className="bg-slate-50/50 border-b p-8">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-2xl font-black uppercase tracking-tighter">Active Billing Grid</CardTitle>
                <CardDescription className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Real-time sync with institutional accounts office</CardDescription>
              </div>
              <Badge variant="outline" className="bg-white px-4 py-1.5 font-black text-[9px] uppercase border-slate-200">SYNCED LEDGER</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/80">
                <TableRow>
                  <TableHead className="pl-8 py-5 text-[10px] font-black uppercase tracking-widest">Invoice Node</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest">Service Segment</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest">Amount</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest">Node Date</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest">Settlement</TableHead>
                  <TableHead className="text-right pr-8 text-[10px] font-black uppercase tracking-widest">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={6} className="h-48 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground animate-pulse italic">Syncing Financial Registry...</TableCell></TableRow>
                ) : fees.length > 0 ? fees.map((f) => (
                  <TableRow key={f.id} className="hover:bg-slate-50/50 transition-colors group">
                    <TableCell className="pl-8 py-6 font-mono text-[11px] font-black text-primary group-hover:scale-105 transition-transform origin-left">{f.id}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-black text-xs uppercase text-slate-800">{f.type} Fee</span>
                        {f.paymentMethod && <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Via {f.paymentMethod}</span>}
                      </div>
                    </TableCell>
                    <TableCell className="font-black text-sm">₹{f.amount.toLocaleString()}</TableCell>
                    <TableCell className="text-xs font-bold text-muted-foreground uppercase">{f.date || f.dueDate}</TableCell>
                    <TableCell>
                      <Badge 
                        className={cn(
                          "border-none px-4 py-1.5 text-[9px] font-black uppercase tracking-widest shadow-sm",
                          f.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        )}
                        variant="outline"
                      >
                        {f.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      {f.status === 'Paid' ? (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="font-black text-[10px] uppercase tracking-widest hover:bg-primary/5 h-10 px-4" 
                          onClick={() => { setSelectedInvoice(f); setIsReceiptOpen(true); }}
                        >
                          <Receipt className="mr-2 h-4 w-4 text-primary" /> View Bill
                        </Button>
                      ) : (
                        <Button 
                          variant="default" 
                          size="sm" 
                          className="font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/20 h-10 px-6 rounded-xl hover:scale-105 active:scale-95 transition-all" 
                          onClick={() => { setSelectedInvoice(f); setIsPaymentOpen(true); }}
                        >
                          Settle Now <ChevronRight className="ml-1 h-3.5 w-3.5" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={6} className="h-48 text-center text-muted-foreground italic text-xs font-bold uppercase opacity-40">No institutional fee nodes detected in session.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Payment Selection Dialog */}
      <Dialog open={isPaymentOpen} onOpenChange={setIsPaymentOpen}>
        <DialogContent className="sm:max-w-[480px] rounded-[3rem] overflow-hidden p-0 border-none shadow-2xl">
          <DialogHeader className="bg-primary p-10 text-white">
            <DialogTitle className="text-3xl font-black uppercase tracking-tighter flex items-center gap-4">
              <CreditCard className="h-8 w-8" /> Secure Gateway
            </DialogTitle>
            <DialogDescription className="text-white/70 font-bold text-xs uppercase tracking-widest">Institutional Settlement Portal • Finalize transaction</DialogDescription>
          </DialogHeader>
          <div className="p-10 space-y-10 bg-white">
            <div className="flex justify-between items-center p-6 rounded-3xl bg-slate-50 border-2 border-slate-100 shadow-inner">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Payable Node Amount</p>
                <p className="text-4xl font-black text-primary tracking-tighter">₹{selectedInvoice?.amount.toLocaleString()}</p>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-black text-[10px] px-4 py-1.5 uppercase tracking-widest rounded-xl">{selectedInvoice?.id}</Badge>
            </div>

            <div className="space-y-5">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Payment Protocol</Label>
              <RadioGroup value={paymentMethod} onValueChange={(v: any) => setPaymentMethod(v)} className="grid gap-4">
                <div className={cn(
                  "flex items-center space-x-4 p-5 rounded-2xl border-2 transition-all cursor-pointer",
                  paymentMethod === 'UPI' ? "bg-primary/5 border-primary shadow-lg" : "hover:bg-slate-50 border-slate-100"
                )} onClick={() => setPaymentMethod('UPI')}>
                  <RadioGroupItem value="UPI" id="upi" />
                  <Smartphone className="h-6 w-6 text-primary" />
                  <div className="flex-1">
                    <Label htmlFor="upi" className="font-black uppercase text-xs cursor-pointer text-slate-800">UPI Instant Transfer</Label>
                    <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">GPay, PhonePe, Paytm Node</p>
                  </div>
                </div>
                <div className={cn(
                  "flex items-center space-x-4 p-5 rounded-2xl border-2 transition-all cursor-pointer",
                  paymentMethod === 'Card' ? "bg-primary/5 border-primary shadow-lg" : "hover:bg-slate-50 border-slate-100"
                )} onClick={() => setPaymentMethod('Card')}>
                  <RadioGroupItem value="Card" id="card" />
                  <CreditCard className="h-6 w-6 text-primary" />
                  <div className="flex-1">
                    <Label htmlFor="card" className="font-black uppercase text-xs cursor-pointer text-slate-800">Credit / Debit Node</Label>
                    <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">Visa, Mastercard, RuPay Secured</p>
                  </div>
                </div>
                <div className={cn(
                  "flex items-center space-x-4 p-5 rounded-2xl border-2 transition-all cursor-pointer",
                  paymentMethod === 'Net Banking' ? "bg-primary/5 border-primary shadow-lg" : "hover:bg-slate-50 border-slate-100"
                )} onClick={() => setPaymentMethod('Net Banking')}>
                  <RadioGroupItem value="Net Banking" id="nb" />
                  <Building2 className="h-6 w-6 text-primary" />
                  <div className="flex-1">
                    <Label htmlFor="nb" className="font-black uppercase text-xs cursor-pointer text-slate-800">Direct Institutional Banking</Label>
                    <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">All major bank nodes supported</p>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </div>
          <DialogFooter className="p-10 bg-slate-50/50 border-t flex items-center justify-between gap-4">
            <Button variant="ghost" className="font-black uppercase text-[10px] tracking-widest px-6" onClick={() => setIsPaymentOpen(false)}>Abort</Button>
            <Button className="h-14 px-10 rounded-2xl font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 flex-1" onClick={handlePay} disabled={isProcessing}>
              {isProcessing ? <><Loader2 className="mr-3 h-5 w-5 animate-spin" /> Finalizing...</> : `Confirm ₹${selectedInvoice?.amount.toLocaleString()}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* High-Fidelity Professional Receipt Dialog */}
      <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden border-none shadow-2xl rounded-[2.5rem]">
          <DialogHeader className="sr-only">
            <DialogTitle>Institutional Fee Bill</DialogTitle>
            <DialogDescription>Verified proof of payment node generated by UniNexus Node.</DialogDescription>
          </DialogHeader>
          <div className="bg-white p-12 space-y-12" id="printable-receipt">
            <div className="flex justify-between items-start border-b-4 border-slate-900 pb-10">
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-primary">
                  <GraduationCap className="h-12 w-12" />
                  <span className="text-4xl font-black tracking-tighter uppercase">UniNexus AI</span>
                </div>
                <div className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.3em] bg-slate-50 px-4 py-1.5 rounded-full w-fit">Institutional Finance Node • VLR</div>
              </div>
              <div className="text-right space-y-2">
                <h2 className="text-5xl font-black uppercase text-slate-900 tracking-tighter">Bill / Receipt</h2>
                <div className="flex flex-col items-end gap-1">
                  <p className="text-[10px] font-black text-green-600 uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" /> RECONCILED DIGITAL DOC
                  </p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">DATE: {selectedInvoice?.date || new Date().toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-16">
              <div className="space-y-6">
                <div className="space-y-1">
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Bill To: Student Node</p>
                  <p className="text-2xl font-black text-slate-900 uppercase tracking-tight">{user.name}</p>
                  <p className="text-sm font-mono font-bold text-primary">ID: {user.id}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Academic Segment</p>
                  <p className="text-xs font-bold uppercase text-slate-700">{user.course || "General Registry"}</p>
                </div>
              </div>
              <div className="text-right space-y-6">
                <div className="space-y-1">
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Transaction Parameters</p>
                  <p className="text-base font-mono font-black text-slate-900">{selectedInvoice?.id}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Payment Node Method</p>
                  <p className="text-sm font-black text-slate-800 uppercase">{selectedInvoice?.paymentMethod || "Direct Settlement"}</p>
                </div>
              </div>
            </div>

            <div className="border-2 border-slate-900 rounded-[2rem] overflow-hidden shadow-xl">
               <div className="bg-slate-900 p-5 flex justify-between items-center text-white">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Service Description node</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Settled Amount</span>
               </div>
               <div className="p-10 flex justify-between items-center bg-white">
                  <div className="space-y-2">
                    <p className="text-2xl font-black uppercase text-slate-900">{selectedInvoice?.type} Fees</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Academic Session node 2024-25 • Fully Reconciled</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Total INR</p>
                    <p className="text-5xl font-black text-slate-900 tracking-tighter">₹{selectedInvoice?.amount.toLocaleString()}</p>
                  </div>
               </div>
            </div>

            <div className="flex justify-between items-end pt-8">
               <div className="space-y-3">
                  <QrCode className="h-24 w-24 text-slate-900 p-2 border-2 border-slate-100 rounded-2xl" />
                  <div className="space-y-1">
                    <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest">Digital Audit Key</p>
                    <p className="text-[9px] font-mono font-bold text-slate-400">AUTH-SYNC-{Date.now()}-SECURE-NODE</p>
                  </div>
               </div>
               <div className="text-right space-y-6">
                  <div className="space-y-2">
                    <div className="h-16 w-48 border-b-2 border-slate-200 ml-auto flex items-end justify-center">
                      <p className="text-[9px] font-black text-slate-300 uppercase italic mb-1 tracking-widest">Digital Auth Stamp</p>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-900">Institutional Registrar</p>
                  </div>
               </div>
            </div>

            <div className="pt-12 border-t-2 border-slate-100 text-center space-y-3">
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.4em]">SYSTEM GENERATED DOCUMENT • NO MANUAL SIGNATURE REQUIRED</p>
              <p className="text-[11px] text-slate-500 italic font-bold">Thank you for your timely institutional settlement. This record is permanent.</p>
            </div>
          </div>
          <DialogFooter className="bg-slate-50 p-8 border-t flex gap-4 justify-end print:hidden">
            <Button variant="outline" size="lg" className="font-black uppercase text-[10px] tracking-widest px-8 rounded-2xl border-2" onClick={() => setIsReceiptOpen(false)}>Close Node</Button>
            <Button size="lg" className="font-black uppercase text-[10px] tracking-widest px-10 rounded-2xl shadow-2xl shadow-primary/30" onClick={() => window.print()}>
              <Printer className="mr-3 h-5 w-5" /> Execute Print
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
