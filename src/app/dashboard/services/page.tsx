"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Plus, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Search,
  ArrowRight,
  IdCard,
  Home,
  Loader2,
  RefreshCcw,
  Monitor,
  Eye,
  UserCog,
  ShieldCheck
} from 'lucide-react';
import { Input } from '@/components/ui/input';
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
import { cn } from '@/lib/utils';

export default function ServicesPage() {
  const { toast } = useToast();
  const [user, setUser] = React.useState<any>(null);
  const [requests, setRequests] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [selectedRequest, setSelectedRequest] = React.useState<any>(null);
  const [isInspectOpen, setIsInspectOpen] = React.useState(false);

  const [formData, setFormData] = React.useState({
    type: '',
    remarks: '',
    priority: 'Medium'
  });

  const fetchRequests = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/data/service_requests?studentId=${id}&t=${Date.now()}`);
      if (!res.ok) throw new Error("API Node Unreachable");
      const data = await res.json();
      setRequests(Array.isArray(data) ? data.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) : []);
    } catch (e) {
      toast({ variant: "destructive", title: "Sync Error", description: "Failed to communicate with institutional registry node." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      fetchRequests(u.id);
    }
  }, []);

  const handleNewRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !formData.type) return;

    setIsSubmitting(true);
    try {
      const newReq = {
        id: 'REQ-' + Math.floor(Math.random() * 10000),
        studentId: user.id,
        type: formData.type,
        remarks: formData.remarks,
        priority: formData.priority,
        status: 'Under Review',
        timestamp: new Date().toISOString()
      };

      const res = await fetch('/api/data/service_requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReq)
      });

      if (res.ok) {
        toast({ title: "Request Submitted", description: "Sent to administration for processing." });
        setIsDialogOpen(false);
        setFormData({ type: '', remarks: '', priority: 'Medium' });
        fetchRequests(user.id);
      } else {
        throw new Error("POST failed");
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not save request node." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInspect = (req: any) => {
    setSelectedRequest(req);
    setIsInspectOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 md:space-y-10 animate-in fade-in duration-500 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-primary uppercase">Campus Services</h1>
            <p className="text-muted-foreground font-bold text-xs md:text-sm uppercase tracking-[0.2em] opacity-70">Document Automation & Support Node</p>
          </div>
          <div className="flex w-full md:w-auto gap-3">
            <Button variant="outline" size="icon" onClick={() => user && fetchRequests(user.id)} disabled={loading} className="h-12 w-12 rounded-2xl border-2 shrink-0">
              <RefreshCcw className={cn("h-5 w-5", loading && "animate-spin")} />
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="flex-1 md:flex-none shadow-2xl shadow-primary/30 font-black text-[10px] uppercase tracking-widest h-12 px-8 rounded-2xl bg-primary">
                  <Plus className="mr-2 h-5 w-5" /> New Service Node
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] rounded-[2rem] md:rounded-[2.5rem] border-none shadow-2xl">
                <DialogHeader className="p-2 md:p-4">
                  <DialogTitle className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-primary">Apply for Service</DialogTitle>
                  <DialogDescription className="font-bold text-[10px] md:text-xs uppercase tracking-widest opacity-60">Initialize institutional document workflow.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleNewRequest} className="space-y-4 md:space-y-6 p-2 md:p-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Service Category</Label>
                    <Select onValueChange={(v) => setFormData({...formData, type: v})} required>
                      <SelectTrigger className="h-12 rounded-2xl bg-slate-50 border-slate-100 font-bold">
                        <SelectValue placeholder="Choose service type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Bonafide Certificate">Bonafide Certificate</SelectItem>
                        <SelectItem value="ID Card Reissue">ID Card Reissue</SelectItem>
                        <SelectItem value="Profile Data Correction">Profile Detail Correction</SelectItem>
                        <SelectItem value="Fee Extension Request">Fee Extension Request</SelectItem>
                        <SelectItem value="Hostel Leave Request">Hostel Leave Request</SelectItem>
                        <SelectItem value="Bus Pass Renewal">Bus Pass Renewal</SelectItem>
                        <SelectItem value="IT / Portal Support">IT / Portal Support</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Priority</Label>
                    <Select onValueChange={(v) => setFormData({...formData, priority: v})} defaultValue="Medium">
                      <SelectTrigger className="h-12 rounded-2xl bg-slate-50 border-slate-100 font-bold">
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Purpose / Remarks</Label>
                    <Textarea 
                      placeholder="Explain the purpose in detail..." 
                      className="min-h-[100px] md:min-h-[120px] rounded-2xl bg-slate-50 border-slate-100 font-medium" 
                      value={formData.remarks}
                      onChange={(e) => setFormData({...formData, remarks: e.target.value})}
                      required 
                    />
                  </div>
                  <Button type="submit" className="w-full h-14 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : "Deploy Application Node"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { title: 'Bonafide', icon: FileText, desc: 'Institutional verification node.', color: 'bg-primary/5', iconColor: 'text-primary' },
            { title: 'Profile Fix', icon: UserCog, desc: 'Request official identity changes.', color: 'bg-green-50', iconColor: 'text-green-600' },
            { title: 'ID Card', icon: IdCard, desc: 'Secure high-fidelity reissue.', color: 'bg-blue-50', iconColor: 'text-blue-600' },
            { title: 'IT Support', icon: Monitor, desc: 'Portal & access resolution.', color: 'bg-amber-50', iconColor: 'text-amber-600', border: 'border-l-4 border-l-amber-500' }
          ].map((cat, i) => (
            <Card key={i} className={cn("border-none shadow-sm hover:shadow-xl transition-all cursor-pointer group rounded-[2rem] overflow-hidden", cat.color, cat.border)}>
              <CardHeader className="pb-4">
                <div className={cn("h-12 w-12 md:h-14 md:w-14 rounded-2xl flex items-center justify-center mb-4 shadow-inner group-hover:scale-110 transition-transform", cat.iconColor, "bg-white")}>
                  <cat.icon className="h-6 w-6 md:h-7 md:w-7" />
                </div>
                <CardTitle className="text-lg md:text-xl font-black tracking-tight uppercase">{cat.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[10px] font-bold text-muted-foreground uppercase leading-relaxed tracking-wider opacity-70">{cat.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-none shadow-2xl bg-white rounded-[2rem] md:rounded-[2.5rem] overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b p-6 md:p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <CardTitle className="text-xl md:text-2xl font-black uppercase tracking-tighter">Request History</CardTitle>
                <CardDescription className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Status surveillance of institutional nodes.</CardDescription>
              </div>
              <Badge variant="outline" className="bg-white px-4 py-1.5 font-black text-[9px] uppercase border-slate-200">{requests.length} Total Nodes</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50/80">
                  <TableRow>
                    <TableHead className="pl-6 md:pl-8 py-5 text-[9px] md:text-[10px] font-black uppercase tracking-widest whitespace-nowrap">ID Node</TableHead>
                    <TableHead className="text-[9px] md:text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Service Type</TableHead>
                    <TableHead className="text-[9px] md:text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Timestamp</TableHead>
                    <TableHead className="text-[9px] md:text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Status</TableHead>
                    <TableHead className="text-right pr-6 md:pr-8 text-[9px] md:text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow><TableCell colSpan={5} className="h-48 text-center text-[10px] font-black uppercase tracking-widest text-muted-foreground animate-pulse italic">Synchronizing Service Registry...</TableCell></TableRow>
                  ) : requests.length > 0 ? requests.map((req) => (
                    <TableRow key={req.id} className="hover:bg-slate-50/50 transition-colors group">
                      <TableCell className="pl-6 md:pl-8 py-6 font-mono text-[10px] md:text-[11px] font-black text-primary group-hover:scale-105 transition-transform origin-left">{req.id}</TableCell>
                      <TableCell className="font-black text-xs uppercase text-slate-800 whitespace-nowrap">{req.type}</TableCell>
                      <TableCell className="text-muted-foreground text-[10px] md:text-xs font-bold uppercase whitespace-nowrap">{new Date(req.timestamp).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline" 
                          className={cn(
                            "px-3 md:px-4 py-1.5 border-none shadow-sm text-[8px] md:text-[9px] font-black uppercase tracking-widest",
                            req.status === 'Approved' ? 'bg-green-100 text-green-700' :
                            req.status === 'Under Review' ? 'bg-amber-100 text-amber-700' :
                            req.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                            'bg-slate-100 text-slate-700'
                          )}
                        >
                          {req.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6 md:pr-8">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="font-black text-[9px] md:text-[10px] uppercase tracking-widest hover:bg-primary/5 h-10 px-4" 
                          onClick={() => handleInspect(req)}
                        >
                          Inspect <Eye className="ml-2 h-3 w-3 md:h-3.5 md:w-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow><TableCell colSpan={5} className="h-48 text-center text-muted-foreground italic text-[10px] font-bold uppercase opacity-40">No institutional service requests detected in registry.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Dialog open={isInspectOpen} onOpenChange={setIsInspectOpen}>
          <DialogContent className="rounded-[2rem] border-none shadow-2xl w-[95vw] max-w-[450px]">
            <DialogHeader>
              <DialogTitle className="text-xl md:text-2xl font-black uppercase tracking-tight">Request Intelligence</DialogTitle>
              <DialogDescription className="font-bold text-[10px] md:text-xs uppercase opacity-60">Full node parameters for {selectedRequest?.id}</DialogDescription>
            </DialogHeader>
            {selectedRequest && (
              <div className="space-y-4 md:space-y-6 py-2 md:py-4">
                <div className="p-4 md:p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-4">
                  <div className="flex justify-between items-center border-b pb-3">
                    <span className="text-[10px] font-black uppercase text-muted-foreground">Category</span>
                    <span className="font-bold text-xs md:text-sm uppercase text-slate-900">{selectedRequest.type}</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-muted-foreground">Purpose/Remarks</p>
                    <p className="text-xs md:text-sm font-medium italic text-slate-700">"{selectedRequest.remarks || "No remarks provided."}"</p>
                  </div>
                  {selectedRequest.adminRemarks && (
                    <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl space-y-1">
                      <p className="text-[9px] font-black uppercase text-primary">Admin Feedback</p>
                      <p className="text-xs font-bold text-slate-800">{selectedRequest.adminRemarks}</p>
                    </div>
                  )}
                  <div className="pt-3 border-t flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase text-muted-foreground">Current Status</span>
                    <Badge className="bg-primary text-white font-black text-[10px] uppercase border-none px-3">{selectedRequest.status}</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
                  <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0" />
                  <p className="text-[9px] md:text-[10px] font-bold text-blue-800 uppercase tracking-tight leading-tight">
                    Standard institutional processing takes 24-48 business hours. Your node is currently synchronized.
                  </p>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button className="w-full h-12 rounded-xl font-black uppercase tracking-widest" onClick={() => setIsInspectOpen(false)}>Close Node</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}