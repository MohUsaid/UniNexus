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
  RefreshCcw,
  ShieldCheck,
  BellRing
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
  const [allocation, setAllocation] = React.useState<any>(null);

  const [requestForm, setRequestForm] = React.useState({
    type: '',
    details: '',
  });

  const fetchHistory = async (id: string) => {
    setRequestsLoading(true);
    try {
      const res = await fetch(`/api/data/transport_requests?studentId=${id}&t=${Date.now()}`);
      if (!res.ok) {
        console.warn("Institutional Node Sync Warning: Requests history node not found in registry.");
        setRequests([]);
        return;
      }
      const data = await res.json();
      setRequests(Array.isArray(data) ? data.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) : []);
    } catch (e) {
      console.error("Critical Node Error:", e);
    } finally {
      setRequestsLoading(false);
    }
  };

  const fetchAllocation = async (id: string) => {
    try {
      const res = await fetch(`/api/data/transport_allocations?studentId=${id}&t=${Date.now()}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setAllocation(data[0]);
        }
      }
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
      fetchAllocation(u.id);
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
        toast({ title: "Absence Marked", description: "Fleet captain node has been notified." });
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
        toast({ title: "Request Logged", description: "Transport office node will review your parameters." });
        setIsRequestOpen(false);
        setRequestForm({ type: '', details: '' });
        fetchHistory(user.id);
      } else {
        throw new Error("POST failed");
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to communicate with institutional API." });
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
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-primary uppercase">Fleet Access Hub</h1>
            <p className="text-muted-foreground font-bold text-xs md:text-sm uppercase tracking-[0.2em] opacity-70">Transit Node • Corridor Surveillance</p>
          </div>
          <div className="flex flex-wrap w-full md:w-auto gap-3">
            <Dialog open={isRequestOpen} onOpenChange={setIsRequestOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="flex-1 md:flex-none font-black text-[10px] uppercase tracking-widest border-primary/20 h-11 px-6 rounded-2xl hover:bg-primary/5 transition-all">
                  <Settings2 className="mr-2 h-4 w-4" /> Manage Subscription
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-[2rem] md:rounded-[2.5rem] border-none shadow-2xl w-[95vw] max-w-[500px]">
                <DialogHeader className="p-4">
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight">Transport Intelligence</DialogTitle>
                  <DialogDescription className="font-bold text-xs uppercase opacity-60">Apply for route changes or new transit nodes.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubscriptionRequest} className="space-y-6 p-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-70">Request Category</Label>
                    <Select onValueChange={(v) => setRequestForm({...requestForm, type: v})} required>
                      <SelectTrigger className="h-12 rounded-2xl bg-slate-50 border-slate-100 font-bold">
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
                    <Label className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-70">Operational Details</Label>
                    <Textarea 
                      placeholder="Mention new point, preferred route, or factual reason for change..." 
                      className="rounded-2xl bg-slate-50 border-slate-100 min-h-[120px] font-medium" 
                      value={requestForm.details}
                      onChange={(e) => setRequestForm({...requestForm, details: e.target.value})}
                      required 
                    />
                  </div>
                  <Button type="submit" className="w-full h-14 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin h-5 w-5" /> : "Deploy Transit Request"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            <Dialog open={isAbsenceOpen} onOpenChange={setIsAbsenceOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline" className="flex-1 md:flex-none font-black text-[10px] uppercase tracking-widest border-primary/20 h-11 px-6 rounded-2xl hover:bg-primary/5 transition-all">
                  <CalendarDays className="mr-2 h-4 w-4" /> Mark Absence
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-[2.5rem] border-none shadow-2xl w-[95vw] max-w-[450px]">
                <DialogHeader className="p-4">
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight">Planned Absence Node</DialogTitle>
                  <DialogDescription className="font-bold text-xs uppercase opacity-60">Notify the fleet captain to optimize seat allocation nodes.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleMarkAbsence} className="space-y-4 p-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-70">Date of Absence</Label>
                    <Input name="absenceDate" type="date" className="h-12 rounded-2xl bg-slate-50 border-slate-100 font-bold" required />
                  </div>
                  <Button type="submit" className="w-full h-14 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin h-5 w-5" /> : "Dispatch Notification"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            <Dialog open={isTrackOpen} onOpenChange={setIsTrackOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="flex-1 md:flex-none font-black text-[10px] uppercase tracking-widest shadow-xl shadow-primary/30 h-11 px-8 rounded-2xl bg-primary hover:scale-105 active:scale-95 transition-all text-white">
                  <Navigation className="mr-2 h-4 w-4" /> Live Tracking
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden border-none rounded-[2rem] md:rounded-[3rem] shadow-2xl bg-white">
                <DialogHeader className="p-6 md:p-8 bg-white border-b shrink-0">
                  <DialogTitle className="text-xl md:text-2xl font-black uppercase tracking-tight text-primary">Fleet Telemetry</DialogTitle>
                  <DialogDescription className="font-bold text-xs uppercase opacity-60">Real-time GPS nodes for Corridor Access.</DialogDescription>
                </DialogHeader>
                <div className="h-[350px] md:h-[450px] w-full bg-slate-50 relative overflow-hidden">
                  <div className="absolute inset-0 p-6 md:p-12">
                     <svg viewBox="0 0 800 400" className="w-full h-full text-primary/10">
                        <path d="M50 200 Q 200 100, 400 200 T 750 200" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
                     </svg>
                     <div className="absolute left-[10%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <div className="h-4 w-4 md:h-5 md:w-5 bg-primary rounded-full animate-pulse shadow-[0_0_20px_rgba(34,119,204,0.5)]" />
                        <span className="text-[8px] md:text-[10px] font-black uppercase mt-3 text-muted-foreground tracking-widest">Entry Node</span>
                     </div>
                     <div className="absolute left-[45%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <Bus className="h-8 w-8 md:h-12 md:w-12 text-primary animate-bounce filter drop-shadow-2xl" />
                        <Badge className="mt-3 bg-primary text-white text-[8px] md:text-[9px] font-black tracking-widest border-none px-3 md:px-4 py-1 rounded-full uppercase shadow-lg shadow-primary/30">VLR-07</Badge>
                     </div>
                     <div className="absolute right-[10%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <div className="h-4 w-4 md:h-5 md:w-5 bg-slate-300 rounded-full" />
                        <span className="text-[8px] md:text-[10px] font-black uppercase mt-3 text-muted-foreground tracking-widest">Campus Node</span>
                     </div>
                  </div>
                  <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 right-4 md:right-8 p-4 md:p-6 bg-white/95 backdrop-blur-2xl rounded-2xl md:rounded-3xl shadow-2xl border border-white flex justify-between items-center animate-in slide-in-from-bottom-6">
                    <div className="flex items-center gap-3 md:gap-5">
                      <div className="h-10 w-10 md:h-14 md:w-14 rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                        <Clock className="h-5 w-5 md:h-7 md:w-7" />
                      </div>
                      <div>
                        <p className="text-[8px] md:text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em] mb-1">Est. Arrival</p>
                        <p className="text-lg md:text-2xl font-black text-primary tracking-tighter">12 MINUTES</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 md:gap-2">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-none px-3 md:px-5 py-1 md:py-2 font-black text-[8px] md:text-[10px] tracking-widest uppercase rounded-lg md:rounded-xl">SYNCED</Badge>
                      <span className="text-[7px] md:text-[9px] font-bold text-muted-foreground uppercase opacity-60">GPS Node Active</span>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Dynamic Status Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-gradient-to-br from-primary to-blue-700 text-white overflow-hidden relative group transition-all hover:shadow-2xl rounded-[2rem]">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><Bus className="h-20 w-20" /></div>
            <CardContent className="p-8 space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Fleet Assignment</p>
              <h3 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">{allocation?.busNo || "BUS VLR-07"}</h3>
              <div className="flex items-center gap-2">
                <Badge className="bg-white/20 border-none text-white text-[9px] font-black px-3 py-1 uppercase">{allocation?.routeId ? "ROUTE " + allocation.routeId : "ROUTE 2"}</Badge>
                <Badge className="bg-white/20 border-none text-white text-[9px] font-black px-3 py-1 uppercase">SEAT {allocation?.seatNo || "12A"}</Badge>
              </div>
            </CardContent>
          </Card>

          <StatCard label="Pick-up Node" value={allocation?.stopName || "Arcot Bypass"} icon={MapPin} className="bg-white border-b-4 border-b-blue-500 rounded-2xl shadow-xl" />
          <StatCard label="Scheduled Arrival" value="07:30 AM" icon={Clock} className="bg-white border-b-4 border-b-amber-500 rounded-2xl shadow-xl" />
          <StatCard label="Fleet Status" value="ON TRACK" icon={CheckCircle2} className="bg-white border-b-4 border-b-green-500 rounded-2xl shadow-xl" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Route Map Section */}
            <Card className="border-none shadow-2xl overflow-hidden bg-white rounded-[2.5rem]">
              <CardHeader className="pb-6 border-b bg-slate-50/50 flex flex-row items-center justify-between p-8">
                <div>
                  <CardTitle className="text-2xl flex items-center gap-3 font-black uppercase tracking-tight text-slate-900">
                    <MapPin className="h-7 w-7 text-primary" /> Corridor Intelligence
                  </CardTitle>
                  <CardDescription className="text-xs font-bold uppercase tracking-widest opacity-60">Scheduled Stops & Operational Timings</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white text-[9px] font-black border-slate-200 px-4 py-1.5 uppercase tracking-widest">ACTIVE ROUTE</Badge>
              </CardHeader>
              <CardContent className="p-8">
                <div className="relative pl-10 space-y-8">
                  <div className="absolute left-[23px] top-3 bottom-3 w-1 bg-gradient-to-b from-primary/10 via-primary/40 to-primary/10 rounded-full" />
                  {stops.map((stop, index) => (
                    <div key={index} className={cn(
                      "relative group flex flex-col md:flex-row justify-between items-start md:items-center p-5 rounded-2xl transition-all border border-transparent gap-4",
                      stop.highlight ? "bg-primary/5 border-primary/10 shadow-lg scale-[1.02]" : "hover:bg-slate-50 hover:border-slate-100"
                    )}>
                      <div className={cn(
                        "absolute -left-[31px] top-[2.25rem] md:top-1/2 md:-translate-y-1/2 h-6 w-6 rounded-full border-4 bg-white transition-all z-10", 
                        stop.highlight ? "border-primary ring-8 ring-primary/10 scale-110" : "border-slate-200 group-hover:border-primary/40"
                      )} />
                      <div className="space-y-1">
                        <p className={cn("text-base font-black tracking-tight uppercase", stop.highlight ? "text-primary" : "text-slate-800")}>{stop.name}</p>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{stop.type} Node</p>
                      </div>
                      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                        {stop.highlight && <Badge className="bg-primary text-white font-black text-[8px] border-none px-3 uppercase tracking-widest">MY POINT</Badge>}
                        <span className="text-sm font-mono font-black text-primary bg-white border border-primary/10 px-4 py-2 rounded-xl shadow-inner">{stop.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="bg-blue-50/50 border-t py-4 px-8 flex items-center gap-3">
                <BellRing className="h-4 w-4 text-blue-600 animate-pulse shrink-0" />
                <p className="text-[9px] font-black text-blue-800 uppercase tracking-widest">
                  System Policy: Automated arrival alerts dispatched 60 minutes prior to stop node arrival.
                </p>
              </CardFooter>
            </Card>

            {/* Request History Section */}
            <Card className="border-none shadow-2xl bg-white overflow-hidden rounded-[2.5rem]">
              <CardHeader className="bg-slate-50/50 border-b flex flex-row items-center justify-between p-8">
                <div>
                  <CardTitle className="text-2xl flex items-center gap-3 font-black uppercase tracking-tight text-slate-900">
                    <History className="h-7 w-7 text-primary" /> Service Ledger
                  </CardTitle>
                  <CardDescription className="text-xs font-bold uppercase tracking-widest opacity-60">Status surveillance of transit requests</CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={() => user && fetchHistory(user.id)} disabled={requestsLoading} className="h-12 w-12 rounded-2xl">
                  <RefreshCcw className={cn("h-5 w-5", requestsLoading && "animate-spin")} />
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                {requestsLoading ? (
                  <div className="p-16 text-center space-y-4">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing Request nodes...</p>
                  </div>
                ) : requests.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {requests.map((req) => (
                      <div key={req.id} className="p-8 hover:bg-slate-50/50 transition-colors group">
                        <div className="flex flex-col md:flex-row justify-between gap-6">
                          <div className="space-y-3 flex-1">
                            <div className="flex items-center gap-4">
                              <Badge variant="secondary" className="bg-primary/5 text-primary text-[10px] font-black border-none uppercase tracking-[0.2em] px-4 py-1 rounded-xl">
                                {req.type}
                              </Badge>
                              <span className="text-[10px] font-mono text-muted-foreground font-black">NODE ID: {req.id}</span>
                            </div>
                            <p className="text-base font-bold text-slate-800 leading-relaxed italic">"{req.details}"</p>
                            {req.adminRemarks && (
                              <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-100 mt-3 animate-in slide-in-from-left-2">
                                <MessageSquare className="h-4 w-4 text-amber-600 mt-1 shrink-0" />
                                <div>
                                  <p className="text-[9px] font-black text-amber-800 uppercase tracking-widest mb-1">Administrative Remarks</p>
                                  <p className="text-xs font-bold text-amber-900">{req.adminRemarks}</p>
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="flex flex-col justify-center items-start md:items-end gap-3 min-w-[180px]">
                            <Badge className={cn(
                              "border-none px-6 py-2 text-[10px] font-black uppercase tracking-widest shadow-lg",
                              req.status === 'Approved' ? 'bg-green-500 text-white' : 
                              req.status === 'Rejected' ? 'bg-destructive text-white' : 'bg-primary text-white'
                            )}>
                              {req.status}
                            </Badge>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                              SYNCED: {new Date(req.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-20 text-center flex flex-col items-center gap-4">
                    <History className="h-12 w-12 text-slate-200" />
                    <p className="text-muted-foreground italic text-xs font-black uppercase tracking-widest opacity-40">No active service requests detected in node registry.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Captain Profile Card */}
            <Card className="border-none shadow-xl text-center p-10 bg-white overflow-hidden relative rounded-[2.5rem]">
                <div className="absolute top-0 inset-x-0 h-2 bg-primary" />
                <div className="relative inline-block mb-6">
                  <Avatar className="mx-auto h-32 w-32 border-8 border-slate-50 shadow-2xl">
                    <AvatarImage src="https://picsum.photos/seed/driver-murugan/400/400" />
                    <AvatarFallback className="font-black text-3xl">DM</AvatarFallback>
                  </Avatar>
                  <div className="absolute bottom-2 right-2 h-6 w-6 bg-green-500 rounded-full border-4 border-white shadow-lg animate-pulse" />
                </div>
                <h3 className="text-2xl font-black tracking-tight uppercase text-slate-900">Driver Murugan</h3>
                <p className="text-[10px] font-black uppercase text-primary tracking-[0.2em] mt-2 mb-8">Fleet Captain • Node VLR-07</p>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" size="lg" className="h-14 rounded-2xl font-black text-[10px] uppercase tracking-widest border-slate-200 hover:bg-primary/5 transition-all shadow-sm"><Phone className="mr-2 h-4 w-4" /> Call Node</Button>
                  <Button variant="outline" size="lg" className="h-14 rounded-2xl font-black text-[10px] uppercase tracking-widest border-slate-200 hover:bg-primary/5 transition-all shadow-sm"><MessageSquare className="mr-2 h-4 w-4" /> Chat</Button>
                </div>
            </Card>

            {/* Delay Alert Card */}
            <Card className="border-none shadow-xl border-l-8 border-l-amber-500 bg-white overflow-hidden rounded-[2rem]">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center gap-3 text-amber-700">
                  <AlertCircle className="h-6 w-6" />
                  <span className="text-xs font-black uppercase tracking-[0.2em]">Fleet Advisory</span>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed font-bold italic">
                  "Roadwork at <strong>Katpadi Junction</strong> may cause a <span className="text-amber-700 underline">15-minute delay</span> tomorrow. Status updates live via GPS node."
                </p>
              </CardContent>
            </Card>

            {/* Help Card */}
            <Card className="border-none shadow-2xl bg-slate-900 text-white overflow-hidden relative rounded-[2.5rem]">
              <div className="absolute top-0 right-0 p-8 opacity-10"><Bus className="h-24 w-24" /></div>
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-xl flex items-center gap-3 uppercase font-black tracking-widest text-primary"><Settings2 className="h-6 w-6" /> Fleet SOP</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 text-[11px] space-y-5 opacity-90 leading-relaxed font-bold">
                <div className="flex gap-4">
                  <Badge variant="outline" className="bg-white/10 border-none text-white h-6 font-black text-[10px]">ID</Badge>
                  <p>Digital ID node must be authenticated for each corridor entry.</p>
                </div>
                <div className="flex gap-4">
                  <Badge variant="outline" className="bg-white/10 border-none text-white h-6 font-black text-[10px]">TIME</Badge>
                  <p>Arrive 5 mins prior to the scheduled pick-up node for synchronization.</p>
                </div>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button variant="ghost" className="w-full text-[10px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white hover:bg-white/5 h-12 rounded-xl">
                  Institutional Fleet Policy <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}