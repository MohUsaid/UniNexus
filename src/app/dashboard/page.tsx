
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
  TrendingUp,
  Loader2,
  Sparkles,
  ClipboardList,
  Clock,
  ShieldAlert,
  BadgeCheck,
  Bus,
  CalendarDays,
  FileCheck,
  Layers,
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
  const [isSuiteMode, setIsSuiteMode] = React.useState(false);
  const [capturedImage, setCapturedImage] = React.useState<string | null>(null);
  const router = useRouter();

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats?t=' + Date.now());
      if (!response.ok) throw new Error("API Node Error");
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch institutional stats");
    }
  };

  const fetchStudentProfile = async (id: string) => {
    try {
      const response = await fetch(`/api/data/students?id=${id}&t=${Date.now()}`);
      if (!response.ok) throw new Error("API Node Error");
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
          const pref = localStorage.getItem(`suite_mode_${parsedUser.id}`);
          setIsSuiteMode(pref === 'true');
          const img = localStorage.getItem(`captured_photo_${parsedUser.id}`);
          if (img) setCapturedImage(img);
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
      <div className="h-screen w-full flex items-center justify-center gap-2 bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary opacity-20" />
        <span className="font-black text-muted-foreground uppercase tracking-[0.3em] text-[10px]">Initializing System Node...</span>
      </div>
    );
  }

  const firstName = user.name ? user.name.split(' ')[0] : 'User';
  const roleTitle = user.role === 'Student' 
    ? `Hi, ${firstName}!` 
    : `${user.role || 'User'} Command Hub`;

  return (
    <DashboardLayout>
      <div className="space-y-10 animate-in fade-in duration-700 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-slate-900 print:hidden">
          <div className="space-y-1">
            <h1 className="text-6xl font-black tracking-tighter text-primary uppercase leading-[0.9] mb-2">
              {roleTitle}
            </h1>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-primary/20 bg-primary/10 text-primary font-black text-[10px] px-4 py-1.5 tracking-[0.2em] rounded-xl shadow-inner">
                {user.role === 'Student' ? 'ACADEMIC PULSE' : 'OPERATIONAL SURVEILLANCE'}
              </Badge>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
                <p className="text-muted-foreground font-black text-[10px] tracking-widest uppercase opacity-60">
                  {user.role === 'Student' 
                    ? `Session 2024-25 • Node VLR` 
                    : `Identity: ${user.name} • Institutional Reconciled`}
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={() => window.print()} className="font-black text-[10px] uppercase h-12 px-8 rounded-2xl border-2 hover:bg-slate-50 shadow-sm transition-all active:scale-95">
              <FileText className="mr-2 h-4 w-4" /> Export Audit
            </Button>
            {user.role === 'Student' && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" className="shadow-2xl shadow-primary/30 font-black text-[10px] uppercase tracking-widest h-12 px-10 rounded-2xl bg-primary hover:scale-105 active:scale-95 transition-all text-white">
                    <IdCard className="mr-2 h-4 w-4" /> Digital Identity
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden border-none bg-transparent">
                  <DialogHeader className="sr-only">
                    <DialogTitle>Digital Student Identity Node</DialogTitle>
                    <DialogDescription>Institutional identity verification token.</DialogDescription>
                  </DialogHeader>
                  <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden relative border-none border-white/20 border-2">
                    <div className="bg-primary p-10 text-white flex justify-between items-start relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-10"><GraduationCap className="h-40 w-40 -mr-10 -mt-10" /></div>
                      <div className="relative z-10 flex flex-col gap-1">
                        <div className="flex items-center gap-3">
                          <GraduationCap className="h-8 w-8" />
                          <span className="font-black text-2xl tracking-tighter uppercase">UniNexus AI</span>
                        </div>
                        <span className="text-[9px] font-black tracking-[0.4em] opacity-70">SESSION NODE 2024-25</span>
                      </div>
                      <Badge variant="outline" className="border-white/30 text-white bg-white/10 font-black text-[9px] px-4 py-1 tracking-widest uppercase">ID NODE</Badge>
                    </div>
                    <div className="p-12 text-center space-y-8">
                      <div className="relative inline-block">
                        <div className="relative overflow-hidden rounded-[3rem]">
                          <Avatar className="h-48 w-48 mx-auto border-[10px] border-white shadow-2xl bg-white relative z-10 rounded-[3rem] overflow-hidden">
                            <AvatarImage src={capturedImage || `https://picsum.photos/seed/${user.id}/400/400`} />
                            <AvatarFallback className="text-6xl font-black">{user.name ? user.name.charAt(0) : 'S'}</AvatarFallback>
                            
                            {isSuiteMode && (
                              <div className="absolute inset-0 z-20 pointer-events-none flex items-end">
                                <svg viewBox="0 0 400 400" className="w-full h-full text-slate-900 drop-shadow-2xl">
                                  <path d="M50 400 Q 50 320, 100 280 L 300 280 Q 350 320, 350 400 Z" fill="currentColor" />
                                  <path d="M160 280 L 200 320 L 240 280 Z" fill="white" />
                                  <path d="M190 320 L 210 320 L 215 380 L 200 400 L 185 380 Z" fill="#2277CC" />
                                  <path d="M190 315 L 210 315 L 215 335 L 185 335 Z" fill="#1a3a5f" />
                                </svg>
                              </div>
                            )}
                          </Avatar>
                        </div>
                        <div className="absolute inset-0 bg-primary/20 rounded-[3rem] blur-3xl" />
                      </div>
                      <div className="space-y-2">
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase leading-none">{user.name}</h2>
                        <p className="text-primary font-black text-[11px] tracking-[0.3em] uppercase">{user.course || 'Institutional Student Node'}</p>
                      </div>
                      <div className="flex flex-col items-center justify-center p-10 bg-slate-50 rounded-[2.5rem] border-2 border-slate-100 shadow-inner group transition-all hover:bg-white hover:border-primary/30">
                        <QrCode className="h-32 w-32 text-primary opacity-80 group-hover:opacity-100 transition-opacity" />
                        <p className="mt-6 font-mono text-[11px] font-black text-muted-foreground uppercase tracking-widest">AUTH KEY: {user.id}</p>
                      </div>
                      <div className="flex items-center justify-center gap-3 text-[10px] font-black text-green-600 bg-green-50 py-4 rounded-3xl px-8 uppercase tracking-[0.2em] border-2 border-green-100 shadow-sm">
                        <ShieldCheck className="h-5 w-5" /> RECONCILED IDENTITY NODE
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {user.role === 'Student' && <StudentDashboard user={user} studentProfile={studentProfile} capturedImage={capturedImage} />}
        {(user.role === 'Office Staff') && <StaffDashboard stats={stats} />}
        {user.role === 'Hostel Admin' && <HostelAdminDashboard stats={stats} />}
        {user.role === 'Transport Admin' && <TransportAdminDashboard stats={stats} />}
        {user.role === 'Super Admin' && <SuperAdminDashboard stats={stats} />}

        <FloatingChatbot />
      </div>
    </DashboardLayout>
  );
}

function StudentDashboard({ user, studentProfile, capturedImage }: { user: User, studentProfile: any, capturedImage: string | null }) {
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
      if (attendance < 75) message = "CRITICAL: Attendance below threshold node (75%). Institutional academic risk detected. Immediate physical presence required.";
      else if (gpa > 3.5) message = "EXCELLENT: Maintaining Dean's List eligibility node. Performance parameters are within optimal range. Continue current learning pathway.";
      else message = "OPTIMAL: Current trajectory node leads to steady GPA growth. Focus on upcoming project submission nodes for 0.2 boost.";

      toast({
        title: "Neural Analysis Reconciled",
        description: message,
      });
    }, 1500);
  };

  const pendingRequests = requests.filter(r => r.status === 'Under Review').length;
  const services = user.services || studentProfile?.services || { hostel: false, transport: false };

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard label="Live Attendance" value={`${studentProfile?.attendance || 0}%`} icon={CheckCircle2} description="Consistent Node Presence" className="bg-white border-b-8 border-b-primary shadow-2xl rounded-[2rem]" />
        <StatCard label="Academic CGPA" value={studentProfile?.cgpa || 0} icon={GraduationCap} description="Current GPA Parameter" className="bg-white border-b-8 border-b-blue-500 shadow-2xl rounded-[2rem]" />
        
        {services.hostel ? (
          <StatCard label="Hostel Status" value="Resident" icon={HomeIcon} description="Wing A Reconciled" className="bg-white border-b-8 border-b-amber-500 shadow-2xl rounded-[2rem]" />
        ) : services.transport ? (
          <StatCard label="Fleet Status" value="Active" icon={Bus} description="Route 07 Assigned" className="bg-white border-b-8 border-b-green-500 shadow-2xl rounded-[2rem]" />
        ) : (
          <StatCard label="Service Queue" value={String(pendingRequests).padStart(2, '0')} icon={FileText} description="Pending Service Nodes" className="bg-white border-b-8 border-b-amber-500 shadow-2xl rounded-[2rem]" />
        )}

        <StatCard label="Registry Status" value={studentProfile?.status || "Active"} icon={BadgeCheck} description="Institutional Sync Confirmed" className="bg-primary text-white border-none shadow-[0_25px_50px_-12px_rgba(34,119,204,0.4)] rounded-[2rem]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <Card className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden relative group transition-all hover:shadow-primary/10">
          <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700"><Brain className="h-48 w-48" /></div>
          <CardHeader className="p-10 pb-6">
            <CardTitle className="text-3xl flex items-center gap-4 font-black uppercase tracking-tight text-slate-900">
              <Sparkles className="h-8 w-8 text-primary animate-pulse" /> Neural Insight Node
            </CardTitle>
            <CardDescription className="text-[11px] font-black uppercase tracking-[0.3em] opacity-60">Personalized Institutional AI Analysis</CardDescription>
          </CardHeader>
          <CardContent className="px-10 pb-10 space-y-10">
            <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-primary/5 via-transparent to-blue-50/50 border-2 border-primary/5 relative overflow-hidden shadow-inner">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary shadow-[0_0_15px_hsl(var(--primary))]" />
              <p className="text-lg font-bold text-slate-800 leading-relaxed italic tracking-tight">
                "Your academic node is currently processing at <span className="text-primary">{(studentProfile?.cgpa * 20 || 0).toFixed(1)}%</span> efficiency. Statistical data suggests maintaining this will result in an optimized graduation node."
              </p>
            </div>
            <div className="flex items-center justify-between p-6 rounded-3xl bg-slate-50 border-2 border-slate-100 group transition-all hover:bg-white hover:border-primary/30 hover:shadow-2xl">
              <div className="flex items-center gap-5">
                <div className="h-16 w-16 rounded-[1.5rem] bg-primary/10 flex items-center justify-center text-primary shadow-inner group-hover:scale-110 transition-transform">
                  {isAnalyzing ? <Loader2 className="h-8 w-8 animate-spin" /> : <Brain className="h-8 w-8" />}
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary">Neural Pathway</span>
                  <span className="text-sm text-slate-500 font-bold uppercase tracking-widest">Perform Audit Node</span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="lg" 
                className="font-black text-[11px] uppercase tracking-widest h-12 px-8 rounded-2xl hover:bg-primary/5 border-2 border-transparent hover:border-primary/10"
                onClick={handleAnalyze}
                disabled={isAnalyzing}
              >
                {isAnalyzing ? "Processing..." : "Execute Audit"} <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden transition-all hover:shadow-primary/5">
          <CardHeader className="p-10 pb-6 border-b-2 border-slate-50 bg-slate-50/30">
            <CardTitle className="text-3xl flex items-center gap-4 font-black uppercase tracking-tight text-slate-900">
              <Activity className="h-8 w-8 text-primary" /> Service Data Stream
            </CardTitle>
            <CardDescription className="text-[11px] font-black uppercase tracking-[0.3em] opacity-60">Real-time status surveillance</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y-2 divide-slate-50">
              {requests.length > 0 ? requests.slice(0, 4).map((req) => (
                <div key={req.id} className="p-8 flex justify-between items-center hover:bg-slate-50/80 transition-all group">
                  <div className="space-y-2">
                    <p className="text-base font-black text-slate-800 uppercase tracking-tight group-hover:text-primary transition-colors">{req.type}</p>
                    <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-black uppercase tracking-widest">
                      <Clock className="h-4 w-4 text-primary opacity-50" /> {req.timestamp ? new Date(req.timestamp).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                  <Badge className={cn(
                    "px-6 py-2.5 border-none text-[10px] font-black uppercase tracking-[0.2em] shadow-xl",
                    req.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  )}>
                    {req.status}
                  </Badge>
                </div>
              )) : (
                <div className="p-24 text-center space-y-6">
                  <Activity className="h-16 w-16 text-slate-100 mx-auto" />
                  <p className="text-[11px] font-black uppercase text-muted-foreground tracking-[0.3em] italic opacity-40">
                    No active service nodes detected in session.
                  </p>
                </div>
              )}
            </div>
            {requests.length > 0 && (
              <Button variant="ghost" className="w-full text-[11px] font-black uppercase tracking-[0.3em] h-20 bg-slate-50/50 border-t-2 border-slate-50 hover:bg-primary/5 hover:text-primary transition-all rounded-none" asChild>
                <Link href="/dashboard/services">Access Full Archive Node <ChevronRight className="ml-3 h-4 w-4" /></Link>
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
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard label="Service Queue" value={stats?.pendingRequests || "0"} icon={FileText} className="bg-white border-b-8 border-b-primary shadow-2xl rounded-[2rem]" />
        <StatCard label="Verified Students" value={stats?.totalStudents || "0"} icon={Users} className="bg-white border-b-8 border-b-blue-500 shadow-2xl rounded-[2rem]" />
        <StatCard label="Collected Node" value={`₹${((stats?.totalRevenue || 0) / 1000).toFixed(1)}k`} icon={CreditCard} className="bg-white border-b-8 border-b-green-500 shadow-2xl rounded-[2rem]" />
        <StatCard label="Open Task Nodes" value="08" icon={ClipboardList} className="bg-white border-b-8 border-b-amber-500 shadow-2xl rounded-[2rem]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
             <CardHeader className="bg-slate-50/50 border-b-2 border-slate-100 p-10 flex flex-row justify-between items-center">
               <div>
                 <CardTitle className="text-2xl flex items-center gap-4 font-black uppercase tracking-tight text-slate-900">
                   <Activity className="h-8 w-8 text-primary" /> Operational Surveillance
                 </CardTitle>
                 <CardDescription className="text-[11px] font-black uppercase tracking-[0.3em] opacity-60">Daily administrative performance parameters.</CardDescription>
               </div>
               <Badge className="bg-green-500 text-white shadow-[0_0_15px_#22c55e] border-none uppercase text-[10px] font-black tracking-widest px-5 py-2 rounded-xl">ACTIVE SESSION</Badge>
             </CardHeader>
             <CardContent className="p-10 space-y-10">
               <div className="space-y-8">
                 <div className="space-y-3">
                   <div className="flex justify-between text-[11px] font-black uppercase tracking-[0.2em] text-slate-600">
                     <span>Clearance Efficiency</span>
                     <span className="text-primary">84% Optimal</span>
                   </div>
                   <Progress value={84} className="h-3 rounded-full bg-slate-100" />
                 </div>
                 <div className="space-y-3">
                   <div className="flex justify-between text-[11px] font-black uppercase tracking-[0.2em] text-slate-600">
                     <span>Task Completion SLA</span>
                     <span className="text-blue-600">92% Reconciled</span>
                   </div>
                   <Progress value={92} className="h-3 rounded-full bg-slate-100" />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                   <div className="p-8 rounded-[2rem] border-2 border-slate-50 bg-slate-50/50 flex items-center gap-6 shadow-inner transition-all hover:bg-white hover:border-primary/20 hover:shadow-2xl">
                      <div className="h-16 w-16 rounded-3xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-inner"><Clock className="h-8 w-8" /></div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.3em] mb-1">Response Node</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tighter">2.4h AVG</p>
                      </div>
                   </div>
                   <div className="p-8 rounded-[2rem] border-2 border-slate-50 bg-slate-50/50 flex items-center gap-6 shadow-inner transition-all hover:bg-white hover:border-green/20 hover:shadow-2xl">
                      <div className="h-16 w-16 rounded-3xl bg-green-100 flex items-center justify-center text-green-600 shadow-inner"><CheckCircle2 className="h-8 w-8" /></div>
                      <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.3em] mb-1">Clearance Node</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tighter">128 REQ</p>
                      </div>
                   </div>
                 </div>
               </div>
             </CardContent>
          </Card>
        </div>

        <div className="space-y-10">
          <Card className="border-none shadow-[0_35px_60px_-15px_rgba(34,119,204,0.3)] bg-primary text-white rounded-[3rem] overflow-hidden relative group hover:scale-[1.02] transition-all">
            <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:scale-110 transition-transform duration-700"><Zap className="h-32 w-32" /></div>
            <CardHeader className="p-10 pb-6">
              <CardTitle className="text-2xl uppercase font-black tracking-[0.2em] flex items-center gap-3">
                <ShieldAlert className="h-6 w-6" /> Staff Notice
              </CardTitle>
            </CardHeader>
            <CardContent className="px-10 pb-10 space-y-8">
              <p className="text-sm opacity-90 leading-relaxed font-bold italic">
                "The institutional audit node is scheduled for <strong>Next Monday</strong>. Ensure all student clearance parameters are correctly reconciled in the registry."
              </p>
              <Button variant="secondary" size="lg" className="w-full font-black uppercase text-[11px] tracking-[0.3em] h-14 rounded-2xl bg-white text-primary border-none shadow-2xl hover:bg-slate-50 transition-all">
                Read Full Bulletin Node
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl bg-white rounded-[3rem] p-10 space-y-8">
             <div className="flex justify-between items-center">
                <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">System Integrity</h3>
                <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
             </div>
             <div className="space-y-4">
                <div className="flex justify-between items-center p-6 rounded-2xl bg-slate-50 border-2 border-slate-100 shadow-inner group hover:bg-white hover:border-primary/20 transition-all">
                   <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Auth Sync</span>
                   <Badge className="bg-green-100 text-green-700 border-none px-4 py-1.5 text-[9px] font-black uppercase rounded-lg">Active</Badge>
                </div>
                <div className="flex justify-between items-center p-6 rounded-2xl bg-slate-50 border-2 border-slate-100 shadow-inner group hover:bg-white hover:border-primary/20 transition-all">
                   <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">DB Integrity</span>
                   <Badge className="bg-blue-100 text-blue-700 border-none px-4 py-1.5 text-[9px] font-black uppercase rounded-lg">Stable</Badge>
                </div>
             </div>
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
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard label="Hostel Load" value={`${stats?.hostelOccupancy || "0"}%`} icon={HomeIcon} className="bg-white border-b-8 border-b-primary shadow-2xl rounded-[2rem]" />
        <StatCard label="Pending Leaves" value={String(pendingLeaves).padStart(2, '0')} icon={CalendarDays} className="bg-white border-b-8 border-b-blue-500 shadow-2xl rounded-[2rem]" />
        <StatCard label="Active Issues" value={String(openIssues).padStart(2, '0')} icon={ShieldAlert} className="bg-white border-b-8 border-b-destructive shadow-2xl rounded-[2rem]" />
        <StatCard label="Growth Index" value="94%" icon={TrendingUp} className="bg-white border-b-8 border-b-green-500 shadow-2xl rounded-[2rem]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <Card className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden">
          <CardHeader className="p-10 pb-6 bg-slate-50/50 border-b-2 border-slate-100">
            <CardTitle className="text-2xl font-black flex items-center gap-4 uppercase tracking-tight text-slate-900">
              <HomeIcon className="h-8 w-8 text-primary" /> Wing Load Surveillance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-10 space-y-10">
             <div className="space-y-4">
               <div className="flex justify-between text-[11px] font-black uppercase tracking-[0.2em] text-slate-600">
                 <span>Wing A (G+3 Node)</span>
                 <span className="text-primary">82% Occupied</span>
               </div>
               <Progress value={82} className="h-3 rounded-full bg-slate-100" />
             </div>
             <div className="space-y-4">
               <div className="flex justify-between text-[11px] font-black uppercase tracking-[0.2em] text-slate-600">
                 <span>Wing B (G+2 Node)</span>
                 <span className="text-blue-600">64% Occupied</span>
               </div>
               <Progress value={64} className="h-3 rounded-full bg-slate-100" />
             </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden">
          <CardHeader className="p-10 pb-6 bg-slate-50/50 border-b-2 border-slate-100">
            <CardTitle className="text-2xl font-black uppercase tracking-tight text-slate-900">Recent Leave Nodes</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y-2 divide-slate-50">
              {leaves.length > 0 ? leaves.slice(0, 4).map(l => (
                <div key={l.id} className="p-8 flex justify-between items-center hover:bg-slate-50/50 transition-all group">
                  <div className="space-y-2">
                    <p className="text-base font-black text-slate-800 uppercase tracking-tight group-hover:text-primary transition-colors">{l.studentName}</p>
                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{l.type} • {l.fromDate}</p>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-black uppercase tracking-[0.2em] border-none bg-primary/5 text-primary px-5 py-2 rounded-xl">{l.status}</Badge>
                </div>
              )) : (
                <div className="p-24 text-center text-[11px] font-black uppercase text-muted-foreground tracking-[0.3em] italic opacity-40">No recent leave nodes in registry.</div>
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
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard label="Fleet Size" value="12 Nodes" icon={Bus} className="bg-white border-b-8 border-b-primary shadow-2xl rounded-[2rem]" />
        <StatCard label="Daily Riders" value="480+" icon={Users} className="bg-white border-b-8 border-b-blue-500 shadow-2xl rounded-[2rem]" />
        <StatCard label="Efficiency" value="98%" icon={TrendingUp} className="bg-white border-b-8 border-b-green-500 shadow-2xl rounded-[2rem]" />
        <StatCard label="On-Time Node" value="92%" icon={Clock} className="bg-white border-b-8 border-b-amber-500 shadow-2xl rounded-[2rem]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <Card className="border-none shadow-2xl rounded-[3rem] bg-white overflow-hidden">
          <CardHeader className="p-10 pb-6 bg-slate-50/50 border-b-2 border-slate-100">
            <CardTitle className="text-2xl flex items-center gap-4 font-black uppercase tracking-tight text-slate-900">
              <MapPin className="h-8 w-8 text-primary" /> Active Corridor Intel
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
             {['Route 1 (Vellore Node)', 'Route 2 (Ranipet Node)', 'Route 3 (Gudiyatham Node)'].map(route => (
               <div key={route} className="flex items-center justify-between p-6 rounded-3xl bg-slate-50 border-2 border-slate-100 shadow-inner group hover:bg-white hover:border-primary/20 transition-all">
                 <div className="flex items-center gap-5">
                   <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner group-hover:scale-110 transition-transform"><Bus className="h-7 w-7" /></div>
                   <span className="text-sm font-black uppercase tracking-tight text-slate-800">{route}</span>
                 </div>
                 <Badge className="bg-green-100 text-green-700 border-none font-black text-[9px] uppercase tracking-widest px-5 py-2 rounded-xl">SYNCED</Badge>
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
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <Card className="border-none shadow-[0_25px_50px_-12px_rgba(34,119,204,0.3)] bg-primary/10 border-l-8 border-primary rounded-[2rem] overflow-hidden">
          <CardContent className="p-8">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <p className="text-[11px] font-black uppercase text-primary tracking-[0.2em]">Institutional Trust Index</p>
                <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{stats?.trustIndex || 88}%</h3>
              </div>
              <Brain className="h-8 w-8 text-primary animate-pulse" />
            </div>
            <Progress value={stats?.trustIndex || 88} className="h-2 mt-6 bg-primary/10" />
          </CardContent>
        </Card>

        <StatCard label="Total Revenue" value={`₹${((stats?.totalRevenue || 0) / 1000).toFixed(1)}k`} icon={CreditCard} className="bg-white shadow-2xl rounded-[2rem]" />
        <StatCard label="Registry Nodes" value={stats?.totalUsers || "0"} icon={Shield} className="bg-white shadow-2xl rounded-[2rem]" />
        <StatCard label="Institutional Load" value={`${stats?.hostelOccupancy || "0"}%`} icon={Layers} className="bg-white shadow-2xl rounded-[2rem]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
          <Card className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden group hover:shadow-primary/5 transition-all">
            <CardHeader className="p-10 pb-6 border-b-2 border-slate-50 bg-slate-50/30">
              <CardTitle className="text-lg font-black uppercase tracking-[0.2em] text-primary flex items-center gap-3">
                <FileCheck className="h-6 w-6" /> Admissions Node
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-6">
               <div className="flex justify-between items-center">
                 <span className="text-[11px] font-black uppercase text-muted-foreground tracking-widest">Total Applicants</span>
                 <span className="text-xl font-black text-slate-900">2,450</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[11px] font-black uppercase text-muted-foreground tracking-widest">Approval Node Rate</span>
                 <Badge className="bg-green-100 text-green-700 font-black border-none text-[10px] px-4 py-1.5 rounded-xl">78% Sync</Badge>
               </div>
               <Button variant="outline" className="w-full text-[11px] font-black h-14 uppercase tracking-[0.2em] rounded-2xl border-2 hover:bg-primary hover:text-white transition-all shadow-sm" asChild>
                 <Link href="/dashboard/applications">Manage Global Queue</Link>
               </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden group hover:shadow-blue/5 transition-all">
            <CardHeader className="p-10 pb-6 border-b-2 border-slate-50 bg-slate-50/30">
              <CardTitle className="text-lg font-black uppercase tracking-[0.2em] text-primary flex items-center gap-3">
                <TrendingUp className="h-6 w-6" /> Fleet Intelligence
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 space-y-6">
               <div className="flex justify-between items-center">
                 <span className="text-[11px] font-black uppercase text-muted-foreground tracking-widest">Active Fleet Nodes</span>
                 <span className="text-xl font-black text-slate-900">12 Corridors</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[11px] font-black uppercase text-muted-foreground tracking-widest">Utilization Index</span>
                 <Badge className="bg-blue-100 text-blue-700 font-black border-none text-[10px] px-4 py-1.5 rounded-xl">92% Optimal</Badge>
               </div>
               <Button variant="outline" className="w-full text-[11px] font-black h-14 uppercase tracking-[0.2em] rounded-2xl border-2 hover:bg-blue-600 hover:text-white transition-all shadow-sm" asChild>
                 <Link href="/dashboard/transport-analytics">Access Fleet Intel</Link>
               </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-10">
          <Card className="border-none shadow-2xl overflow-hidden bg-slate-900 text-white rounded-[3rem] relative group">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform duration-700"><Workflow className="h-32 w-32" /></div>
            <CardHeader className="p-10 pb-6">
              <CardTitle className="text-2xl font-black uppercase tracking-widest flex items-center gap-4">
                <Workflow className="h-8 w-8 text-primary" /> Governance Hub
              </CardTitle>
              <CardDescription className="text-[10px] text-white/40 font-black uppercase tracking-[0.3em]">Root system configuration nodes</CardDescription>
            </CardHeader>
            <CardContent className="px-10 pb-10 space-y-4">
              <Button variant="secondary" className="w-full justify-between font-black uppercase text-[11px] h-14 px-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-primary transition-all group/btn" asChild>
                <Link href="/dashboard/users">
                  Access Governance <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-2 transition-transform" />
                </Link>
              </Button>
              <Button variant="secondary" className="w-full justify-between font-black uppercase text-[11px] h-14 px-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-primary transition-all group/btn" asChild>
                <Link href="/dashboard/policy-designer">
                  Policy Logic Engine <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-2 transition-transform" />
                </Link>
              </Button>
              <Button variant="secondary" className="w-full justify-between font-black uppercase text-[11px] h-14 px-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-primary transition-all group/btn" asChild>
                <Link href="/dashboard/reports">
                  Institutional Audit <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-2 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
