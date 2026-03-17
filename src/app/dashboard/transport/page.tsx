
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Bus, 
  Clock, 
  MapPin, 
  Phone, 
  Navigation,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  MessageSquare,
  Loader2,
  Settings2,
  Plus,
  ArrowRight,
  History,
  XCircle,
  RefreshCcw
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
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
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { TransportRequest } from '@/lib/types';

export default function TransportPage() {
  const { toast } = useToast();
  const [isTrackOpen, setIsTrackOpen] = React.useState(false);
  const [isAbsenceOpen, setIsAbsenceOpen] = React.useState(false);
  const [isRequestOpen, setIsRequestOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [requestsLoading, setRequestsLoading] = React.useState(true);
  const [user, setUser] = React.useState<any>(null);
  const [requests, setRequests] = React.useState<TransportRequest[]>([]);
  const [routes, setRoutes] = React.useState<any[]>([]);

  const [requestForm, setRequestForm] = React.useState({
    type: '',
    details: '',
  });

  const fetchHistory = async (id: string) => {
    setRequestsLoading(true);
    try {
      const res = await fetch(`/api/data/transport_requests?studentId=${id}&t=${Date.now()}`);
      const data = await res.json();
      setRequests(Array.isArray(data) ? data.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) : []);
    } catch (e) {
      console.error(e);
    } finally {
      setRequestsLoading(false);
    }
  };

  const fetchRoutes = async () => {
    try {
      const res = await fetch('/api/data/transport_routes');
      const data = await res.json();
      setRoutes(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    }
  };

  React.useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      fetchHistory(u.id);
      fetchRoutes();
    }
  }, []);

  const stops = [
    { name: 'Ranipet Muthukadai', time: '07:00 AM', type: 'Start' },
    { name: 'Walajah Road Junction', time: '07:15 AM', type: 'Stop' },
    { name: 'Arcot Bypass', time: '07:30 AM', type: 'Personal', highlight: true },
    { name: 'CMC Vellore', time: '07:45 AM', type: 'Stop' },
    { name: 'UniNexus Campus', time: '08:00 AM', type: 'End' },
  ];

  const handleMarkAbsence = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    try {
      const form = e.target as HTMLFormElement;
      const absenceDate = (form.elements.namedItem('absenceDate') as HTMLInputElement).value;
      
      const res = await fetch('/api/data/transport_absences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: 'ABS-' + Date.now(),
          studentId: user.id,
          studentName: user.name,
          date: absenceDate,
          status: 'Reported',
          timestamp: new Date().toISOString()
        })
      });

      if (res.ok) {
        toast({ title: "Absence Marked", description: "Fleet captain has been notified." });
        setIsAbsenceOpen(false);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to sync absence record." });
    } finally {
      setLoading(false);
    }
  };

  const handleSubscriptionRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !requestForm.type) return;

    setLoading(true);
    try {
      const payload: TransportRequest = {
        id: 'REQ-' + Date.now(),
        studentId: user.id,
        studentName: user.name,
        type: requestForm.type as any,
        details: requestForm.details,
        status: 'Pending',
        timestamp: new Date().toISOString()
      };

      const res = await fetch('/api/data/transport_requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        toast({ title: "Request Logged", description: "Transport office will review your request shortly." });
        setIsRequestOpen(false);
        setRequestForm({ type: '', details: '' });
        fetchHistory(user.id);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "Error", description: "Failed to submit request." });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-10 animate-in fade-in duration-700 pb-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-1">
            <h1 className="text-5xl font-black tracking-tighter text-primary uppercase">Fleet Access</h1>
            <p className="text-muted-foreground font-bold text-sm uppercase tracking-[0.2em] opacity-70">Transit Node • Route 2 Corridor</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Dialog open={isRequestOpen} onOpenChange={setIsRequestOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="font-black text-[10px] uppercase tracking-widest border-primary/20 h-11 px-6 rounded-2xl">
                  <Settings2 className="mr-2 h-4 w-4" /> Manage Subscription
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight">Transport Request</DialogTitle>
                  <DialogDescription className="font-medium">Apply for route changes, boarding point updates, or new services.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubscriptionRequest} className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Request Type</Label>
                    <Select onValueChange={(v) => setRequestForm({...requestForm, type: v})} required>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100">
                        <SelectValue placeholder="Choose action..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Boarding Point Change">Change Boarding Point</SelectItem>
                        <SelectItem value="Route Change">Change Route</SelectItem>
                        <SelectItem value="New Service">Apply for New Bus Service</SelectItem>
                        <SelectItem value="Cancel Transport">Cancel Transport Service</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Request Details</Label>
                    <Textarea 
                      placeholder="Mention new point, preferred route, or reason for change..." 
                      className="rounded-xl bg-slate-50 border-slate-100 min-h-[120px]" 
                      value={requestForm.details}
                      onChange={(e) => setRequestForm({...requestForm, details: e.target.value})}
                      required 
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Submit Service Request"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            <Dialog open={isAbsenceOpen} onOpenChange={setIsAbsenceOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline" className="font-black text-[10px] uppercase tracking-widest border-primary/20 h-11 px-6 rounded-2xl">
                  <CalendarDays className="mr-2 h-4 w-4" /> Mark Absence
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight">Planned Absence</DialogTitle>
                  <DialogDescription className="font-medium">Notify the fleet captain to optimize seat allocation.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleMarkAbsence} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Date of Absence</Label>
                    <Input name="absenceDate" type="date" className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                  </div>
                  <Button type="submit" className="w-full h-12 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Dispatch Notification"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            <Dialog open={isTrackOpen} onOpenChange={setIsTrackOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/20 h-11 px-6 rounded-2xl bg-primary hover:scale-105 active:scale-95 transition-all text-white">
                  <Navigation className="mr-2 h-4 w-4" /> Live Tracking
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden border-none rounded-3xl shadow-2xl">
                <DialogHeader className="p-6 bg-white border-b shrink-0">
                  <DialogTitle className="text-xl font-black uppercase tracking-tight">Fleet Telemetry</DialogTitle>
                  <DialogDescription className="font-medium text-xs">Real-time GPS nodes for Route 2 (Ranipet Express).</DialogDescription>
                </DialogHeader>
                <div className="h-[400px] w-full bg-slate-100 relative overflow-hidden">
                  <div className="absolute inset-0 p-8">
                     <svg viewBox="0 0 800 400" className="w-full h-full text-primary/20">
                        <path d="M50 200 Q 200 100, 400 200 T 750 200" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                     </svg>
                     <div className="absolute left-[10%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <div className="h-4 w-4 bg-primary rounded-full animate-pulse shadow-lg shadow-primary/50" />
                        <span className="text-[10px] font-black uppercase mt-2 text-muted-foreground tracking-widest">Ranipet</span>
                     </div>
                     <div className="absolute left-[45%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <Bus className="h-10 w-10 text-primary animate-bounce filter drop-shadow-xl" />
                        <Badge className="mt-2 bg-primary text-white text-[8px] font-black tracking-widest border-none px-3">VLR-07</Badge>
                     </div>
                     <div className="absolute right-[10%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <div className="h-4 w-4 bg-slate-400 rounded-full" />
                        <span className="text-[10px] font-black uppercase mt-2 text-muted-foreground tracking-widest">Campus</span>
                     </div>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 p-5 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white flex justify-between items-center animate-in slide-in-from-bottom-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Est. Reach</p>
                        <p className="text-lg font-black text-primary">12 Minutes</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-none px-4 py-1.5 font-black text-[10px] tracking-widest uppercase">SYCNED</Badge>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Dynamic Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-gradient-to-br from-primary to-blue-700 text-white overflow-hidden relative group transition-all hover:shadow-2xl">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><Bus className="h-20 w-20" /></div>
            <CardContent className="p-6 space-y-4">
              <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Current Assigned</p>
              <h3 className="text-4xl font-black tracking-tighter">BUS VLR-07</h3>
              <div className="flex items-center gap-2">
                <Badge className="bg-white/20 border-none text-white text-[9px] font-black px-3 py-1">ROUTE 2</Badge>
                <Badge className="bg-white/20 border-none text-white text-[9px] font-black px-3 py-1">SEAT 12A</Badge>
              </div>
            </CardContent>
          </Card>

          <StatCard label="Pick-up Node" value="Arcot Bypass" icon={MapPin} className="bg-white" />
          <StatCard label="Scheduled Time" value="07:30 AM" icon={Clock} className="bg-white" />
          <StatCard label="Fleet Status" value="ON TRACK" icon={CheckCircle2} className="bg-white" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Route Map Section */}
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardHeader className="pb-6 border-b bg-slate-50/50 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl flex items-center gap-3 font-black uppercase tracking-tight">
                    <MapPin className="h-6 w-6 text-primary" /> Corridor Map
                  </CardTitle>
                  <CardDescription className="text-xs font-bold uppercase tracking-widest opacity-60">Scheduled Stops & Timings</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white text-[9px] font-black border-slate-200">ACTIVE ROUTE</Badge>
              </CardHeader>
              <CardContent className="pt-8">
                <div className="relative pl-8 space-y-8">
                  <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-primary/20" />
                  {stops.map((stop, index) => (
                    <div key={index} className="relative group flex justify-between items-center p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100">
                      <div className={cn(
                        "absolute -left-[27px] top-1/2 -translate-y-1/2 h-4.5 w-4.5 rounded-full border-2 bg-white transition-all", 
                        stop.highlight ? "border-primary ring-4 ring-primary/10 scale-110" : "border-slate-200 group-hover:border-primary/40"
                      )} />
                      <div className="space-y-0.5">
                        <p className={cn("text-sm font-black tracking-tight", stop.highlight && "text-primary text-base")}>{stop.name}</p>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stop.type} Node</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-black text-primary bg-primary/5 px-3 py-1.5 rounded-xl">{stop.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Request History Section */}
            <Card className="border-none shadow-sm bg-white overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl flex items-center gap-3 font-black uppercase tracking-tight">
                    <History className="h-6 w-6 text-primary" /> Subscription History
                  </CardTitle>
                  <CardDescription className="text-xs font-bold uppercase tracking-widest opacity-60">Status of your transit requests</CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={() => user && fetchHistory(user.id)} disabled={requestsLoading}>
                  <RefreshCcw className={cn("h-4 w-4", requestsLoading && "animate-spin")} />
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                {requestsLoading ? (
                  <div className="p-12 text-center space-y-4">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing Request Ledger...</p>
                  </div>
                ) : requests.length > 0 ? (
                  <div className="divide-y">
                    {requests.map((req) => (
                      <div key={req.id} className="p-6 hover:bg-slate-50/50 transition-colors group">
                        <div className="flex flex-col md:flex-row justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <Badge variant="secondary" className="bg-primary/5 text-primary text-[10px] font-black border-none uppercase tracking-widest px-3">
                                {req.type}
                              </Badge>
                              <span className="text-[10px] font-mono text-muted-foreground font-bold">ID: {req.id}</span>
                            </div>
                            <p className="text-sm font-bold text-foreground/80 leading-relaxed italic">"{req.details}"</p>
                            {req.adminRemarks && (
                              <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-100 mt-2">
                                <MessageSquare className="h-3 w-3 text-amber-600 mt-0.5" />
                                <p className="text-[10px] font-bold text-amber-800">Admin: {req.adminRemarks}</p>
                              </div>
                            )}
                          </div>
                          <div className="flex flex-col justify-center items-end gap-2">
                            <Badge className={cn(
                              "border-none px-4 py-1.5 text-[10px] font-black uppercase tracking-widest",
                              req.status === 'Approved' ? 'bg-green-500 text-white' : 
                              req.status === 'Rejected' ? 'bg-destructive text-white' : 'bg-primary text-white'
                            )}>
                              {req.status}
                            </Badge>
                            <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">
                              Logged: {new Date(req.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-16 text-center">
                    <p className="text-muted-foreground italic text-sm">No active service requests found in registry.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Captain Profile Card */}
            <Card className="border-none shadow-sm text-center p-8 bg-white overflow-hidden relative rounded-3xl">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-primary" />
                <Avatar className="mx-auto h-24 w-24 mb-4 border-4 border-slate-50 shadow-xl shadow-slate-200/50">
                  <AvatarImage src="https://picsum.photos/seed/driver-murugan/200/200" />
                  <AvatarFallback className="font-black text-xl">DM</AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-black tracking-tight uppercase">Driver Murugan</h3>
                <p className="text-[10px] font-black uppercase text-primary tracking-widest mt-1">Fleet Captain • Node VLR-07</p>
                <div className="grid grid-cols-2 gap-3 mt-8">
                  <Button variant="outline" size="sm" className="h-11 rounded-2xl font-black text-[10px] uppercase tracking-widest border-slate-200 hover:bg-primary/5 transition-all"><Phone className="mr-2 h-3 w-3" /> Call</Button>
                  <Button variant="outline" size="sm" className="h-11 rounded-2xl font-black text-[10px] uppercase tracking-widest border-slate-200 hover:bg-primary/5 transition-all"><MessageSquare className="mr-2 h-3 w-3" /> Chat</Button>
                </div>
            </Card>

            {/* Delay Alert Card */}
            <Card className="border-none shadow-sm border-l-4 border-l-amber-500 bg-amber-50/30 overflow-hidden rounded-3xl">
              <CardContent className="pt-6 pb-6 space-y-3">
                <div className="flex items-center gap-2 text-amber-700">
                  <AlertCircle className="h-5 w-5" />
                  <span className="text-xs font-black uppercase tracking-widest">Fleet Advisory</span>
                </div>
                <p className="text-[11px] text-amber-900/80 leading-relaxed font-bold">
                  Roadwork at <strong>Katpadi Junction</strong> may cause a <span className="text-amber-700 underline">15-minute delay</span> tomorrow. Status updates live via GPS node.
                </p>
              </CardContent>
            </Card>

            {/* Help Card */}
            <Card className="border-none shadow-xl bg-slate-900 text-white overflow-hidden relative rounded-3xl">
              <div className="absolute top-0 right-0 p-6 opacity-10"><Bus className="h-20 w-20" /></div>
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2 uppercase font-black tracking-widest"><Settings2 className="h-5 w-5 text-primary" /> Fleet Policy</CardTitle>
              </CardHeader>
              <CardContent className="text-[10px] space-y-4 opacity-90 leading-relaxed font-bold">
                <div className="flex gap-3">
                  <Badge variant="outline" className="bg-white/10 border-none text-white h-5">ID</Badge>
                  <p>Digital ID must be scanned for each entry node.</p>
                </div>
                <div className="flex gap-3">
                  <Badge variant="outline" className="bg-white/10 border-none text-white h-5">TIME</Badge>
                  <p>Arrive 5 mins prior to the scheduled pick-up node.</p>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="ghost" className="w-full text-[9px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white hover:bg-white/5">
                  Full Transport SOP <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
