
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Home as HomeIcon, 
  User, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  Wifi, 
  Zap, 
  Thermometer, 
  Info,
  Users
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';

export default function HostelPage() {
  const [user, setUser] = React.useState<any>(null);

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary">Your Living Space</h1>
            <p className="text-muted-foreground font-medium">Manage your stay at Boys Hostel Wing A.</p>
          </div>
          <Badge className="px-4 py-1.5 text-sm font-bold bg-green-100 text-green-700 border-none shadow-sm">
            Status: Allocated
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Room Number" value="B-201" icon={HomeIcon} />
          <StatCard label="Block / Wing" value="Wing A" icon={MapPin} />
          <StatCard label="Floor" value="2nd Floor" icon={ShieldCheck} />
          <StatCard label="Contract" value="Aug 2025" icon={Calendar} description="Renewal date" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Room Details & Roommates */}
          <div className="lg:col-span-2 space-y-8">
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

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Amenities & Services</CardTitle>
                <CardDescription>Included utilities with your accommodation.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex flex-col items-center gap-2 text-center p-4 rounded-xl bg-primary/5">
                  <Wifi className="h-6 w-6 text-primary" />
                  <span className="text-xs font-bold">Fiber WiFi</span>
                  <span className="text-[10px] text-muted-foreground">Unlimited 100Mbps</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center p-4 rounded-xl bg-primary/5">
                  <Zap className="h-6 w-6 text-primary" />
                  <span className="text-xs font-bold">24/7 Power</span>
                  <span className="text-[10px] text-muted-foreground">UPS Backup</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center p-4 rounded-xl bg-primary/5">
                  <Thermometer className="h-6 w-6 text-primary" />
                  <span className="text-xs font-bold">Hot Water</span>
                  <span className="text-[10px] text-muted-foreground">Central Geyser</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center p-4 rounded-xl bg-primary/5">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                  <span className="text-xs font-bold">Laundry</span>
                  <span className="text-[10px] text-muted-foreground">Weekly Service</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Rules & Information */}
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
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Hostel Policies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    "Curfew time is strictly 10:00 PM.",
                    "No loud music after 9:00 PM.",
                    "Cooking in rooms is prohibited.",
                    "Cleaning happens every Saturday.",
                  ].map((rule, i) => (
                    <div key={i} className="flex gap-3 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <p className="text-muted-foreground">{rule}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold">Hostel Compliance</span>
                    <span className="text-xs font-bold">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
