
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
  Loader2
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
    { type: 'Breakfast', time: '07:30 AM - 09:00 AM', menu: 'Oats, Scrambled Eggs, Toast & Juice', icon: Coffee, color: 'bg-amber-100 text-amber-700' },
    { type: 'Lunch', time: '12:30 PM - 02:00 PM', menu: 'Steamed Rice, Dal Tadka, Seasonal Veggies & Curd', icon: UtensilsCrossed, color: 'bg-blue-100 text-blue-700' },
    { type: 'Evening Snacks', time: '04:30 PM - 05:30 PM', menu: 'Masala Tea, Samosas or Biscuits', icon: Cookie, color: 'bg-orange-100 text-orange-700' },
    { type: 'Dinner', time: '07:30 PM - 09:00 PM', menu: 'Whole Wheat Roti, Paneer Butter Masala & Salad', icon: Soup, color: 'bg-indigo-100 text-indigo-700' }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary uppercase">Living Space</h1>
            <p className="text-muted-foreground font-medium">Manage your campus stay and warden interactions.</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isLeaveOpen} onOpenChange={setIsLeaveOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="font-bold border-primary text-primary hover:bg-primary/5">
                  <LogOut className="mr-2 h-4 w-4" /> Request Leave
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Apply for Hostel Leave</DialogTitle>
                  <DialogDescription>Submit your leave details for official warden approval.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleLeaveRequest} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Leave Type</Label>
                    <Select name="leaveType" required>
                      <SelectTrigger><SelectValue placeholder="Select type..." /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Short Leave">Short Leave (1 Day)</SelectItem>
                        <SelectItem value="Weekend">Weekend Leave</SelectItem>
                        <SelectItem value="Vacation">Long Vacation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label>From Date</Label>
                      <Input name="fromDate" type="date" required />
                    </div>
                    <div className="space-y-2">
                      <Label>To Date</Label>
                      <Input name="toDate" type="date" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Reason</Label>
                    <Textarea name="reason" placeholder="Explain your reason..." required />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Submit Leave Request"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            <Dialog open={isReportOpen} onOpenChange={setIsReportOpen}>
              <DialogTrigger asChild>
                <Button variant="destructive" size="sm" className="font-bold shadow-lg shadow-destructive/20">
                  <Wrench className="mr-2 h-4 w-4" /> Report Issue
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Report Maintenance Issue</DialogTitle>
                  <DialogDescription>Directly notify the hostel administration for repairs.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleReportIssue} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select name="category" required>
                      <SelectTrigger><SelectValue placeholder="What's wrong?" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Electrical">Electricity / Fan</SelectItem>
                        <SelectItem value="Plumbing">Plumbing / Water</SelectItem>
                        <SelectItem value="Furniture">Furniture / Bed</SelectItem>
                        <SelectItem value="WiFi">Internet / Connectivity</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Details</Label>
                    <Textarea name="details" placeholder="Describe the problem in detail..." required />
                  </div>
                  <Button type="submit" variant="destructive" className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Create Maintenance Ticket"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Room Number" value={roomDetails?.id || "N/A"} icon={HomeIcon} />
          <StatCard label="Floor" value={roomDetails?.floor || "1st"} icon={MapPin} />
          <StatCard label="Occupancy" value={roomDetails?.type || "Standard"} icon={Users} />
          <StatCard label="System Status" value="Synced" icon={ShieldCheck} description="DB.json persistent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="pb-4 border-b bg-slate-50">
                <CardTitle className="text-xl flex items-center gap-2 font-headline">
                  <UtensilsCrossed className="h-5 w-5 text-primary" /> Daily Mess Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mealSchedule.map((meal) => (
                    <div key={meal.type} className="flex gap-4 p-4 rounded-xl border bg-card hover:shadow-md transition-shadow group">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${meal.color}`}>
                        <meal.icon className="h-6 w-6" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold">{meal.type}</p>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">{meal.time}</p>
                        <p className="text-xs text-foreground/80 italic">"{meal.menu}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10"><Info className="h-16 w-16" /></div>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 uppercase font-black"><Info className="h-5 w-5" /> Official Notice</CardTitle>
              </CardHeader>
              <CardContent className="text-xs space-y-4 opacity-90 leading-relaxed font-medium">
                <p>Maintenance scheduled for the water system on <strong>Sept 12th</strong> between 10:00 AM and 02:00 PM.</p>
                <div className="h-px bg-white/20 w-full" />
                <p>Curfew is strictly 09:30 PM. Please register all overnight leaves 24h in advance via the portal.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader><CardTitle className="text-lg font-black uppercase tracking-wider text-primary">Amenities Status</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2"><Wifi className="h-4 w-4 text-primary" /><span className="text-xs font-bold">Campus WiFi</span></div>
                  <Badge className="bg-green-100 text-green-700 border-none text-[9px] font-black">STABLE</Badge>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-primary" /><span className="text-xs font-bold">Back-up Power</span></div>
                  <Badge className="bg-green-100 text-green-700 border-none text-[9px] font-black">24/7 ACTIVE</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
