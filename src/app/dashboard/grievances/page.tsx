"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  ShieldAlert,
  ArrowRight,
  HelpCircle,
  Loader2,
  RefreshCcw,
  ShieldCheck,
  Eye
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { Grievance, User } from '@/lib/types';

export default function GrievancesPage() {
  const { toast } = useToast();
  const [grievances, setGrievances] = React.useState<Grievance[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [user, setUser] = React.useState<User | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [selectedGrievance, setSelectedGrievance] = React.useState<Grievance | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = React.useState(false);

  const [formData, setFormData] = React.useState({
    category: '',
    description: '',
    isAnonymous: false
  });

  const fetchGrievances = async (userId: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/data/grievances?studentId=${userId}&t=${Date.now()}`);
      const data = await res.json();
      setGrievances(Array.isArray(data) ? data : []);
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
      fetchGrievances(u.id);
    }
  }, []);

  const handleSubmitIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !formData.category) return;

    setIsSubmitting(true);
    try {
      const newGrv = {
        id: 'GRV-' + Math.floor(Math.random() * 10000),
        studentId: user.id,
        category: formData.category,
        description: formData.description,
        isAnonymous: formData.isAnonymous,
        status: 'Open',
        timestamp: new Date().toISOString()
      };

      const res = await fetch('/api/data/grievances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGrv)
      });

      if (res.ok) {
        toast({ title: "Grievance Logged", description: "Administration has been notified." });
        setIsDialogOpen(false);
        setFormData({ category: '', description: '', isAnonymous: false });
        fetchGrievances(user.id);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Submission failed." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShowDetails = (grv: Grievance) => {
    setSelectedGrievance(grv);
    setIsDetailsOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary uppercase">Support & Issues</h1>
            <p className="text-muted-foreground font-medium">Report campus service discrepancies or raise grievances.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={() => user && fetchGrievances(user.id)} disabled={loading}>
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" variant="destructive" className="shadow-lg shadow-destructive/20 font-bold uppercase tracking-wider">
                  <AlertCircle className="mr-2 h-5 w-5" /> Raise New Issue
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-none shadow-2xl">
                <DialogHeader className="p-4">
                  <DialogTitle className="text-3xl font-black uppercase tracking-tighter text-destructive">Report Issue</DialogTitle>
                  <DialogDescription className="font-bold text-xs uppercase tracking-widest opacity-60">Identify departmental discrepancies.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmitIssue} className="space-y-6 p-4">
                  <div className="flex items-center gap-3 p-4 bg-amber-50 border border-amber-100 rounded-2xl">
                    <ShieldCheck className="h-5 w-5 text-amber-600" />
                    <p className="text-[10px] font-black text-amber-800 uppercase tracking-tight leading-tight">
                      ETHICS POLICY: Misleading or false reports trigger an institutional audit. Ensure all data provided is accurate.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-70">Concern Category</Label>
                    <Select onValueChange={(v) => setFormData({...formData, category: v})} required>
                      <SelectTrigger className="h-12 rounded-2xl bg-slate-50 border-slate-100 font-bold">
                        <SelectValue placeholder="Select category..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Hostel">Hostel Maintenance</SelectItem>
                        <SelectItem value="Transport">Transport / Bus</SelectItem>
                        <SelectItem value="Office Services">Office Services</SelectItem>
                        <SelectItem value="Academic">Academic / Faculty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-70">Factual Description</Label>
                    <Textarea 
                      placeholder="Describe the issue in detail..." 
                      className="min-h-[120px] rounded-2xl bg-slate-50 border-slate-100 font-medium" 
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-2xl border bg-muted/30">
                    <div className="space-y-0.5">
                      <Label className="text-sm font-bold">Anonymous Submission</Label>
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Hide identity from department staff.</p>
                    </div>
                    <Switch 
                      checked={formData.isAnonymous} 
                      onCheckedChange={(c) => setFormData({...formData, isAnonymous: c})} 
                    />
                  </div>
                  <DialogFooter>
                    <Button type="submit" variant="destructive" className="w-full h-14 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl shadow-destructive/20" disabled={isSubmitting}>
                      {isSubmitting ? <Loader2 className="animate-spin h-5 w-5" /> : "Dispatch Grievance Node"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-destructive/5 text-destructive border-l-4 border-l-destructive rounded-2xl">
             <CardHeader className="pb-2">
                <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4" /> Integrity Protocol
                </CardTitle>
             </CardHeader>
             <CardContent className="text-[11px] font-bold leading-relaxed uppercase opacity-80">
               Issues are monitored for resolution within 48h. Critical discrepancies are prioritized via SLA engine.
             </CardContent>
          </Card>
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-[2rem] bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-2 group hover:shadow-xl transition-all">
              <div className="h-12 w-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700 shadow-inner group-hover:scale-110 transition-transform">
                <Clock className="h-6 w-6" />
              </div>
              <p className="text-3xl font-black text-slate-900">{grievances.filter(g => g.status !== 'Resolved').length}</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Awaiting Action</p>
            </div>
            <div className="p-6 rounded-[2rem] bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-2 group hover:shadow-xl transition-all">
              <div className="h-12 w-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 shadow-inner group-hover:scale-110 transition-transform">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="text-3xl font-black text-slate-900">{grievances.filter(g => g.status === 'Resolved').length}</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Reconciled Nodes</p>
            </div>
            <div className="p-6 rounded-[2rem] bg-white shadow-sm border flex flex-col items-center justify-center text-center space-y-2 group hover:shadow-xl transition-all">
              <div className="h-12 w-12 rounded-2xl bg-green-100 flex items-center justify-center text-green-700 shadow-inner group-hover:scale-110 transition-transform">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="text-3xl font-black text-slate-900">100%</p>
              <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Audit Compliance</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-black uppercase tracking-tight flex items-center gap-3">
            <MessageSquare className="h-6 w-6 text-primary" /> Ticket surviellance
          </h2>
          {loading ? (
             <div className="h-48 flex flex-col items-center justify-center gap-4">
               <Loader2 className="h-8 w-8 animate-spin text-primary" />
               <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Synchronizing Support Registry...</p>
             </div>
          ) : grievances.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {grievances.map((grv) => (
                <Card key={grv.id} className="border-none shadow-sm group hover:shadow-2xl transition-all rounded-[2rem] overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row justify-between gap-8">
                      <div className="space-y-4 flex-1">
                        <div className="flex items-center gap-4">
                          <Badge variant="secondary" className="font-black text-[10px] uppercase tracking-[0.2em] px-4 py-1 rounded-xl">{grv.category}</Badge>
                          <span className="text-xs font-mono font-black text-primary">NODE ID: {grv.id}</span>
                          {grv.isAnonymous && <Badge variant="outline" className="text-[9px] border-amber-200 text-amber-600 font-black px-3">ANONYMOUS NODE</Badge>}
                        </div>
                        <p className="text-base font-bold text-slate-800 leading-relaxed line-clamp-2 italic">
                          "{grv.description}"
                        </p>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
                          TIMESTAMP: {new Date(grv.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex flex-col justify-center items-end gap-4 min-w-[180px]">
                        <Badge 
                          className={cn(
                            "px-6 py-2 border-none text-[10px] font-black uppercase tracking-widest shadow-lg",
                            grv.status === 'Resolved' ? 'bg-green-500 text-white' : 'bg-primary text-white animate-pulse'
                          )}
                        >
                          {grv.status}
                        </Badge>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="font-black text-[10px] uppercase tracking-widest hover:bg-primary/5 h-10 px-6 rounded-xl"
                          onClick={() => handleShowDetails(grv)}
                        >
                          Access Intelligence <Eye className="ml-2 h-4 w-4 text-primary" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center p-20 bg-slate-50 rounded-[3rem] border-2 border-dashed flex flex-col items-center gap-4">
              <ShieldCheck className="h-12 w-12 text-slate-200" />
              <p className="text-muted-foreground font-black uppercase tracking-widest text-[10px] italic">No institutional support tickets detected in your node.</p>
            </div>
          )}
        </div>

        {/* Ticket Details Dialog */}
        <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
          <DialogContent className="rounded-[2.5rem] border-none shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black uppercase tracking-tight">Grievance Reconcilliation</DialogTitle>
              <DialogDescription className="font-bold text-xs uppercase opacity-60">Full node audit for {selectedGrievance?.id}</DialogDescription>
            </DialogHeader>
            {selectedGrievance && (
              <div className="space-y-6 py-4">
                <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-100 space-y-5">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Reported Concern</p>
                    <p className="text-sm font-bold italic leading-relaxed text-slate-800">"{selectedGrievance.description}"</p>
                  </div>
                  <div className="pt-4 border-t-2 border-dashed space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black uppercase text-muted-foreground">Status Node</span>
                      <Badge className={cn("px-3 py-1 font-black text-[9px] uppercase border-none", selectedGrievance.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-primary/10 text-primary')}>{selectedGrievance.status}</Badge>
                    </div>
                    {selectedGrievance.status === 'Resolved' ? (
                      <div className="p-4 bg-green-50 border border-green-100 rounded-2xl space-y-1">
                        <p className="text-[9px] font-black text-green-700 uppercase">Resolution Notes</p>
                        <p className="text-xs font-bold text-green-900">Issue has been audited and resolved by department head. Check institutional remarks in official inbox.</p>
                      </div>
                    ) : (
                      <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl space-y-1">
                        <p className="text-[9px] font-black text-blue-700 uppercase">System Status</p>
                        <p className="text-xs font-bold text-blue-900">Assigned to Department Supervisor. Awaiting operational triaging node.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button className="w-full h-14 rounded-2xl font-black uppercase tracking-widest" onClick={() => setIsDetailsOpen(false)}>Close Registry</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
