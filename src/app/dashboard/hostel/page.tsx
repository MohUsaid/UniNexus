"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Home as HomeIcon, 
  MapPin, 
  ShieldCheck, 
  Wifi, 
  Zap, 
  UtensilsCrossed,
  Coffee,
  Soup,
  Cookie,
  Clock,
  LogOut,
  Wrench,
  Users,
  Info,
  Loader2,
  Bed,
  DoorOpen,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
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
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function HostelPage() {
  const { toast } = useToast();
  const [user, setUser] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(false);
  const [isLeaveOpen, setIsLeaveOpen] = React.useState(false);
  const [isReportOpen, setIsReportOpen] = React.useState(false);
  const [roomDetails, setRoomDetails] = React.useState<any>(null);

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const u = JSON.parse(storedUser);
      setUser(u);
      // Fetch specific room for this student node
      fetch(`/api/data/hostel_rooms?student=${u.name}&t=${Date.now()}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data) && data.length > 0) setRoomDetails(data[0]);
        });
    }
  }, []);

  const handleLeaveRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = e.target as HTMLFormElement;
      const type = (form.elements.namedItem('leaveType') as HTMLSelectElement).value;
      const fromDate = (form.elements.namedItem('fromDate') as HTMLInputElement).value;
      const toDate = (form.elements.namedItem('toDate') as HTMLInputElement).value;
      const reason = (form.elements.namedItem('reason') as HTMLTextAreaElement).value;

      const res = await fetch('/api/data/leave_requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: 'LV-' + Date.now(),
          studentId: user?.id,
          studentName: user?.name,
          room: roomDetails?.id || 'N/A',
          type,
          fromDate,
          toDate,
          reason,
          status: 'Pending',
          timestamp: new Date().toISOString()
        })
      });
      if (res.ok) {
        toast({ title: "Leave Requested", description: "Warden node has been notified." });
        setIsLeaveOpen(false);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Request failed." });
    } finally {
      setLoading(false);
    }
  };

  const handleReportIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = e.target as HTMLFormElement;
      const category = (form.elements.namedItem('category') as HTMLSelectElement).value;
      const details = (form.elements.namedItem('details') as HTMLTextAreaElement).value;

      const res = await fetch('/api/data/grievances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: 'MNT-' + Date.now(),
          studentId: user?.id,
          studentName: user?.name,
          category: `Hostel - ${category}`,
          description: details,
          status: 'Open',
          timestamp: new Date().toISOString()
        })
      });
      if (res.ok) {
        toast({ title: "Issue Logged", description: "Maintenance ticket generated." });
        setIsReportOpen(false);
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Report failed." });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  const mealSchedule = [
    { type: 'Breakfast', time: '07:30 - 09:00 AM', menu: 'Oats, Scrambled Eggs, Toast & Juice', icon: Coffee, color: 'bg-amber-100 text-amber-700', border: 'border-amber-200' },
    { type: 'Lunch', time: '12:30 - 02:00 PM', menu: 'Steamed Rice, Dal Tadka, Seasonal Veggies & Curd', icon: UtensilsCrossed, color: 'bg-blue-100 text-blue-700', border: 'border-blue-200' },
    { type: 'Evening Snacks', time: '04:30 - 05:30 PM', menu: 'Masala Tea, Samosas or Biscuits', icon: Cookie, color: 'bg-orange-100 text-orange-700', border: 'border-orange-200' },
    { type: 'Dinner', time: '07:30 - 09:00 PM', menu: 'Whole Wheat Roti, Paneer Butter Masala & Salad', icon: Soup, color: 'bg-indigo-100 text-indigo-700', border: 'border-indigo-200' }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-10 animate-in fade-in duration-700 pb-12">
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-1">
            <h1 className="text-5xl font-black tracking-tighter text-primary uppercase">Living Space Hub</h1>
            <p className="text-muted-foreground font-bold text-sm uppercase tracking-[0.2em] opacity-70">Resident Dashboard • Academic Year 2024-25</p>
          </div>
          <div className="flex gap-3">
            <Dialog open={isLeaveOpen} onOpenChange={setIsLeaveOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="font-black text-[10px] uppercase tracking-widest border-primary/20 hover:bg-primary/5 h-11 px-6 rounded-2xl transition-all">
                  <LogOut className="mr-2 h-4 w-4" /> Request Leave
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-[2.5rem] border-none shadow-2xl">
                <DialogHeader className="p-4">
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight">Apply for Leave</DialogTitle>
                  <DialogDescription className="font-bold text-xs uppercase opacity-60">Submit details for official warden approval.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleLeaveRequest} className="space-y-6 p-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Leave Category</Label>
                    <Select name="leaveType" required>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold"><SelectValue placeholder="Select type..." /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Short Leave">Short Leave (1 Day)</SelectItem>
                        <SelectItem value="Weekend">Weekend Leave</SelectItem>
                        <SelectItem value="Vacation">Long Vacation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">From Node</Label>
                      <Input name="fromDate" type="date" className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold" required />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">To Node</Label>
                      <Input name="toDate" type="date" className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Purpose Remarks</Label>
                    <Textarea name="reason" placeholder="Provide factual reason for leave..." className="rounded-xl bg-slate-50 border-slate-100 min-h-[100px] font-medium" required />
                  </div>
                  <Button type="submit" className="w-full h-14 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Dispatch Leave Node"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            <Dialog open={isReportOpen} onOpenChange={setIsReportOpen}>
              <DialogTrigger asChild>
                <Button variant="destructive" className="font-black text-[10px] uppercase tracking-widest shadow-xl shadow-destructive/20 h-11 px-6 rounded-2xl transition-all hover:scale-105 active:scale-95">
                  <Wrench className="mr-2 h-4 w-4" /> Report Issue
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-[2.5rem] border-none shadow-2xl">
                <DialogHeader className="p-4">
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight text-destructive">Maintenance Ticket</DialogTitle>
                  <DialogDescription className="font-bold text-xs uppercase opacity-60">Notify the hostel administration for repairs.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleReportIssue} className="space-y-6 p-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Issue Category</Label>
                    <Select name="category" required>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold"><SelectValue placeholder="What needs fixing?" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Electrical">Electricity / Fan</SelectItem>
                        <SelectItem value="Plumbing">Plumbing / Water</SelectItem>
                        <SelectItem value="Furniture">Furniture / Bed</SelectItem>
                        <SelectItem value="WiFi">Internet / Connectivity</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Factual Details</Label>
                    <Textarea name="details" placeholder="Describe the problem in detail for our crew..." className="rounded-xl bg-slate-50 border-slate-100 min-h-[100px] font-medium" required />
                  </div>
                  <Button type="submit" variant="destructive" className="w-full h-14 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-destructive/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Deploy Repair Crew"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Dynamic Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-gradient-to-br from-primary to-blue-700 text-white overflow-hidden relative group transition-all hover:shadow-2xl hover:scale-[1.02] rounded-[2rem]">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><DoorOpen className="h-20 w-20" /></div>
            <CardContent className="p-8 space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Resident Node</p>
              <h3 className="text-4xl font-black tracking-tighter uppercase">ROOM {roomDetails?.id || "N/A"}</h3>
              <div className="flex items-center gap-2">
                <Badge className="bg-white/20 border-none text-white text-[9px] font-black px-3 py-1 uppercase">WING A</Badge>
                <Badge className="bg-white/20 border-none text-white text-[9px] font-black px-3 py-1 uppercase">FLOOR {roomDetails?.floor || "1"}</Badge>
              </div>
            </CardContent>
          </Card>

          <StatCard label="Unit Category" value={roomDetails?.type || "Standard"} icon={Bed} className="bg-white border-b-4 border-b-blue-500 rounded-2xl shadow-xl" />
          <StatCard label="Live Occupancy" value={roomDetails ? `${(roomDetails.beds || 1) - (roomDetails.availableBeds ?? 0)} / ${roomDetails.beds || 1}` : "SYNCING"} icon={Users} className="bg-white border-b-4 border-b-primary rounded-2xl shadow-xl" />
          <StatCard label="System Sync" value="VERIFIED" icon={ShieldCheck} description="Institutional Registry Active" className="bg-white border-b-4 border-b-green-500 rounded-2xl shadow-xl" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-2xl overflow-hidden bg-white rounded-[2.5rem]">
              <CardHeader className="pb-6 border-b bg-slate-50/50 flex flex-row items-center justify-between p-8">
                <div>
                  <CardTitle className="text-2xl flex items-center gap-3 font-black uppercase tracking-tight text-slate-900">
                    <UtensilsCrossed className="h-7 w-7 text-primary" /> Daily Mess Protocol
                  </CardTitle>
                  <CardDescription className="text-xs font-bold uppercase tracking-widest opacity-60">Institutional Meal timings and menu nodes</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white text-[9px] font-black border-slate-200 uppercase tracking-widest px-4 py-1.5">ACTIVE SESSION</Badge>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mealSchedule.map((meal) => (
                    <div key={meal.type} className={cn(
                      "flex gap-5 p-6 rounded-[2rem] border bg-card transition-all hover:shadow-2xl hover:translate-y-[-4px] group relative overflow-hidden",
                      meal.border
                    )}>
                      <div className={cn("h-16 w-16 rounded-[1.25rem] flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform", meal.color)}>
                        <meal.icon className="h-8 w-8" />
                      </div>
                      <div className="space-y-1 relative z-10">
                        <p className="text-sm font-black uppercase tracking-tight text-slate-900">{meal.type}</p>
                        <div className="flex items-center gap-1.5 text-[10px] font-black text-muted-foreground uppercase mb-2">
                          <Clock className="h-3.5 w-3.5" /> {meal.time}
                        </div>
                        <p className="text-xs text-foreground/80 font-bold italic leading-relaxed">"{meal.menu}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="bg-slate-50/50 border-t py-5 px-8">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                  <Info className="h-4 w-4" /> Menu updated weekly by Institutional Mess Node
                </p>
              </CardFooter>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="border-none shadow-2xl bg-slate-900 text-white overflow-hidden relative rounded-[2.5rem]">
              <div className="absolute top-0 right-0 p-6 opacity-10"><ShieldAlert className="h-20 w-20" /></div>
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-xl flex items-center gap-3 uppercase font-black tracking-widest text-primary"><ShieldAlert className="h-6 w-6" /> Official Notice</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 text-[11px] space-y-6 opacity-90 leading-relaxed font-bold">
                <div className="space-y-2">
                  <p className="text-primary uppercase tracking-widest">Maintenance Node</p>
                  <p>Scheduled water system audit on <span className="text-primary underline">Sept 12th</span> between 10:00 AM - 02:00 PM. Storage nodes will be restricted.</p>
                </div>
                <div className="h-px bg-white/10 w-full" />
                <div className="space-y-2">
                  <p className="text-primary uppercase tracking-widest">Security Protocol</p>
                  <p>Strict entry cutoff at <span className="text-primary underline">09:30 PM</span>. Unauthorized overnight absence triggers automated parent alert nodes.</p>
                </div>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button variant="ghost" className="w-full text-[10px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white hover:bg-white/5 h-12 rounded-xl">
                  View Full Archive <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-none shadow-xl rounded-[2rem] bg-white overflow-hidden">
              <CardHeader className="pb-4 p-8 border-b bg-slate-50/50"><CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2"><Zap className="h-4 w-4" /> Amenities Status</CardTitle></CardHeader>
              <CardContent className="p-8 space-y-4">
                <div className="flex justify-between items-center p-5 rounded-2xl bg-slate-50 border border-slate-100 group transition-all hover:bg-white hover:shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary shadow-inner"><Wifi className="h-6 w-6" /></div>
                    <span className="text-xs font-black uppercase tracking-tight">Campus WiFi</span>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-none text-[9px] font-black px-4 py-1 uppercase tracking-widest">ACTIVE</Badge>
                </div>
                <div className="flex justify-between items-center p-5 rounded-2xl bg-slate-50 border border-slate-100 group transition-all hover:bg-white hover:shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary shadow-inner"><Zap className="h-6 w-6" /></div>
                    <span className="text-xs font-black uppercase tracking-tight">Grid Power</span>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-none text-[9px] font-black px-4 py-1 uppercase tracking-widest">STABLE</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
