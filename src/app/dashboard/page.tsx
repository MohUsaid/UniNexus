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
  Loader2,
  Sparkles,
  ClipboardList,
  MessageSquare,
  Clock,
  ShieldAlert,
  BadgeCheck,
  MapPin,
  Bus,
  CalendarDays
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
  DialogDescription,
  DialogTrigger
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';

export default function DashboardPage() {
  const [user, setUser] = React.useState<User | null>(null);
  const [isMounted, setIsMounted] = React.useState(false);
  const [stats, setStats] = React.useState<any>(null);
  const [studentProfile, setStudentProfile] = React.useState<any>(null);
  const router = useRouter();

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats?t=' + Date.now());
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch institutional stats");
    }
  };

  const fetchStudentProfile = async (id: string) => {
    try {
      const response = await fetch(`/api/data/students?id=${id}&t=${Date.now()}`);
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setStudentProfile(data[0]);
      } else if (data && !Array.isArray(data)) {
        setStudentProfile(data);
      }
    } catch (e) {
      console.error("Failed to fetch student profile");
    }
  };

  React.useEffect(() => {
    setIsMounted(true);
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        if (parsedUser.role === 'Student') {
          fetchStudentProfile(parsedUser.id);
        }
        fetchStats();
      } catch (e) {
        router.push('/login');
      }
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

  const firstName = user.name ? user.name.split(' ')[0] : 'User';
  const roleTitle = user.role === 'Student' 
    ? `Hi, ${firstName}!` 
    : `${user.role || 'User'} Portal`;

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-slate-900 print:hidden">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary mb-1 uppercase">
              {roleTitle}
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
                  <DialogHeader className="sr-only">
                    <DialogTitle>Digital Student ID</DialogTitle>
                    <DialogDescription>Electronic identification card for campus verification.</DialogDescription>
                  </DialogHeader>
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
                        <AvatarFallback>{user.name ? user.name.charAt(0) : 'S'}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <h2 className="text-2xl font-black text-foreground">{user.name}</h2>
                        <p className="text-primary font-bold text-sm tracking-wide uppercase">{user.course || 'Enrolled Student'}</p>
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

        {user.role === 'Student' && <StudentDashboard user={user} studentProfile={studentProfile} />}
        {(user.role === 'Office Staff') && <StaffDashboard stats={stats} />}
        {user.role === 'Hostel Admin' && <HostelAdminDashboard stats={stats} />}
        {user.role === 'Transport Admin' && <TransportAdminDashboard stats={stats} />}
        {user.role === 'Super Admin' && <AdminDashboard stats={stats} />}

        <FloatingChatbot />
      </div>
    </DashboardLayout>
  );
}

function StudentDashboard({ user, studentProfile }: { user: User, studentProfile: any }) {
  const [requests, setRequests] = React.useState<any[]>([]);

  React.useEffect(() => {
    if (user?.id) {
      fetch(`/api/data/service_requests?studentId=${user.id}`)
        .then(res => res.ok ? res.json() : [])
        .then(data => setRequests(Array.isArray(data) ? data : []))
        .catch(() => setRequests([]));
    }
  }, [user.id]);

  const pendingRequests = requests.filter(r => r.status === 'Under Review').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="My Attendance" value={`${studentProfile?.attendance || 0}%`} icon={CheckCircle2} />
        <StatCard label="Current CGPA" value={studentProfile?.cgpa || 0} icon={GraduationCap} />
        <StatCard label="Active Requests" value={String(pendingRequests).padStart(2, '0')} icon={FileText} />
        <StatCard 
          label="Admission Status" 
          value={studentProfile?.status || "Active"} 
          icon={BadgeCheck} 
          className="bg-primary/5" 
          description="Institutional Enrollment"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2 font-headline">
              <Sparkles className="h-5 w-5 text-primary" /> Personalized AI Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
              <p className="text-sm font-medium leading-relaxed">
                Based on your current attendance of <strong>{studentProfile?.attendance || 0}%</strong>, you are in the safe zone. Maintaining this will ensure eligibility for all end-semester certifications.
              </p>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border">
              <div className="flex items-center gap-3">
                <Brain className="h-5 w-5 text-primary" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider">Learning Pathway</span>
                  <span className="text-[10px] text-muted-foreground">AI optimized course map</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-[10px] font-bold">ANALYZE <ChevronRight className="ml-1 h-3 w-3" /></Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2 font-headline">
              <Activity className="h-5 w-5 text-primary" /> Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {requests.length > 0 ? requests.slice(0, 3).map((req) => (
                <div key={req.id} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                  <div className="space-y-1">
                    <p className="text-xs font-bold">{req.type}</p>
                    <p className="text-[10px] text-muted-foreground">Submitted on {req.timestamp ? new Date(req.timestamp).toLocaleDateString() : 'N/A'}</p>
                  </div>
                  <Badge variant="outline" className="text-[9px] font-bold">{req.status}</Badge>
                </div>
              )) : (
                <div className="p-8 text-center text-muted-foreground text-xs italic">
                  No recent service activities found in your record.
                </div>
              )}
            </div>
            {requests.length > 0 && (
              <Button variant="ghost" className="w-full text-[10px] font-bold uppercase" asChild>
                <Link href="/dashboard/services">View All Requests</Link>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StaffDashboard({ stats }: { stats: any }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Pending Requests" value={stats?.pendingRequests || "0"} icon={FileText} />
        <StatCard label="Active Students" value={stats?.totalStudents || "0"} icon={Users} />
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
        </div>
      </div>
    </div>
  );
}

function HostelAdminDashboard({ stats }: { stats: any }) {
  const [leaves, setLeaves] = React.useState<any[]>([]);
  const [grievances, setGrievances] = React.useState<any[]>([]);

  React.useEffect(() => {
    fetch('/api/data/leave_requests').then(r => r.ok ? r.json() : []).then(data => setLeaves(Array.isArray(data) ? data : [])).catch(() => setLeaves([]));
    fetch('/api/data/grievances?category=Hostel').then(r => r.ok ? r.json() : []).then(data => setGrievances(Array.isArray(data) ? data : [])).catch(() => setGrievances([]));
  }, []);

  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;
  const openIssues = grievances.filter(g => g.status === 'Open').length;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Occupancy" value={`${stats?.hostelOccupancy || "0"}%`} icon={HomeIcon} />
        <StatCard label="Pending Leaves" value={String(pendingLeaves).padStart(2, '0')} icon={CalendarDays} />
        <StatCard label="Active Issues" value={String(openIssues).padStart(2, '0')} icon={ShieldAlert} className="bg-destructive/5" />
        <StatCard label="Revenue Target" value="94%" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl font-headline flex items-center gap-2">
              <HomeIcon className="h-5 w-5 text-primary" /> Wing Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="space-y-2">
               <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                 <span>Wing A (G+3)</span>
                 <span className="text-primary">82% Occupied</span>
               </div>
               <Progress value={82} className="h-2" />
             </div>
             <div className="space-y-2">
               <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                 <span>Wing B (G+2)</span>
                 <span className="text-primary">64% Occupied</span>
               </div>
               <Progress value={64} className="h-2" />
             </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl font-headline">Recent Leaves</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {leaves.length > 0 ? leaves.slice(0, 4).map(l => (
                <div key={l.id} className="p-4 flex justify-between items-center">
                  <div className="space-y-1">
                    <p className="text-xs font-bold">{l.studentName}</p>
                    <p className="text-[10px] text-muted-foreground">{l.type} • {l.fromDate}</p>
                  </div>
                  <Badge variant="outline" className="text-[9px]">{l.status}</Badge>
                </div>
              )) : (
                <div className="p-8 text-center text-xs text-muted-foreground italic">No recent leaves.</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function TransportAdminDashboard({ stats }: { stats: any }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Fleet Size" value="12 Buses" icon={Bus} />
        <StatCard label="Daily Passengers" value="480+" icon={Users} />
        <StatCard label="Route Efficiency" value="98%" icon={TrendingUp} />
        <StatCard label="On-Time Rate" value="92%" icon={Clock} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl font-headline flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" /> Active Corridors
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             {['Route 1 (Vellore Local)', 'Route 2 (Ranipet)', 'Route 3 (Gudiyatham)'].map(route => (
               <div key={route} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border">
                 <div className="flex items-center gap-3">
                   <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Bus className="h-4 w-4" /></div>
                   <span className="text-sm font-bold">{route}</span>
                 </div>
                 <Badge className="bg-green-100 text-green-700 border-none">ACTIVE</Badge>
               </div>
             ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AdminDashboard({ stats }: { stats: any }) {
  const trustVal = stats?.trustIndex || 88;
  const revVal = stats?.totalRevenue || 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-primary/10 border-l-4 border-primary">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-primary/70 tracking-widest">Trust Index</p>
                <h3 className="text-3xl font-black">{trustVal}%</h3>
              </div>
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <Progress value={trustVal} className="h-1 mt-4" />
          </CardContent>
        </Card>

        <StatCard label="Total Revenue" value={`₹${(revVal / 1000).toFixed(1)}k`} icon={CreditCard} />
        <StatCard label="System Users" value={stats?.totalUsers || "0"} icon={Users} />
        <StatCard label="Hostel Occupancy" value={`${stats?.hostelOccupancy || "0"}%`} icon={HomeIcon} />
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
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
