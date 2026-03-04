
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
      const res = await fetch('/api/data/leave_requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: 'LV-' + Date.now(),
          studentId: user?.id,
          studentName: user?.name,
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
      const res = await fetch('/api/data/grievances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: 'MNT-' + Date.now(),
          studentId: user?.id,
          category: 'Hostel',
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
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary">Your Living Space</h1>
            <p className="text-muted-foreground font-medium">Manage your stay and hostel services.</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isLeaveOpen} onOpenChange={setIsLeaveOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="font-bold">
                  <LogOut className="mr-2 h-4 w-4" /> Request Leave
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Apply for Hostel Leave</DialogTitle>
                  <DialogDescription>Submit your leave details for warden approval.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleLeaveRequest} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Leave Type</Label>
                    <Select required>
                      <SelectTrigger><SelectValue placeholder="Select type..." /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">Short Leave (1 Day)</SelectItem>
                        <SelectItem value="weekend">Weekend Leave</SelectItem>
                        <SelectItem value="vacation">Long Vacation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label>From Date</Label>
                      <Input type="date" required />
                    </div>
                    <div className="space-y-2">
                      <Label>To Date</Label>
                      <Input type="date" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Reason</Label>
                    <Textarea placeholder="Explain your reason..." required />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" /> : "Submit Leave Request"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
            <Dialog open={isReportOpen} onOpenChange={setIsReportOpen}>
              <DialogTrigger asChild>
                <Button variant="destructive" size="sm" className="font-bold">
                  <Wrench className="mr-2 h-4 w-4" /> Report Issue
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Report Maintenance Issue</DialogTitle>
                  <DialogDescription>Let us know if something needs fixing in your room.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleReportIssue} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select required>
                      <SelectTrigger><SelectValue placeholder="What's wrong?" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="electrical">Electricity / Fan</SelectItem>
                        <SelectItem value="plumbing">Plumbing / Water</SelectItem>
                        <SelectItem value="furniture">Furniture / Bed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Details</Label>
                    <Textarea placeholder="Describe the problem..." required />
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
          <StatCard label="Room Number" value={roomDetails?.id || "Pending"} icon={HomeIcon} />
          <StatCard label="Floor" value={roomDetails?.floor || "N/A"} icon={MapPin} />
          <StatCard label="Type" value={roomDetails?.type || "Standard"} icon={ShieldCheck} />
          <StatCard label="Hostel Fee" value="Verified" icon={ShieldCheck} description="Session Active" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="pb-4 border-b bg-muted/5">
                <CardTitle className="text-xl flex items-center gap-2">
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
            <Card className="border-none shadow-sm bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2"><Info className="h-5 w-5" /> Quick Notice</CardTitle>
              </CardHeader>
              <CardContent className="text-xs space-y-4 opacity-90">
                <p>Maintenance scheduled for the water system on <strong>Sept 12th</strong> between 10:00 AM and 02:00 PM.</p>
                <div className="h-px bg-white/20 w-full" />
                <p>Curfew is strictly 09:30 PM. Please register leaves in advance.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader><CardTitle className="text-lg">Amenities</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                  <div className="flex items-center gap-2"><Wifi className="h-4 w-4 text-primary" /><span className="text-xs font-bold">WiFi</span></div>
                  <Badge className="bg-green-100 text-green-700 border-none text-[9px]">ACTIVE</Badge>
                </div>
                <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                  <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-primary" /><span className="text-xs font-bold">Power</span></div>
                  <Badge className="bg-green-100 text-green-700 border-none text-[9px]">24/7</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
