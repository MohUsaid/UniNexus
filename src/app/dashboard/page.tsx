
"use client"

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { FloatingChatbot } from '@/components/chatbot/floating-chatbot';
import { User } from '@/lib/types';
import { 
  Users, 
  CheckCircle2, 
  CreditCard, 
  Home as HomeIcon, 
  FileText, 
  GraduationCap, 
  IdCard,
  QrCode,
  ShieldCheck,
  Zap,
  Workflow,
  Activity,
  Brain,
  ChevronRight,
  Scale,
  TrendingUp,
  Network,
  Loader2,
  Sparkles,
  ClipboardList,
  MessageSquare,
  Clock,
  ShieldAlert
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';

export default function DashboardPage() {
  const [user, setUser] = React.useState<User | null>(null);
  const [isMounted, setIsMounted] = React.useState(false);
  const [stats, setStats] = React.useState<any>(null);
  const router = useRouter();

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch institutional stats");
    }
  };

  React.useEffect(() => {
    setIsMounted(true);
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      fetchStats();
    } else {
      router.push('/login');
    }
  }, [router]);

  if (!isMounted || !user) {
    return (
      <div className="h-screen w-full flex items-center justify-center gap-2">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
        <span className="font-bold text-muted-foreground uppercase tracking-widest text-xs">Initializing Workspace...</span>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-slate-900 print:hidden">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary mb-1 uppercase">
              {user.role === 'Student' ? `Hi, ${user.name.split(' ')[0]}!` : `${user.role} Portal`}
            </h1>
            <p className="text-muted-foreground font-medium">
              {user.role === 'Student' 
                ? `Campus Life • ${user.semester || 'Academic Year 2024-25'}` 
                : `Welcome back, ${user.name}. System status is optimal.`}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <FileText className="mr-2 h-4 w-4" /> Campus Report
            </Button>
            {user.role === 'Student' && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" className="shadow-lg shadow-primary/20">
                    <IdCard className="mr-2 h-4 w-4" /> Digital ID
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden border-none bg-transparent">
                  <div className="bg-white rounded-3xl shadow-2xl overflow-hidden relative border-none">
                    <div className="bg-primary p-6 text-white flex justify-between items-center relative overflow-hidden">
                      <div className="relative z-10 flex items-center gap-2">
                        <GraduationCap className="h-6 w-6" />
                        <span className="font-black text-lg tracking-tight uppercase">UniNexus AI</span>
                      </div>
                      <Badge variant="outline" className="border-white/30 text-white bg-white/10">STUDENT ID</Badge>
                    </div>
                    <div className="p-8 text-center space-y-6">
                      <Avatar className="h-32 w-32 mx-auto border-4 border-primary/10 shadow-xl">
                        <AvatarImage src={`https://picsum.photos/seed/${user.id}/200/200`} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <h2 className="text-2xl font-black text-foreground">{user.name}</h2>
                        <p className="text-primary font-bold text-sm tracking-wide uppercase">{user.course}</p>
                      </div>
                      <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border-2 border-slate-100">
                        <QrCode className="h-24 w-24 text-primary opacity-80" />
                      </div>
                      <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-green-600 bg-green-50 py-2 rounded-full px-4">
                        <ShieldCheck className="h-3 w-3" /> VERIFIED DYNAMIC IDENTITY
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {user.role === 'Student' && <StudentDashboard user={user} />}
        {user.role === 'Office Staff' && <StaffDashboard stats={stats} />}
        {user.role === 'Super Admin' && <AdminDashboard stats={stats} />}

        <FloatingChatbot />
      </div>
    </DashboardLayout>
  );
}

function StudentDashboard({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="My Attendance" value={`${user.attendance || 0}%`} icon={CheckCircle2} />
        <StatCard label="Current CGPA" value={user.cgpa || 0} icon={GraduationCap} />
        <StatCard label="Active Requests" value="02" icon={FileText} />
        <StatCard label="Pending Fees" value="₹15,000" icon={CreditCard} className="bg-amber-50" />
      </div>
    </div>
  );
}

function StaffDashboard({ stats }: { stats: any }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Pending Requests" value={stats?.pendingRequests || "..."} icon={FileText} />
        <StatCard label="Active Students" value={stats?.totalStudents || "..."} icon={Users} />
        <StatCard label="Verified Dues" value={`₹${((stats?.totalRevenue || 0) / 1000).toFixed(1)}k`} icon={CreditCard} />
        <StatCard label="Open Tasks" value="08" icon={ClipboardList} className="bg-primary/5" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
             <CardHeader className="bg-muted/10 border-b flex flex-row justify-between items-center">
               <div>
                 <CardTitle className="text-xl flex items-center gap-2 font-headline uppercase">
                   <Activity className="h-5 w-5 text-primary" /> Operational Status
                 </CardTitle>
                 <CardDescription>Daily administrative workload metrics.</CardDescription>
               </div>
               <Badge className="bg-green-500 text-white animate-pulse uppercase text-[10px]">Active Session</Badge>
             </CardHeader>
             <CardContent className="p-6">
               <div className="space-y-6">
                 <div className="space-y-2">
                   <div className="flex justify-between text-xs font-bold">
                     <span className="uppercase tracking-widest text-muted-foreground">Request Clearance Rate</span>
                     <span>84%</span>
                   </div>
                   <Progress value={84} className="h-2" />
                 </div>
                 <div className="space-y-2">
                   <div className="flex justify-between text-xs font-bold">
                     <span className="uppercase tracking-widest text-muted-foreground">Task Completion SLA</span>
                     <span>92%</span>
                   </div>
                   <Progress value={92} className="h-2" />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                   <div className="p-4 rounded-xl border bg-slate-50 flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"><Clock className="h-5 w-5" /></div>
                      <div>
                        <p className="text-xs font-bold uppercase">Response Time</p>
                        <p className="text-xl font-black">2.4h</p>
                      </div>
                   </div>
                   <div className="p-4 rounded-xl border bg-slate-50 flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600"><CheckCircle2 className="h-5 w-5" /></div>
                      <div>
                        <p className="text-xs font-bold uppercase">Clearance</p>
                        <p className="text-xl font-black">128</p>
                      </div>
                   </div>
                 </div>
               </div>
             </CardContent>
          </Card>

          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/10 border-b">
              <CardTitle className="text-xl flex items-center gap-2 font-headline uppercase">
                <MessageSquare className="h-5 w-5 text-primary" /> Recent Circulars
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
               <div className="divide-y">
                 <div className="p-4 hover:bg-muted/20 transition-colors cursor-pointer flex justify-between items-center group">
                    <div className="space-y-1">
                       <p className="text-xs font-bold uppercase text-primary">Holiday Notice</p>
                       <p className="text-sm font-medium">Saturday is declared a holiday for all departments.</p>
                    </div>
                    <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
                 <div className="p-4 hover:bg-muted/20 transition-colors cursor-pointer flex justify-between items-center group">
                    <div className="space-y-1">
                       <p className="text-xs font-bold uppercase text-primary">Exam Schedule</p>
                       <p className="text-sm font-medium">Final semester exam timetable has been released.</p>
                    </div>
                    <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
               </div>
               <Button variant="ghost" className="w-full h-10 text-[10px] font-bold uppercase" asChild>
                 <Link href="/dashboard/office-communications">View Archive History</Link>
               </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-20"><Zap className="h-12 w-12" /></div>
            <CardHeader>
              <CardTitle className="text-lg uppercase font-black">Staff Notice</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs opacity-90 leading-relaxed">
                The institutional audit is scheduled for <strong>Next Monday</strong>. Please ensure all student clearance files are updated.
              </p>
              <Button variant="secondary" size="sm" className="w-full font-bold uppercase text-[10px]">Read Full Bulletin</Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg uppercase font-black flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-primary" /> Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
               <div className="p-3 rounded-lg bg-red-50 text-red-700 text-[10px] font-bold border border-red-100">
                 04 Pending Fee Waivers require review
               </div>
               <div className="p-3 rounded-lg bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">
                 System update scheduled for 11:00 PM
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard({ stats }: { stats: any }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-primary/10 border-l-4 border-primary">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-primary/70 tracking-widest">Trust Index</p>
                <h3 className="text-3xl font-black">{stats?.trustIndex || 88}%</h3>
              </div>
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <Progress value={stats?.trustIndex || 88} className="h-1 mt-4" />
          </CardContent>
        </Card>

        <StatCard label="Total Revenue" value={`₹${((stats?.totalRevenue || 0) / 10000000).toFixed(2)}Cr`} icon={CreditCard} />
        <StatCard label="System Users" value={stats?.totalUsers || "..."} icon={Users} />
        <StatCard label="Hostel Occupancy" value={`${stats?.hostelOccupancy || "..."}%`} icon={HomeIcon} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-muted/10 border-b">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-xl flex items-center gap-2 font-headline uppercase">
                  <Workflow className="h-5 w-5 text-primary" /> Governance Suite
                </CardTitle>
                <CardDescription>Strategic institutional control modules.</CardDescription>
              </div>
              <Sparkles className="h-5 w-5 text-primary animate-pulse" />
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-1 gap-3">
              <Button variant="outline" className="w-full justify-between h-12 hover:bg-primary/5 transition-colors group" asChild>
                <Link href="/dashboard/policy-designer">
                  <div className="flex items-center gap-3">
                    <Scale className="h-4 w-4 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider">Policy Engine</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-between h-12 hover:bg-primary/5 transition-colors group" asChild>
                <Link href="/dashboard/workflow-designer">
                  <div className="flex items-center gap-3">
                    <Workflow className="h-4 w-4 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider">Workflow Designer</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-between h-12 hover:bg-primary/5 transition-colors group" asChild>
                <Link href="/dashboard/users">
                  <div className="flex items-center gap-3">
                    <Zap className="h-4 w-4 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider">Permission Matrix</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-muted/10 border-b">
            <div>
              <CardTitle className="text-xl flex items-center gap-2 font-headline uppercase">
                <TrendingUp className="h-5 w-5 text-primary" /> Predictive Intelligence
              </CardTitle>
              <CardDescription>AI-driven foresight into campus operations.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border">
                <Activity className="h-5 w-5 text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold uppercase">Service Bottleneck Alert</p>
                  <p className="text-[11px] text-muted-foreground">Predicting a 12% delay in Bonafide Certificate processing due to upcoming exams.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border">
                <Brain className="h-5 w-5 text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold uppercase">Risk Detection</p>
                  <p className="text-[11px] text-muted-foreground">Anomaly detected in fee payment patterns for Semester 4. Investigation recommended.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="bg-muted/10 border-b">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-xl flex items-center gap-2 font-headline uppercase">
                <Network className="h-5 w-5 text-primary" /> Institutional Connectivity
              </CardTitle>
              <CardDescription>System integrity and sync status.</CardDescription>
            </div>
            <Badge className="bg-green-500 text-white animate-pulse uppercase text-[10px]">Optimal</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-slate-50 border">
              <p className="text-[10px] font-black uppercase text-muted-foreground mb-2">Service Health</p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs"><span>Identity Mgmt</span> <span className="text-green-600 font-bold uppercase">Active</span></div>
                <div className="flex justify-between text-xs"><span>Billing Engine</span> <span className="text-green-600 font-bold uppercase">Active</span></div>
                <div className="flex justify-between text-xs"><span>Transport GPS</span> <span className="text-green-600 font-bold uppercase">Active</span></div>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border md:col-span-2">
              <p className="text-[10px] font-black uppercase text-muted-foreground mb-2">Platform Summary</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                UniNexus AI is currently operating with zero reported latency across all Vellore and Ranipet campus nodes. Automated failover protocols are active for the centralized identity database.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
