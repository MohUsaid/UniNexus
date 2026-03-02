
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
  Info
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

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) return null;

  const mealSchedule = [
    { 
      type: 'Breakfast', 
      time: '07:30 AM - 09:00 AM', 
      menu: 'Oats, Scrambled Eggs, Toast & Juice', 
      icon: Coffee,
      color: 'bg-amber-100 text-amber-700'
    },
    { 
      type: 'Lunch', 
      time: '12:30 PM - 02:00 PM', 
      menu: 'Steamed Rice, Dal Tadka, Seasonal Veggies & Curd', 
      icon: UtensilsCrossed,
      color: 'bg-blue-100 text-blue-700'
    },
    { 
      type: 'Evening Snacks', 
      time: '04:30 PM - 05:30 PM', 
      menu: 'Masala Tea, Samosas or Biscuits', 
      icon: Cookie,
      color: 'bg-orange-100 text-orange-700'
    },
    { 
      type: 'Dinner', 
      time: '07:30 PM - 09:00 PM', 
      menu: 'Whole Wheat Roti, Paneer Butter Masala & Salad', 
      icon: Soup,
      color: 'bg-indigo-100 text-indigo-700'
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary">Your Living Space</h1>
            <p className="text-muted-foreground font-medium">Manage your stay and hostel services.</p>
          </div>
          <div className="flex gap-2">
            <Dialog>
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
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Leave Duration</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">Short Leave (1 Day)</SelectItem>
                        <SelectItem value="weekend">Weekend Leave</SelectItem>
                        <SelectItem value="long">Vacation / Long Leave</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label>From Date</Label>
                      <Input type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label>To Date</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Reason</Label>
                    <Textarea placeholder="Explain your reason for leave..." />
                  </div>
                  <Button className="w-full" onClick={() => toast({ title: "Leave Requested", description: "Warden has been notified. Check status in services." })}>Submit Leave Request</Button>
                </div>
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="destructive" size="sm" className="font-bold">
                  <Wrench className="mr-2 h-4 w-4" /> Report Issue
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Report Maintenance Issue</DialogTitle>
                  <DialogDescription>Let us know if something needs fixing in your room or wing.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Issue Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="What's wrong?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="elec">Electricity / Lighting</SelectItem>
                        <SelectItem value="plumb">Plumbing / Water</SelectItem>
                        <SelectItem value="furn">Furniture / Civil</SelectItem>
                        <SelectItem value="wifi">WiFi / Connectivity</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Details</Label>
                    <Textarea placeholder="Describe the specific problem (e.g. Fan making noise, tap leaking)..." />
                  </div>
                  <div className="p-3 bg-destructive/5 rounded-lg border border-destructive/10">
                    <p className="text-[10px] font-bold text-destructive uppercase tracking-widest">SLA Notice</p>
                    <p className="text-[11px] text-muted-foreground italic">Emergency issues are typically addressed within 4 hours.</p>
                  </div>
                  <Button variant="destructive" className="w-full" onClick={() => toast({ title: "Ticket Generated", description: "Maintenance ID: MNT-" + Math.floor(Math.random()*1000) })}>Create Support Ticket</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Room Number" value="B-201" icon={HomeIcon} />
          <StatCard label="Block / Wing" value="Wing A" icon={MapPin} />
          <StatCard label="Floor" value="2nd Floor" icon={ShieldCheck} />
          <StatCard label="Compliance" value="100%" icon={ShieldCheck} description="Perfect conduct" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="pb-4 border-b bg-muted/5">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <UtensilsCrossed className="h-5 w-5 text-primary" /> Daily Mess Schedule
                    </CardTitle>
                    <CardDescription>Timings and menu for today's services.</CardDescription>
                  </div>
                  <Badge variant="outline" className="font-mono text-[10px] uppercase">Session: 2024-25</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mealSchedule.map((meal) => (
                    <div key={meal.type} className="flex gap-4 p-4 rounded-xl border bg-card hover:shadow-md transition-shadow group">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 ${meal.color}`}>
                        <meal.icon className="h-6 w-6" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold">{meal.type}</p>
                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono">
                            <Clock className="h-3 w-3" /> {meal.time.split(' - ')[0]}
                          </div>
                        </div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{meal.time}</p>
                        <p className="text-xs text-foreground/80 leading-relaxed italic">"{meal.menu}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" /> Roommates
                </CardTitle>
                <CardDescription>The team sharing your living space.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'Robert Wilson', course: 'B.Tech CS', id: 'student-201', role: 'Room Prefect' },
                  { name: 'David Clerk', course: 'B.Sc Physics', id: 'student-202', role: 'Resident' },
                ].map((mate) => (
                  <div key={mate.id} className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:shadow-md transition-shadow">
                    <Avatar className="h-12 w-12 border-2 border-primary/10">
                      <AvatarImage src={`https://picsum.photos/seed/${mate.id}/100/100`} />
                      <AvatarFallback>{mate.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{mate.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{mate.course}</p>
                    </div>
                    <Badge variant="outline" className="text-[10px] font-bold uppercase">{mate.role}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="border-none shadow-sm bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="h-5 w-5" /> Quick Notice
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs space-y-4 opacity-90">
                <p>Maintenance scheduled for the water system on <strong>Sept 12th</strong> between 10:00 AM and 02:00 PM.</p>
                <div className="h-px bg-white/20 w-full" />
                <p>Please ensure all guests are registered at the main gate before entry.</p>
                <Button variant="secondary" size="sm" className="w-full text-[10px] font-bold uppercase mt-2">View Bulletin Board</Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Amenities Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-3">
                   <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                      <div className="flex items-center gap-2"><Wifi className="h-4 w-4 text-primary" /><span className="text-xs font-bold">Campus WiFi</span></div>
                      <Badge className="bg-green-100 text-green-700 border-none text-[9px]">ACTIVE</Badge>
                   </div>
                   <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                      <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-primary" /><span className="text-xs font-bold">24/7 Power</span></div>
                      <Badge className="bg-green-100 text-green-700 border-none text-[9px]">ACTIVE</Badge>
                   </div>
                   <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                      <div className="flex items-center gap-2"><UtensilsCrossed className="h-4 w-4 text-primary" /><span className="text-xs font-bold">Mess Service</span></div>
                      <Badge className="bg-green-100 text-green-700 border-none text-[9px]">OPEN</Badge>
                   </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
