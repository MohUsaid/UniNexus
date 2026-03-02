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
  Calendar,
  AlertCircle,
  CalendarDays,
  MessageSquare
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

  const stops = [
    { name: 'Ranipet Muthukadai', time: '07:00 AM', type: 'Start' },
    { name: 'Walajah Road Junction', time: '07:15 AM', type: 'Stop' },
    { name: 'Arcot Bypass', time: '07:30 AM', type: 'Personal', highlight: true },
    { name: 'CMC Vellore', time: '07:45 AM', type: 'Stop' },
    { name: 'UniNexus Campus (Katpadi)', time: '08:00 AM', type: 'End' },
  ];

  const handleCallDriver = () => {
    toast({
      title: "Calling Driver",
      description: "Connecting to Driver Murugan (+91 98456 12345)...",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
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
                  <DialogDescription>Notify the transport department if you won't be using the service on specific dates.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Select Date</Label>
                    <Input type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label>Reason (Optional)</Label>
                    <Input placeholder="e.g., Working from home, personal leave" />
                  </div>
                  <Button className="w-full" onClick={() => toast({ title: "Absence Marked", description: "The bus driver has been notified." })}>Confirm Absence</Button>
                </div>
              </DialogContent>
            </Dialog>
            <Button size="sm" variant="outline" onClick={() => toast({ title: "Tracking...", description: "Connecting to GPS..." })}>
              <Navigation className="mr-2 h-4 w-4 text-primary" /> Track Live
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Assigned Bus" value="BUS-VLR-07" icon={Bus} description="TATA Starbus" />
          <StatCard label="Pick-up Time" value="07:30 AM" icon={Clock} description="At Arcot Bypass" />
          <StatCard label="Usage History" value="100%" icon={CheckCircle2} description="Service Active" />
          <StatCard label="Route Name" value="Route 2" icon={MapPin} description="Ranipet Express" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Route Timeline */}
          <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
            <CardHeader className="border-b bg-muted/20">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Route Map & Schedule</CardTitle>
                  <CardDescription>Visual timeline of stops for the Ranipet-Vellore route.</CardDescription>
                </div>
                <Calendar className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent className="pt-8 pb-12">
              <div className="relative pl-8 space-y-12">
                {/* Vertical line connector */}
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-muted-foreground/20" />
                
                {stops.map((stop, index) => (
                  <div key={index} className="relative group">
                    {/* Stop marker */}
                    <div 
                      className={cn(
                        "absolute -left-[27px] top-1 h-5 w-5 rounded-full border-4 transition-transform group-hover:scale-125",
                        stop.highlight ? "bg-primary border-white ring-4 ring-primary/20" : "bg-white border-primary"
                      )} 
                    />
                    
                    <div className={cn(
                      "flex justify-between items-start rounded-xl p-4 transition-colors",
                      stop.highlight ? "bg-primary/5 border-l-4 border-l-primary" : "hover:bg-muted/50"
                    )}>
                      <div>
                        <div className={cn("text-sm font-bold", stop.highlight ? "text-primary" : "text-foreground")}>
                          {stop.name}
                          {stop.type === 'Personal' && <Badge variant="outline" className="ml-2 bg-primary/20 text-primary border-none text-[10px]">YOUR STOP</Badge>}
                        </div>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{stop.type} Station</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-mono font-bold">{stop.time}</p>
                        <p className="text-[10px] text-muted-foreground">Estimated</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Driver Info & Quick Actions */}
          <div className="space-y-6">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="text-center pb-2 pt-8">
                <div className="relative mx-auto w-24 h-24 mb-4">
                  <Avatar className="w-full h-full border-4 border-primary/10">
                    <AvatarImage src="https://picsum.photos/seed/driver-vlr/200/200" />
                    <AvatarFallback>RS</AvatarFallback>
                  </Avatar>
                  <div className="absolute bottom-0 right-0 h-6 w-6 bg-green-500 border-2 border-white rounded-full flex items-center justify-center">
                    <CheckCircle2 className="h-3 w-3 text-white" />
                  </div>
                </div>
                <CardTitle className="text-xl">Driver Murugan</CardTitle>
                <CardDescription>Vellore Fleet Captain</CardDescription>
                <Badge variant="secondary" className="mt-2 px-3">4.9 ★ Rating</Badge>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="p-4 rounded-xl bg-muted/30 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-primary" />
                    <span className="font-semibold">+91 98456 12345</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Bus className="h-4 w-4 text-primary" />
                    <span className="font-semibold">White TATA Starbus</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="h-12" onClick={handleCallDriver}>
                    <Phone className="mr-2 h-4 w-4" /> Call
                  </Button>
                  <Button variant="outline" className="h-12" onClick={() => toast({ title: "Opening Chat", description: "Connecting to secure messenger..." })}>
                    <MessageSquare className="mr-2 h-4 w-4" /> Message
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm border-l-4 border-l-amber-500 bg-amber-50/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2 text-amber-900">
                  <AlertCircle className="h-4 w-4 text-amber-500" /> Service Alert
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-amber-800">
                Transport services will be restricted on <strong>Katpadi Road</strong> tomorrow due to institutional event. Expect 10m delay.
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}