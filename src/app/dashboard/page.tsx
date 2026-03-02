"use client"

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { FloatingChatbot } from '@/components/chatbot/floating-chatbot';
import { User } from '@/lib/types';
import { 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  CreditCard, 
  Home as HomeIcon, 
  Bus, 
  FileText, 
  GraduationCap, 
  ArrowRight, 
  IdCard,
  QrCode,
  ShieldCheck,
  Zap,
  Ticket,
  ClipboardList,
  Search,
  MessageSquare,
  FileCheck,
  Clock,
  ShieldAlert,
  BarChart3,
  Cpu,
  Network,
  Activity,
  Workflow,
  GanttChart,
  Scale,
  TrendingUp,
  Brain,
  ChevronRight,
  UtensilsCrossed,
  Wrench,
  DoorOpen,
  Loader2,
  Sparkles
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

export default function DashboardPage() {
  const [user, setUser] = React.useState<User | null>(null);
  const [stats, setStats] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const router = useRouter();
  const { toast } = useToast();

  React.useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        router.push('/login');
      }
    } catch (e) {
      console.error("Auth sync failed", e);
      router.push('/login');
    }

    const fetchStats = async () => {
      try {
        const response = await fetch('/api/dashboard/stats');
        const data = await response.json();
        setStats(data);
      } catch (e) {
        console.error("Failed to load dynamic stats");
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [router]);

  if (!user || isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center gap-2">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
        <span className="font-bold text-muted-foreground uppercase tracking-widest text-xs">Initializing Dynamic Workspace...</span>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-slate-900 print:hidden">
          <div>
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary mb-1">
              {user.role === 'Student' ? `Hi, ${user.name.split(' ')[0]}!` : `Welcome, ${user.name}`}
            </h1>
            <p className="text-muted-foreground font-medium">
              {user.role === 'Student' 
                ? `Campus Life • ${user.semester || 'Academic Year 2024-25'}` 
                : 'System status for UniNexus AI is optimal.'}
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
                  <div className="bg-white rounded-3xl shadow-2xl overflow-hidden relative">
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
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Pending Requests" value={stats?.pendingRequests || 0} icon={FileText} />
        <StatCard label="Active Students" value={stats?.totalStudents || 0} icon={Users} />
        <StatCard label="Verified Dues" value={`₹${((stats?.totalRevenue || 0) / 1000).toFixed(0)}K`} icon={CreditCard} />
        <StatCard label="SLA Violations" value="0" icon={CheckCircle2} />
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
                <h3 className="text-3xl font-black">{stats?.trustIndex || 0}%</h3>
              </div>
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <Progress value={stats?.trustIndex || 0} className="h-1 mt-4" />
          </CardContent>
        </Card>

        <StatCard label="Total Revenue" value={`₹${((stats?.totalRevenue || 0) / 100000).toFixed(2)}L`} icon={CreditCard} />
        <StatCard label="System Users" value={stats?.totalUsers || 0} icon={Users} />
        <StatCard label="Hostel Occupancy" value={`${stats?.hostelOccupancy || 0}%`} icon={HomeIcon} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-muted/10 border-b">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-xl flex items-center gap-2 font-headline">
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
                    <span className="text-xs font-bold">Policy Engine (Rule-as-Code)</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-between h-12 hover:bg-primary/5 transition-colors group" asChild>
                <Link href="/dashboard/workflow-designer">
                  <div className="flex items-center gap-3">
                    <Workflow className="h-4 w-4 text-primary" />
                    <span className="text-xs font-bold">No-Code Workflow Designer</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-between h-12 hover:bg-primary/5 transition-colors group" asChild>
                <Link href="/dashboard/users">
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="h-4 w-4 text-primary" />
                    <span className="text-xs font-bold">Role & Permission Matrix</span>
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
              <CardTitle className="text-xl flex items-center gap-2 font-headline">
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
                  <p className="text-xs font-bold">Service Bottleneck Alert</p>
                  <p className="text-[11px] text-muted-foreground">Predicting a 12% delay in Bonafide Certificate processing due to upcoming exams.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border">
                <Brain className="h-5 w-5 text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold">Risk Detection</p>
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
              <CardTitle className="text-xl flex items-center gap-2 font-headline">
                <Network className="h-5 w-5 text-primary" /> API Data Sync Status
              </CardTitle>
              <CardDescription>Live telemetry from dynamic JSON endpoints.</CardDescription>
            </div>
            <Badge className="bg-green-500 text-white animate-pulse">CONNECTED</Badge>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-slate-50 border">
              <p className="text-[10px] font-black uppercase text-muted-foreground mb-2">Endpoint Health</p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs"><span>/api/auth</span> <span className="text-green-600 font-bold">200 OK</span></div>
                <div className="flex justify-between text-xs"><span>/api/data/*</span> <span className="text-green-600 font-bold">200 OK</span></div>
                <div className="flex justify-between text-xs"><span>/api/dashboard</span> <span className="text-green-600 font-bold">200 OK</span></div>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border md:col-span-2">
              <p className="text-[10px] font-black uppercase text-muted-foreground mb-2">System Analytics</p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                All institutional entities are now served via abstraction layers. This configuration allows for zero-downtime migration to any production SQL/NoSQL backend by updating the server-side route handlers.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
