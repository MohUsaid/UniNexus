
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
  ArrowRight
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
      // Fetch specific room for this student
      fetch(`/api/data/hostel_rooms?student=${u.name}`)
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
        toast({ title: "Leave Requested", description: "Warden has been notified." });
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
            <h1 className="text-5xl font-black tracking-tighter text-primary uppercase">My Living Space</h1>
            <p className="text-muted-foreground font-bold text-sm uppercase tracking-[0.2em] opacity-70">Resident Dashboard • Academic Year 2024-25</p>
          </div>
          <div className="flex gap-3">
            <Dialog open={isLeaveOpen} onOpenChange={setIsLeaveOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="font-black text-[10px] uppercase tracking-widest border-primary/20 hover:bg-primary/5 h-11 px-6 rounded-2xl transition-all">
                  <LogOut className="mr-2 h-4 w-4" /> Request Leave
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight">Apply for Leave</DialogTitle>
                  <DialogDescription className="font-medium">Submit your leave details for official warden approval.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleLeaveRequest} className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Leave Type</Label>
                    <Select name="leaveType" required>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100"><SelectValue placeholder="Select type..." /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Short Leave">Short Leave (1 Day)</SelectItem>
                        <SelectItem value="Weekend">Weekend Leave</SelectItem>
                        <SelectItem value="Vacation">Long Vacation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">From Date</Label>
                      <Input name="fromDate" type="date" className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">To Date</Label>
                      <Input name="toDate" type="date" className="h-12 rounded-xl bg-slate-50 border-slate-100" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Reason</Label>
                    <Textarea name="reason" placeholder="Explain your reason..." className="rounded-xl bg-slate-50 border-slate-100 min-h-[100px]" required />
                  </div>
                  <Button type="submit" className="w-full h-12 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-primary/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Submit Leave Application"}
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
              <DialogContent className="rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight">Maintenance Ticket</DialogTitle>
                  <DialogDescription className="font-medium">Directly notify the hostel administration for repairs.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleReportIssue} className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Issue Category</Label>
                    <Select name="category" required>
                      <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-100"><SelectValue placeholder="What's wrong?" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Electrical">Electricity / Fan</SelectItem>
                        <SelectItem value="Plumbing">Plumbing / Water</SelectItem>
                        <SelectItem value="Furniture">Furniture / Bed</SelectItem>
                        <SelectItem value="WiFi">Internet / Connectivity</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Details</Label>
                    <Textarea name="details" placeholder="Describe the problem in detail..." className="rounded-xl bg-slate-50 border-slate-100 min-h-[100px]" required />
                  </div>
                  <Button type="submit" variant="destructive" className="w-full h-12 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-destructive/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Dispatch Repair Crew"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Dynamic Status Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-none shadow-sm bg-gradient-to-br from-primary to-blue-700 text-white overflow-hidden relative group transition-all hover:shadow-2xl hover:scale-[1.02]">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><DoorOpen className="h-20 w-20" /></div>
            <CardContent className="p-6 space-y-4">
              <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Current Unit</p>
              <h3 className="text-4xl font-black tracking-tighter">ROOM {roomDetails?.id || "N/A"}</h3>
              <div className="flex items-center gap-2">
                <Badge className="bg-white/20 border-none text-white text-[9px] font-black px-3 py-1">WING A</Badge>
                <Badge className="bg-white/20 border-none text-white text-[9px] font-black px-3 py-1">FLOOR {roomDetails?.floor || "1"}</Badge>
              </div>
            </CardContent>
          </Card>

          <StatCard label="Unit Category" value={roomDetails?.type || "Standard"} icon={Bed} className="bg-white" />
          <StatCard label="Live Occupancy" value={`${(roomDetails?.beds || 1) - (roomDetails?.availableBeds ?? 0)} / ${roomDetails?.beds || 1}`} icon={Users} className="bg-white" />
          <StatCard label="Status" value="SYNCED" icon={ShieldCheck} description="Institutional Registry Active" className="bg-white" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm overflow-hidden bg-white">
              <CardHeader className="pb-6 border-b bg-slate-50/50 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl flex items-center gap-3 font-black uppercase tracking-tight">
                    <UtensilsCrossed className="h-6 w-6 text-primary" /> Daily Mess Schedule
                  </CardTitle>
                  <CardDescription className="text-xs font-bold uppercase tracking-widest opacity-60">Meal timings and menu</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white text-[9px] font-black border-slate-200">ACTIVE SESSION</Badge>
              </CardHeader>
              <CardContent className="pt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mealSchedule.map((meal) => (
                    <div key={meal.type} className={cn(
                      "flex gap-5 p-5 rounded-2xl border bg-card transition-all hover:shadow-xl hover:translate-y-[-2px] group relative overflow-hidden",
                      meal.border
                    )}>
                      <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform", meal.color)}>
                        <meal.icon className="h-7 w-7" />
                      </div>
                      <div className="space-y-1 relative z-10">
                        <p className="text-sm font-black uppercase tracking-tight">{meal.type}</p>
                        <div className="flex items-center gap-1.5 text-[10px] font-black text-muted-foreground uppercase mb-2">
                          <Clock className="h-3 w-3" /> {meal.time}
                        </div>
                        <p className="text-xs text-foreground/80 font-medium italic leading-relaxed">"{meal.menu}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="bg-slate-50/50 border-t py-4 px-6">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                  <Info className="h-3 w-3" /> Menu updated weekly by Warden Office
                </p>
              </CardFooter>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="border-none shadow-xl bg-slate-900 text-white overflow-hidden relative rounded-3xl">
              <div className="absolute top-0 right-0 p-6 opacity-10"><Info className="h-20 w-20" /></div>
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2 uppercase font-black tracking-widest"><Info className="h-5 w-5 text-primary" /> Official Notice</CardTitle>
              </CardHeader>
              <CardContent className="text-[11px] space-y-5 opacity-90 leading-relaxed font-bold">
                <div className="space-y-2">
                  <p className="text-primary uppercase tracking-widest">Maintenance Alert</p>
                  <p>Scheduled water system audit on <span className="text-primary underline">Sept 12th</span> between 10:00 AM - 02:00 PM.</p>
                </div>
                <div className="h-px bg-white/10 w-full" />
                <div className="space-y-2">
                  <p className="text-primary uppercase tracking-widest">Curfew Regulation</p>
                  <p>Strict entry cutoff at <span className="text-primary underline">09:30 PM</span>. Unauthorized overnight absence triggers automated parent alert.</p>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="ghost" className="w-full text-[9px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white hover:bg-white/5">
                  View Full Archive <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-none shadow-sm rounded-3xl bg-white">
              <CardHeader className="pb-4"><CardTitle className="text-sm font-black uppercase tracking-widest text-primary">Amenities Status</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-4 rounded-2xl bg-slate-50 border border-slate-100 group transition-all hover:bg-white hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary"><Wifi className="h-5 w-5" /></div>
                    <span className="text-xs font-black uppercase tracking-tight">Campus WiFi</span>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-none text-[9px] font-black px-3">ACTIVE</Badge>
                </div>
                <div className="flex justify-between items-center p-4 rounded-2xl bg-slate-50 border border-slate-100 group transition-all hover:bg-white hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary"><Zap className="h-5 w-5" /></div>
                    <span className="text-xs font-black uppercase tracking-tight">Grid Power</span>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-none text-[9px] font-black px-3">STABLE</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
