
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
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
  Loader2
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

export default function TransportPage() {
  const { toast } = useToast();
  const [isTrackOpen, setIsTrackOpen] = React.useState(false);
  const [isAbsenceOpen, setIsAbsenceOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [user, setUser] = React.useState<any>(null);

  React.useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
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
        toast({ title: "Absence Marked", description: "Fleet captain has been notified via digital registry." });
        setIsAbsenceOpen(false);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to sync absence record." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary">Your Commute</h1>
            <p className="text-muted-foreground font-medium text-lg">Route 2 (Ranipet - Vellore) • BUS-VLR-07</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isAbsenceOpen} onOpenChange={setIsAbsenceOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline" className="font-bold border-primary text-primary hover:bg-primary/5">
                  <CalendarDays className="mr-2 h-4 w-4" /> Mark Absence
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Notify Transport Registry</DialogTitle>
                  <DialogDescription>Mark your planned absence to optimize fleet seating.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleMarkAbsence} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Date of Absence</Label>
                    <Input name="absenceDate" type="date" required />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Confirm & Send"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            <Dialog open={isTrackOpen} onOpenChange={setIsTrackOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="font-bold shadow-lg shadow-primary/20">
                  <Navigation className="mr-2 h-4 w-4" /> Track Live
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden border-none">
                <DialogHeader className="p-6 bg-white border-b shrink-0">
                  <DialogTitle>Live Fleet Telemetry</DialogTitle>
                  <DialogDescription>Real-time GPS tracking for Route 2 corridor.</DialogDescription>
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
                        <Badge className="mt-2 bg-primary text-white text-[8px] font-black tracking-widest">BUS-VLR-07</Badge>
                     </div>
                     <div className="absolute right-[10%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <div className="h-4 w-4 bg-slate-400 rounded-full" />
                        <span className="text-[10px] font-black uppercase mt-2 text-muted-foreground tracking-widest">Campus</span>
                     </div>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 p-5 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white flex justify-between items-center animate-in slide-in-from-bottom-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                        <Clock className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Estimated Arrival</p>
                        <p className="text-lg font-black text-primary">12 Minutes</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-none px-4 py-1.5 font-black text-[10px] tracking-widest uppercase">ON TIME</Badge>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Assigned Bus" value="BUS-VLR-07" icon={Bus} />
          <StatCard label="Pick-up" value="07:30 AM" icon={Clock} />
          <StatCard label="Usage" value="Active" icon={CheckCircle2} />
          <StatCard label="Route" value="Route 2" icon={MapPin} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
            <CardHeader className="border-b bg-slate-50/50"><CardTitle className="text-xl font-headline">Route Map & Schedule</CardTitle></CardHeader>
            <CardContent className="pt-8 pb-12">
              <div className="relative pl-8 space-y-8">
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-primary/20" />
                {stops.map((stop, index) => (
                  <div key={index} className="relative group flex justify-between items-center p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100">
                    <div className={cn(
                      "absolute -left-[27px] top-1/2 -translate-y-1/2 h-4.5 w-4.5 rounded-full border-2 bg-white transition-all", 
                      stop.highlight ? "border-primary ring-4 ring-primary/10" : "border-slate-200 group-hover:border-primary/40"
                    )} />
                    <div>
                      <p className={cn("text-sm font-bold tracking-tight", stop.highlight && "text-primary text-base")}>{stop.name}</p>
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stop.type}</p>
                    </div>
                    <p className="text-sm font-mono font-black text-primary bg-primary/5 px-3 py-1 rounded-lg">{stop.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-none shadow-sm text-center p-8 bg-white overflow-hidden relative">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-primary" />
                <Avatar className="mx-auto h-24 w-24 mb-4 border-4 border-slate-50 shadow-xl shadow-slate-200/50">
                  <AvatarImage src="https://picsum.photos/seed/driver-murugan/200/200" />
                  <AvatarFallback className="font-black text-xl">DM</AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-black tracking-tight">Driver Murugan</h3>
                <p className="text-[10px] font-black uppercase text-primary tracking-widest mt-1">Fleet Captain • Vellore 07</p>
                <div className="grid grid-cols-2 gap-3 mt-8">
                  <Button variant="outline" size="sm" className="h-11 rounded-xl font-bold border-slate-200"><Phone className="mr-2 h-4 w-4" /> Call</Button>
                  <Button variant="outline" size="sm" className="h-11 rounded-xl font-bold border-slate-200"><MessageSquare className="mr-2 h-4 w-4" /> Chat</Button>
                </div>
            </Card>

            <Card className="border-none shadow-sm border-l-4 border-l-amber-500 bg-amber-50/30 overflow-hidden">
              <CardContent className="pt-6 pb-6 space-y-3">
                <div className="flex items-center gap-2 text-amber-700">
                  <AlertCircle className="h-5 w-5" />
                  <span className="text-xs font-black uppercase tracking-widest">Regional Delay Alert</span>
                </div>
                <p className="text-xs text-amber-900/80 leading-relaxed font-medium">
                  Construction at <strong>Katpadi Junction</strong> may cause a 10-minute delay tomorrow morning. Fleet status will update live.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
