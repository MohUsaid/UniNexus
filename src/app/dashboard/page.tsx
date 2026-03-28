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
  CalendarDays,
  FileCheck,
  BarChart3,
  Shield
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
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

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
        <span className="font-black text-muted-foreground uppercase tracking-widest text-[10px]">Initializing System Node...</span>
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
        {/* Modern Header Node */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-slate-900 print:hidden">
          <div className="space-y-1">
            <h1 className="text-5xl font-black tracking-tighter text-primary uppercase leading-tight">
              {roleTitle}
            </h1>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary font-black text-[9px] px-3 py-1 tracking-widest">
                {user.role === 'Student' ? 'ACADEMIC PULSE' : 'INSTITUTIONAL HUB'}
              </Badge>
              <p className="text-muted-foreground font-bold text-xs tracking-tight uppercase opacity-60">
                {user.role === 'Student' 
                  ? `${user.semester || 'Session 2024-25'} • Vellore Node` 
                  : `Welcome back, ${user.name}. Institutional metrics are synced.`}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()} className="font-black text-[10px] uppercase h-11 px-6 rounded-2xl border-2 hover:bg-slate-50">
              <FileText className="mr-2 h-4 w-4" /> System Audit
            </Button>
            {user.role === 'Student' && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" className="shadow-2xl shadow-primary/30 font-black text-[10px] uppercase tracking-widest h-11 px-8 rounded-2xl bg-primary hover:scale-105 active:scale-95 transition-all">
                    <IdCard className="mr-2 h-4 w-4" /> Digital ID
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden border-none bg-transparent">
                  <DialogHeader className="sr-only">
                    <DialogTitle>Digital Student ID</DialogTitle>
                    <DialogDescription>Electronic identification card for campus verification.</DialogDescription>
                  </DialogHeader>
                  <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden relative border-none">
                    <div className="bg-primary p-8 text-white flex justify-between items-start relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10"><GraduationCap className="h-32 w-32 -mr-8 -mt-8" /></div>
                      <div className="relative z-10 flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-6 w-6" />
                          <span className="font-black text-xl tracking-tighter uppercase">UniNexus AI</span>
                        </div>
                        <span className="text-[8px] font-black tracking-[0.3em] opacity-70">ACADEMIC YEAR 2024-25</span>
                      </div>
                      <Badge variant="outline" className="border-white/30 text-white bg-white/10 font-black text-[8px] px-3">STUDENT ID</Badge>
                    </div>
                    <div className="p-10 text-center space-y-8">
                      <div className="relative inline-block">
                        <Avatar className="h-40 w-40 mx-auto border-[6px] border-white shadow-2xl bg-white relative z-10">
                          <AvatarImage src={`https://picsum.photos/seed/${user.id}/400/400`} />
                          <AvatarFallback className="text-5xl font-black">{user.name ? user.name.charAt(0) : 'S'}</AvatarFallback>
                        </Avatar>
                        <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl" />
                      </div>
                      <div className="space-y-1">
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">{user.name}</h2>
                        <p className="text-primary font-black text-[10px] tracking-[0.2em] uppercase">{user.course || 'Enrolled Student'}</p>
                      </div>
                      <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-[2rem] border-2 border-slate-100 shadow-inner group transition-all hover:bg-white hover:border-primary/20">
                        <QrCode className="h-28 w-24 text-primary opacity-80 group-hover:opacity-100 transition-opacity" />
                        <p className="mt-4 font-mono text-[10px] font-bold text-muted-foreground">{user.id}</p>
                      </div>
                      <div className="flex items-center justify-center gap-2 text-[10px] font-black text-green-600 bg-green-50 py-3 rounded-full px-6 uppercase tracking-[0.1em] border border-green-100">
                        <ShieldCheck className="h-4 w-4" /> Verified Identity Node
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
        {user.role === 'Super Admin' && <SuperAdminDashboard stats={stats} />}

        <FloatingChatbot />
      </div>
    </DashboardLayout>
  );
}

function StudentDashboard({ user, studentProfile }: { user: User, studentProfile: any }) {
  const [requests, setRequests] = React.useState<any[]>([]);
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);

  React.useEffect(() => {
    if (user?.id) {
      fetch(`/api/data/service_requests?studentId=${user.id}`)
        .then(res => res.ok ? res.json() : [])
        .then(data => setRequests(Array.isArray(data) ? data : []))
        .catch(() => setRequests([]));
    }
  }, [user.id]);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      const attendance = studentProfile?.attendance || 0;
      const gpa = studentProfile?.cgpa || 0;
      
      let message = "";
      if (attendance < 75) message = "CRITICAL: Attendance below threshold. Academic risk detected.";
      else if (gpa > 3.5) message = "EXCELLENT: Maintaining Dean's List eligibility. Keep up the consistency!";
      else message = "OPTIMAL: Current trajectory leads to steady GPA growth. Focus on project submissions.";

      toast({
        title: "Neural Analysis Complete",
        description: message,
      });
    }, 1500);
  };

  const pendingRequests = requests.filter(r => r.status === 'Under Review').length;

  return (
    <div className="space-y-8">
      {/* High-Fidelity Stats Node */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="My Attendance" 
          value={`${studentProfile?.attendance || 0}%`} 
          icon={CheckCircle2} 
          description="Consistent Presence"
          className="bg-white border-b-4 border-b-primary shadow-xl"
        />
        <StatCard 
          label="Current CGPA" 
          value={studentProfile?.cgpa || 0} 
          icon={GraduationCap} 
          description="Academic Standing"
          className="bg-white border-b-4 border-b-blue-500 shadow-xl"
        />
        <StatCard 
          label="Active Requests" 
          value={String(pendingRequests).padStart(2, '0')} 
          icon={FileText} 
          description="Administrative Queue"
          className="bg-white border-b-4 border-b-amber-500 shadow-xl"
        />
        <StatCard 
          label="Admission Status" 
          value={studentProfile?.status || "Active"} 
          icon={BadgeCheck} 
          description="Institutional Sync"
          className="bg-primary text-white border-none shadow-2xl shadow-primary/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Premium AI Insights */}
        <Card className="border-none shadow-2xl bg-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform"><Brain className="h-32 w-32" /></div>
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl flex items-center gap-3 font-black uppercase tracking-tight text-slate-900">
              <Sparkles className="h-6 w-6 text-primary animate-pulse" /> Neural Insights
            </CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-widest opacity-60">Personalized AI Academic Analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-6 rounded-[2rem] bg-gradient-to-br from-primary/5 to-blue-50 border border-primary/10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-primary" />
              <p className="text-sm font-bold text-slate-800 leading-relaxed italic">
                "Your academic node is currently processing at <strong>{(studentProfile?.cgpa * 20).toFixed(1)}%</strong> efficiency. Statistical data suggests maintaining this will result in a <strong>+0.2 GPA</strong> boost by finals."
              </p>
            </div>
            <div className="flex items-center justify-between p-5 rounded-[1.5rem] bg-slate-50 border-2 border-slate-100 group transition-all hover:bg-white hover:border-primary/20 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  {isAnalyzing ? <Loader2 className="h-6 w-6 animate-spin" /> : <Brain className="h-6 w-6" />}
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary">Learning Pathway</span>
                  <span className="text-xs text-muted-foreground font-bold">Optimized course map node</span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="font-black text-[10px] uppercase h-9 px-4 rounded-xl hover:bg-primary/5"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
              >
                {isAnalyzing ? "Processing..." : "Analyze"} <ChevronRight className="ml-1 h-3 w-3" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Activity Stream */}
        <Card className="border-none shadow-2xl bg-white overflow-hidden">
          <CardHeader className="pb-4 border-b bg-slate-50/50">
            <CardTitle className="text-2xl flex items-center gap-3 font-black uppercase tracking-tight text-slate-900">
              <Activity className="h-6 w-6 text-primary" /> Data Stream
            </CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-widest opacity-60">Recent Service interactions</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-100">
              {requests.length > 0 ? requests.slice(0, 4).map((req) => (
                <div key={req.id} className="p-5 flex justify-between items-center hover:bg-slate-50/80 transition-colors group">
                  <div className="space-y-1.5">
                    <p className="text-sm font-black text-slate-800 uppercase group-hover:text-primary transition-colors">{req.type}</p>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-bold uppercase tracking-tight">
                      <Clock className="h-3 w-3" /> {req.timestamp ? new Date(req.timestamp).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                  <Badge className={cn(
                    "px-4 py-1.5 border-none text-[9px] font-black uppercase tracking-widest shadow-sm",
                    req.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  )}>
                    {req.status}
                  </Badge>
                </div>
              )) : (
                <div className="p-16 text-center space-y-4">
                  <Activity className="h-12 w-12 text-slate-200 mx-auto" />
                  <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest italic">
                    No recent service nodes detected.
                  </p>
                </div>
              )}
            </div>
            {requests.length > 0 && (
              <Button variant="ghost" className="w-full text-[10px] font-black uppercase tracking-[0.2em] h-14 bg-slate-50/50 border-t hover:bg-slate-50" asChild>
                <Link href="/dashboard/services">Access Full Archive <ChevronRight className="ml-2 h-3 w-3" /></Link>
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
                 <CardTitle className="text-xl flex items-center gap-2 font-headline uppercase font-black tracking-tight">
                   <Activity className="h-5 w-5 text-primary" /> Operational Status
                 </CardTitle>
                 <CardDescription className="text-xs font-bold uppercase tracking-tight">Daily administrative workload metrics.</CardDescription>
               </div>
               <Badge className="bg-green-500 text-white animate-pulse uppercase text-[10px] font-black tracking-widest px-3">Active Session</Badge>
             </CardHeader>
             <CardContent className="p-6">
               <div className="space-y-6">
                 <div className="space-y-2">
                   <div className="flex justify-between text-[10px] font-black">
                     <span className="uppercase tracking-widest text-muted-foreground">Request Clearance Rate</span>
                     <span>84%</span>
                   </div>
                   <Progress value={84} className="h-2" />
                 </div>
                 <div className="space-y-2">
                   <div className="flex justify-between text-[10px] font-black">
                     <span className="uppercase tracking-widest text-muted-foreground">Task Completion SLA</span>
                     <span>92%</span>
                   </div>
                   <Progress value={92} className="h-2" />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                   <div className="p-4 rounded-xl border bg-slate-50 flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"><Clock className="h-5 w-5" /></div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Response Time</p>
                        <p className="text-xl font-black">2.4h</p>
                      </div>
                   </div>
                   <div className="p-4 rounded-xl border bg-slate-50 flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600"><CheckCircle2 className="h-5 w-5" /></div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Clearance</p>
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
              <CardTitle className="text-lg uppercase font-black tracking-widest">Staff Notice</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs opacity-90 leading-relaxed font-bold">
                The institutional audit is scheduled for <strong>Next Monday</strong>. Please ensure all student clearance files are updated.
              </p>
              <Button variant="secondary" size="sm" className="w-full font-black uppercase text-[10px] tracking-widest h-10">Read Full Bulletin</Button>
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
            <CardTitle className="text-xl font-headline flex items-center gap-2 uppercase font-black tracking-tight">
              <HomeIcon className="h-5 w-5 text-primary" /> Wing Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="space-y-2">
               <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                 <span>Wing A (G+3)</span>
                 <span className="text-primary">82% Occupied</span>
               </div>
               <Progress value={82} className="h-2" />
             </div>
             <div className="space-y-2">
               <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                 <span>Wing B (G+2)</span>
                 <span className="text-primary">64% Occupied</span>
               </div>
               <Progress value={64} className="h-2" />
             </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl font-headline uppercase font-black tracking-tight">Recent Leaves</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {leaves.length > 0 ? leaves.slice(0, 4).map(l => (
                <div key={l.id} className="p-4 flex justify-between items-center">
                  <div className="space-y-1">
                    <p className="text-xs font-bold">{l.studentName}</p>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase">{l.type} • {l.fromDate}</p>
                  </div>
                  <Badge variant="outline" className="text-[9px] font-black uppercase border-none bg-slate-100">{l.status}</Badge>
                </div>
              )) : (
                <div className="p-8 text-center text-[10px] font-black uppercase text-muted-foreground tracking-widest italic">No recent leaves in registry.</div>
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
            <CardTitle className="text-xl font-headline flex items-center gap-2 uppercase font-black tracking-tight">
              <MapPin className="h-5 w-5 text-primary" /> Active Corridors
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             {['Route 1 (Vellore Local)', 'Route 2 (Ranipet)', 'Route 3 (Gudiyatham)'].map(route => (
               <div key={route} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border">
                 <div className="flex items-center gap-3">
                   <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Bus className="h-4 w-4" /></div>
                   <span className="text-xs font-black uppercase tracking-tight">{route}</span>
                 </div>
                 <Badge className="bg-green-100 text-green-700 border-none font-black text-[8px] uppercase tracking-widest">Active</Badge>
               </div>
             ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SuperAdminDashboard({ stats }: { stats: any }) {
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

        <StatCard label="Total Revenue" value={`₹${((stats?.totalRevenue || 0) / 1000).toFixed(1)}k`} icon={CreditCard} />
        <StatCard label="System Nodes" value={stats?.totalUsers || "0"} icon={Shield} />
        <StatCard label="Hostel Load" value={`${stats?.hostelOccupancy || "0"}%`} icon={HomeIcon} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-none shadow-sm group hover:shadow-md transition-shadow">
            <CardHeader className="pb-4 border-b">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                <FileCheck className="h-4 w-4" /> Admissions Hub
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
               <div className="flex justify-between items-center">
                 <span className="text-[10px] font-black uppercase text-muted-foreground">Total Applicants</span>
                 <span className="font-black">2,450</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[10px] font-black uppercase text-muted-foreground">Approval Rate</span>
                 <Badge className="bg-green-100 text-green-700 font-black border-none text-[8px]">78%</Badge>
               </div>
               <Button variant="outline" className="w-full text-[10px] font-black h-10 uppercase tracking-widest" asChild>
                 <Link href="/dashboard/applications">Manage Queue</Link>
               </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm group hover:shadow-md transition-shadow">
            <CardHeader className="pb-4 border-b">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                <TrendingUp className="h-4 w-4" /> Fleet Analytics
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
               <div className="flex justify-between items-center">
                 <span className="text-[10px] font-black uppercase text-muted-foreground">Active Routes</span>
                 <span className="font-black">12 Corridors</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[10px] font-black uppercase text-muted-foreground">Utilization</span>
                 <Badge className="bg-blue-100 text-blue-700 font-black border-none text-[8px]">92%</Badge>
               </div>
               <Button variant="outline" className="w-full text-[10px] font-black h-10 uppercase tracking-widest" asChild>
                 <Link href="/dashboard/transport-analytics">Fleet Intel</Link>
               </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm overflow-hidden bg-slate-900 text-white relative">
            <div className="absolute top-0 right-0 p-4 opacity-10"><Workflow className="h-16 w-16" /></div>
            <CardHeader>
              <CardTitle className="text-lg font-black uppercase tracking-tighter flex items-center gap-2">
                <Workflow className="h-5 w-5 text-primary" /> Governance Hub
              </CardTitle>
              <CardDescription className="text-[10px] text-white/50 font-bold uppercase">Root system configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="secondary" className="w-full justify-between font-black uppercase text-[10px] h-11" asChild>
                <Link href="/dashboard/users">
                  User Access Control <ChevronRight className="h-3 w-3" />
                </Link>
              </Button>
              <Button variant="secondary" className="w-full justify-between font-black uppercase text-[10px] h-11" asChild>
                <Link href="/dashboard/policy-designer">
                  Policy Logic Engine <ChevronRight className="h-3 w-3" />
                </Link>
              </Button>
              <Button variant="secondary" className="w-full justify-between font-black uppercase text-[10px] h-11" asChild>
                <Link href="/dashboard/reports">
                  System Audit Logs <ChevronRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
