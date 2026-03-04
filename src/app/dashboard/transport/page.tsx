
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
  const [loading, setLoading] = React.useState(false);

  const stops = [
    { name: 'Ranipet Muthukadai', time: '07:00 AM', type: 'Start' },
    { name: 'Walajah Road Junction', time: '07:15 AM', type: 'Stop' },
    { name: 'Arcot Bypass', time: '07:30 AM', type: 'Personal', highlight: true },
    { name: 'CMC Vellore', time: '07:45 AM', type: 'Stop' },
    { name: 'UniNexus Campus', time: '08:00 AM', type: 'End' },
  ];

  const handleMarkAbsence = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Absence Marked", description: "Fleet captain has been notified." });
    }, 1000);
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
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline">
                  <CalendarDays className="mr-2 h-4 w-4 text-primary" /> Mark Absence
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Mark Planned Absence</DialogTitle>
                  <DialogDescription>Notify transport if you won't be using the service.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleMarkAbsence} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input type="date" required />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Confirm Absence"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            <Dialog open={isTrackOpen} onOpenChange={setIsTrackOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline" onClick={() => setIsTrackOpen(true)}>
                  <Navigation className="mr-2 h-4 w-4 text-primary" /> Track Live
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px]">
                <DialogHeader>
                  <DialogTitle>Live Fleet Telemetry</DialogTitle>
                  <DialogDescription>Real-time GPS tracking for Route 2.</DialogDescription>
                </DialogHeader>
                <div className="h-[400px] w-full bg-slate-100 rounded-xl relative overflow-hidden border border-slate-200">
                  {/* Simulated Map */}
                  <div className="absolute inset-0 p-8">
                     <svg viewBox="0 0 800 400" className="w-full h-full opacity-30">
                        <path d="M50 200 Q 200 100, 400 200 T 750 200" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                     </svg>
                     <div className="absolute left-[10%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <div className="h-4 w-4 bg-primary rounded-full animate-pulse" />
                        <span className="text-[10px] font-bold uppercase mt-2">Ranipet</span>
                     </div>
                     <div className="absolute left-[45%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <Bus className="h-8 w-8 text-primary animate-bounce" />
                        <Badge className="mt-2 bg-primary text-white text-[8px]">BUS-VLR-07</Badge>
                     </div>
                     <div className="absolute right-[10%] top-[50%] -translate-y-1/2 flex flex-col items-center">
                        <div className="h-4 w-4 bg-slate-400 rounded-full" />
                        <span className="text-[10px] font-bold uppercase mt-2">Campus</span>
                     </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/90 backdrop-blur-sm rounded-lg shadow-xl border flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Clock className="h-5 w-5" /></div>
                      <div>
                        <p className="text-[10px] font-bold uppercase text-muted-foreground">ETA to your stop</p>
                        <p className="text-sm font-black">12 Minutes</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-none">ON TIME</Badge>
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
            <CardHeader className="border-b bg-muted/20"><CardTitle>Route Map & Schedule</CardTitle></CardHeader>
            <CardContent className="pt-8 pb-12">
              <div className="relative pl-8 space-y-8">
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-primary/30" />
                {stops.map((stop, index) => (
                  <div key={index} className="relative group flex justify-between items-center p-3 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className={cn("absolute -left-[27px] top-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 bg-white", stop.highlight ? "border-primary ring-4 ring-primary/20" : "border-slate-300")} />
                    <div>
                      <p className={cn("text-sm font-bold", stop.highlight && "text-primary")}>{stop.name}</p>
                      <p className="text-[10px] font-medium text-muted-foreground uppercase">{stop.type}</p>
                    </div>
                    <p className="text-sm font-mono font-bold">{stop.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-none shadow-sm text-center p-6">
                <Avatar className="mx-auto h-20 w-20 mb-4 border-2 border-primary/10">
                  <AvatarImage src="https://picsum.photos/seed/driver-murugan/100/100" />
                  <AvatarFallback>DM</AvatarFallback>
                </Avatar>
                <CardTitle>Driver Murugan</CardTitle>
                <CardDescription>Vellore Fleet Captain</CardDescription>
                <div className="grid grid-cols-2 gap-2 mt-6">
                  <Button variant="outline" size="sm" className="h-10"><Phone className="mr-2 h-4 w-4" /> Call</Button>
                  <Button variant="outline" size="sm" className="h-10"><MessageSquare className="mr-2 h-4 w-4" /> Chat</Button>
                </div>
            </Card>

            <Card className="border-none shadow-sm border-l-4 border-l-amber-500 bg-amber-50/50">
              <CardContent className="pt-4 text-xs text-amber-800">
                <AlertCircle className="h-4 w-4 mb-2 text-amber-500" />
                Transport services will be restricted on <strong>Katpadi Road</strong> tomorrow. Expect 10m delay.
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
