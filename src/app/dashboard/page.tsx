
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
  Printer,
  Zap,
  BellRing,
  Calendar,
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
  GanttChartSquare,
  Scale,
  TrendingUp,
  BrainCircuit,
  ChevronRight,
  UtensilsCrossed,
  Wrench,
  DoorOpen
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { studentSpecificData, mockUsers } from '@/lib/mock-data';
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
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useFirestore, useCollection } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Progress } from '@/components/ui/progress';

export default function DashboardPage() {
  const [user, setUser] = React.useState<User | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      const fullUser = mockUsers.find(u => u.id === parsed.id) || parsed;
      setUser(fullUser);
    }
  }, []);

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-slate-900">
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
            <Button variant="outline" size="sm" onClick={() => window.print()}><FileText className="mr-2 h-4 w-4" /> Campus Report</Button>
            {user.role === 'Student' && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" className="shadow-lg shadow-primary/20">
                    <IdCard className="mr-2 h-4 w-4" /> Digital ID
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] p-0 overflow-hidden border-none bg-transparent">
                  <DialogHeader className="sr-only">
                    <DialogTitle>Student Virtual ID</DialogTitle>
                    <DialogDescription>Your official UniNexus Digital Identity card and scannable verification code.</DialogDescription>
                  </DialogHeader>
                  <div className="bg-white rounded-3xl shadow-2xl overflow-hidden relative group">
                    <div className="bg-primary p-6 text-white flex justify-between items-center relative overflow-hidden">
                      <div className="absolute -right-10 -top-10 bg-white/10 w-40 h-40 rounded-full blur-2xl" />
                      <div className="relative z-10 flex items-center gap-2">
                        <GraduationCap className="h-6 w-6" />
                        <span className="font-black text-lg tracking-tight uppercase">UniNexus AI</span>
                      </div>
                      <Badge variant="outline" className="border-white/30 text-white bg-white/10">STUDENT ID</Badge>
                    </div>

                    <div className="p-8 text-center space-y-6">
                      <Avatar className="h-32 w-32 mx-auto border-4 border-primary/10 shadow-xl ring-8 ring-primary/5">
                        <AvatarImage src={`https://picsum.photos/seed/${user.id}/200/200`} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>

                      <div className="space-y-1">
                        <h2 className="text-2xl font-black text-foreground">{user.name}</h2>
                        <p className="text-primary font-bold text-sm tracking-wide uppercase">{user.course}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-dashed">
                        <div className="text-left">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold">Student ID</p>
                          <p className="text-sm font-mono font-bold">{user.id}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold">Valid Thru</p>
                          <p className="text-sm font-mono font-bold">JUL 2026</p>
                        </div>
                      </div>

                      <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border-2 border-slate-100 relative group">
                        <QrCode className="h-24 w-24 text-primary opacity-80" />
                        <div className="absolute inset-0 flex items-center justify-center bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
                          <p className="text-[10px] font-bold text-primary uppercase">Scan to Verify</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-green-600 bg-green-50 py-2 rounded-full px-4">
                        <ShieldCheck className="h-3 w-3" /> VERIFIED DIGITAL IDENTITY
                      </div>
                    </div>

                    <div className="bg-slate-900 p-4 text-center">
                      <Button variant="ghost" className="text-white hover:text-white hover:bg-white/10 w-full text-xs font-bold uppercase tracking-widest h-auto py-2" onClick={() => window.print()}>
                        <Printer className="mr-2 h-3 w-3" /> Print ID
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {user.role === 'Student' && <StudentDashboard user={user} />}
        {user.role === 'Office Staff' && <StaffDashboard />}
        {user.role === 'Hostel Admin' && <HostelDashboard />}
        {user.role === 'Transport Admin' && <TransportDashboard />}
        {user.role === 'Super Admin' && <AdminDashboard />}

        <FloatingChatbot />
      </div>
    </DashboardLayout>
  );
}

function StudentDashboard({ user }: { user: User }) {
  const { toast } = useToast();
  const studentData = studentSpecificData[user.id] || { hostel: null, transport: null };

  const handleQuickAction = (action: string) => {
    toast({
      title: action,
      description: `Opening ${action} portal...`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Active Requests" value="02" description="In progress" icon={FileText} className="bg-primary/5 border-primary/20" />
        <StatCard label="Grievances" value="01" description="Status: Resolved" icon={AlertCircle} />
        
        {studentData.hostel && (
          <StatCard 
            label="Hostel Allocation" 
            value={studentData.hostel.room} 
            description={studentData.hostel.building} 
            icon={HomeIcon} 
          />
        )}

        {studentData.transport && (
          <StatCard 
            label="Transport Stop" 
            value={studentData.transport.bus} 
            description={studentData.transport.route} 
            icon={Bus} 
          />
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-auto flex-col py-6 gap-3 border-dashed hover:border-primary hover:bg-primary/5">
              <Calendar className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold uppercase">Time Table</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Weekly Academic Schedule</DialogTitle>
              <DialogDescription>Your personalized class timings and venues for Semester 5.</DialogDescription>
            </DialogHeader>
            <div className="border rounded-xl overflow-hidden mt-4">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-bold">Time</TableHead>
                    <TableHead className="font-bold">Monday</TableHead>
                    <TableHead className="font-bold">Tuesday</TableHead>
                    <TableHead className="font-bold">Wednesday</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-mono text-xs">09:00 - 10:30</TableCell>
                    <TableCell className="text-xs font-medium">Data Structures (LT-1)</TableCell>
                    <TableCell className="text-xs font-medium">OS Lab (CL-3)</TableCell>
                    <TableCell className="text-xs font-medium">Networking (LT-2)</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-mono text-xs">11:00 - 12:30</TableCell>
                    <TableCell className="text-xs font-medium">Mathematics IV (LT-1)</TableCell>
                    <TableCell className="text-xs font-medium">Data Structures (LT-1)</TableCell>
                    <TableCell className="text-xs font-medium">Soft Skills (Audi)</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-auto flex-col py-6 gap-3 border-dashed hover:border-primary hover:bg-primary/5">
              <ClipboardList className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold uppercase">Docs Portal</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Documents Verification</DialogTitle>
              <DialogDescription>Upload and track your mandatory campus documents.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
               {['ID Proof (Aadhar)', 'Address Proof', 'Health Insurance'].map((doc) => (
                 <div key={doc} className="flex items-center justify-between p-3 border rounded-xl bg-slate-50/50">
                   <div className="flex items-center gap-3">
                     <FileText className="h-4 w-4 text-muted-foreground" />
                     <span className="text-sm font-medium">{doc}</span>
                   </div>
                   <Badge className="bg-green-100 text-green-700">Verified</Badge>
                 </div>
               ))}
            </div>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-auto flex-col py-6 gap-3 border-dashed hover:border-primary hover:bg-primary/5">
              <Ticket className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold uppercase">Hall Ticket</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md p-0 overflow-hidden border-none shadow-2xl">
            <DialogHeader className="sr-only">
              <DialogTitle>Exam Admit Card</DialogTitle>
              <DialogDescription>Your personalized sessional exam hall ticket with venue details.</DialogDescription>
            </DialogHeader>
            <div className="bg-primary p-6 text-white text-center">
               <GraduationCap className="h-10 w-10 mx-auto mb-2" />
               <h3 className="text-lg font-black tracking-tight uppercase">Exam Admit Card</h3>
               <p className="text-[10px] opacity-70">Sessional Examination • Sept 2024</p>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex justify-between border-b pb-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-muted-foreground">Candidate</p>
                  <p className="font-bold">{user.name}</p>
                  <p className="text-xs">{user.id}</p>
                </div>
                <div className="text-right space-y-1">
                  <QrCode className="h-12 w-12 text-slate-800" />
                  <p className="text-[8px] font-bold">SECURE ID</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase text-muted-foreground">Exam Venue</p>
                <p className="text-sm font-bold">Block C, Room 204 • Ground Floor</p>
              </div>
              <Button className="w-full" variant="outline" size="sm" onClick={() => window.print()}>
                <Printer className="mr-2 h-4 w-4" /> Download PDF
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-auto flex-col py-6 gap-3 border-dashed hover:border-primary hover:bg-primary/5">
              <MessageSquare className="h-6 w-6 text-primary" />
              <span className="text-xs font-bold uppercase">Helpdesk</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>UniNexus Helpdesk</DialogTitle>
              <DialogDescription>Direct communication with campus administration.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Button variant="secondary" className="justify-start h-12 text-xs font-bold" onClick={() => handleQuickAction('Fee Support')}>Accounts Query</Button>
              <Button variant="secondary" className="justify-start h-12 text-xs font-bold" onClick={() => handleQuickAction('IT Support')}>IT Helpdesk</Button>
              <Button variant="secondary" className="justify-start h-12 text-xs font-bold" onClick={() => handleQuickAction('Hostel Support')}>Warden Office</Button>
              <Button variant="secondary" className="justify-start h-12 text-xs font-bold" onClick={() => handleQuickAction('Library Support')}>Library Desk</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="pb-4 bg-muted/20">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" /> Active Campus Services
                </CardTitle>
                <CardDescription>Track your submitted documents and requests.</CardDescription>
              </div>
              <Link href="/dashboard/services">
                <Button variant="ghost" size="sm">View All <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y">
               {[
                 { title: 'Bonafide Certificate', status: 'Approved', id: 'REQ-001', color: 'text-green-600 bg-green-50' },
                 { title: 'ID Card Reissue', status: 'Under Review', id: 'REQ-002', color: 'text-amber-600 bg-amber-50' },
               ].map((req) => (
                 <div key={req.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                   <div className="flex items-center gap-4">
                     <div className="p-2 rounded-lg bg-slate-100">
                       <FileText className="h-5 w-5 text-slate-500" />
                     </div>
                     <div>
                       <p className="text-sm font-bold">{req.title}</p>
                       <p className="text-[10px] font-mono text-muted-foreground">{req.id}</p>
                     </div>
                   </div>
                   <Badge variant="outline" className={cn("border-none px-3 font-bold", req.color)}>{req.status}</Badge>
                 </div>
               ))}
             </div>
          </CardContent>
          <div className="p-4 bg-slate-50 border-t flex justify-center">
             <Button variant="outline" size="sm" className="w-full max-w-xs" asChild>
               <Link href="/dashboard/services">Start New Request</Link>
             </Button>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-sm border-l-4 border-l-primary">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <BellRing className="h-4 w-4 text-primary" /> Recent Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-xl bg-slate-50 space-y-1">
                <p className="text-[10px] font-black text-primary uppercase tracking-widest">General</p>
                <p className="text-xs font-medium leading-relaxed">Semester fee portal is now open. Due date: 15th Sept.</p>
              </div>
              {studentData.transport && (
                <div className="p-3 rounded-xl bg-slate-50 space-y-1">
                  <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Transport</p>
                  <p className="text-xs font-medium leading-relaxed">Route 3 timings adjusted for Monday morning commute.</p>
                </div>
              )}
              {studentData.hostel && (
                <div className="p-3 rounded-xl bg-slate-50 space-y-1">
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Hostel</p>
                  <p className="text-xs font-medium leading-relaxed">Weekly maintenance check scheduled for Wing A this Sunday.</p>
                </div>
              )}
              <Button variant="ghost" size="sm" className="w-full text-[10px] font-bold uppercase">View Notification Center</Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-destructive/5 border-l-4 border-l-destructive">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2 text-destructive">
                <AlertCircle className="h-4 w-4" /> Helpdesk
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground leading-relaxed">Facing technical or campus issues? Raise a grievance ticket now.</p>
              <Button variant="destructive" size="sm" className="w-full text-xs font-bold" asChild>
                <Link href="/dashboard/grievances">Open Helpdesk Ticket</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StaffDashboard() {
  const { toast } = useToast();
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Pending Requests" value="12" description="Awaiting review" icon={FileText} />
        <StatCard label="My Active Tasks" value="03" description="Assigned to you" icon={ClipboardList} />
        <StatCard label="SLA Violations" value="0" description="No alerts" icon={CheckCircle2} />
        <StatCard label="Open Queries" value="08" description="Student messages" icon={MessageSquare} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-4 bg-muted/5 border-b">
            <div>
              <CardTitle className="text-lg">Service Priority Queue</CardTitle>
              <CardDescription>Critical documents needing immediate action</CardDescription>
            </div>
            <Link href="/dashboard/office-requests">
              <Button variant="ghost" size="sm">Manage Queue <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {[
                { id: 'REQ-1003', student: 'Sarah', type: 'Transfer Certificate', priority: 'Critical', time: '45m left' },
                { id: 'REQ-1001', student: 'Bobby', type: 'Bonafide Certificate', priority: 'High', time: '2h left' },
              ].map((req) => (
                <div key={req.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={cn("p-2 rounded-lg", req.priority === 'Critical' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600')}>
                      <AlertCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{req.student} • {req.type}</p>
                      <p className="text-[10px] font-mono text-muted-foreground">{req.id} • SLA: {req.time}</p>
                    </div>
                  </div>
                  <Badge className={req.priority === 'Critical' ? 'bg-red-500' : 'bg-orange-500'}>{req.priority}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Office Task Inbox</CardTitle>
            <CardDescription>Verify and process student data</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { title: 'Verify Sarah\'s Address Proof', status: 'Assigned', due: '4 PM' },
              { title: 'Check Dues for TC (Mike)', status: 'In Progress', due: 'Now' },
            ].map((task, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl border bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium">{task.title}</span>
                </div>
                <Badge variant="outline" className="text-[10px]">{task.status}</Badge>
              </div>
            ))}
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link href="/dashboard/office-tasks">View Full Inbox</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function HostelDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Capacity" value="500" description="Bed-level tracking" icon={HomeIcon} />
        <StatCard label="Available Beds" value="42" description="Ready for allocation" icon={DoorOpen} />
        <StatCard label="Active Tickets" value="08" description="Maintenance tasks" icon={Wrench} className="bg-amber-50" />
        <StatCard label="Leave Today" value="15" description="Approved movement" icon={FileText} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Maintenance Tickets</CardTitle>
              <CardDescription>Issue tracking for hostel blocks</CardDescription>
            </div>
            <Link href="/dashboard/hostel-allocations">
               <Button variant="ghost" size="sm">View All <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
               {[
                 { id: 'MNT-101', room: 'B-201', issue: 'Leaking Tap', status: 'Assigned', priority: 'High' },
                 { id: 'MNT-102', room: 'A-105', issue: 'WiFi Connection', status: 'Pending', priority: 'Medium' },
               ].map((ticket) => (
                 <div key={ticket.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
                   <div className="flex items-center gap-3">
                     <div className={cn("p-2 rounded-lg", ticket.priority === 'High' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600')}>
                       <Wrench className="h-4 w-4" />
                     </div>
                     <div>
                       <p className="text-sm font-bold">Room {ticket.room}: {ticket.issue}</p>
                       <p className="text-[10px] font-mono text-muted-foreground">{ticket.id} • Assigned to: Vendor-1</p>
                     </div>
                   </div>
                   <Badge variant="outline" className={ticket.status === 'Assigned' ? 'text-blue-600' : 'text-amber-600'}>{ticket.status}</Badge>
                 </div>
               ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-primary/5">
           <CardHeader>
             <CardTitle className="text-sm flex items-center gap-2">
               <UtensilsCrossed className="h-4 w-4 text-primary" /> Mess Operations
             </CardTitle>
           </CardHeader>
           <CardContent className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-bold">Today's Attendance Estimate</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold">485</span>
                  <span className="text-[10px] text-muted-foreground">/ 500 Residents</span>
                </div>
              </div>
              <div className="h-px bg-border" />
              <div className="space-y-2">
                 <p className="text-[10px] font-black uppercase text-muted-foreground">Current Menu</p>
                 <div className="p-2 rounded-lg bg-white border text-xs italic">
                   "Steamed Rice, Dal Tadka, Seasonal Veggies & Curd"
                 </div>
              </div>
              <Button size="sm" variant="outline" className="w-full text-[10px] font-bold uppercase tracking-wider">Update Menu</Button>
           </CardContent>
        </Card>
      </div>
    </div>
  );
}

function TransportDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Routes" value="15" icon={Bus} />
        <StatCard label="Fleet Status" value="14/15" description="Buses Active" icon={CheckCircle2} />
        <StatCard label="Total Capacity" value="1,200" icon={Users} />
        <StatCard label="Fee Collection" value="88%" icon={Zap} />
      </div>
    </div>
  );
}

function AdminDashboard() {
  const db = useFirestore();
  const { data: students } = useCollection(db ? collection(db, 'students') : null);
  const { data: fees } = useCollection(db ? collection(db, 'fee_records') : null);
  const { data: requests } = useCollection(db ? collection(db, 'service_requests') : null);
  const { data: grievances } = useCollection(db ? collection(db, 'grievances') : null);

  const totalStudentsCount = students?.length || 0;
  const activeStudentsCount = students?.filter(s => s.status === 'Active').length || totalStudentsCount;
  const totalRevenue = fees?.filter(f => f.status === 'Paid').reduce((sum, f) => sum + (f.amount || 0), 0) || 0;
  const pendingRequestsCount = requests?.filter(r => r.status === 'Under Review').length || 0;

  // Modern Experience & Trust Index (ETI) Calculation
  const trustIndex = 88; // Placeholder based on system metrics
  const systemEfficiency = 94;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* 1. Intelligence Stat Layer */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm bg-primary/10 border-l-4 border-primary">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-primary/70 tracking-widest">Experience & Trust Index (ETI)</p>
                <h3 className="text-3xl font-black">{trustIndex}%</h3>
                <div className="flex items-center gap-1 text-[10px] text-green-600 font-bold">
                  <TrendingUp className="h-3 w-3" /> +2.4% this month
                </div>
              </div>
              <BrainCircuit className="h-6 w-6 text-primary" />
            </div>
            <Progress value={trustIndex} className="h-1 mt-4" />
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-secondary/10 border-l-4 border-secondary">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-secondary/70 tracking-widest">Office Efficiency Score</p>
                <h3 className="text-3xl font-black">{systemEfficiency}%</h3>
                <div className="flex items-center gap-1 text-[10px] text-green-600 font-bold">
                  <CheckCircle2 className="h-3 w-3" /> Optimized Flow
                </div>
              </div>
              <Cpu className="h-6 w-6 text-secondary" />
            </div>
            <Progress value={systemEfficiency} className="h-1 mt-4" />
          </CardContent>
        </Card>

        <StatCard 
          label="Total Revenue" 
          value={`₹${(totalRevenue / 100000).toFixed(2)}L`} 
          description="Verified collections" 
          icon={CreditCard} 
        />
        <StatCard 
          label="SLA Breaches" 
          value="02" 
          description="Requires AI Routing" 
          icon={AlertCircle} 
          className="bg-destructive/5"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 2. Institutional Intelligence Dashboard */}
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-muted/10 border-b">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-xl flex items-center gap-2 font-headline">
                  <Network className="h-5 w-5 text-primary" /> Institutional Intelligence
                </CardTitle>
                <CardDescription>Predictive analytics and bottleneck detection across ERP modules.</CardDescription>
              </div>
              <Badge variant="outline" className="bg-white font-mono text-[10px] animate-pulse">
                <Activity className="h-3 w-3 mr-1 text-green-500" /> LIVE ANALYTICS
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 rounded-2xl bg-slate-50 border space-y-3">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Request Bottlenecks</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Bonafide Cert.</span>
                  <Badge variant="outline" className="text-[10px] bg-green-50 text-green-700 border-none">0.8d avg</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">ID Reissue</span>
                  <Badge variant="outline" className="text-[10px] bg-amber-50 text-amber-700 border-none">2.4d avg</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">TC Issuance</span>
                  <Badge variant="outline" className="text-[10px] bg-red-50 text-red-700 border-none">4.1d avg</Badge>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border space-y-3">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Predictive Anomaly</p>
                <div className="space-y-2">
                  <p className="text-[11px] leading-relaxed">
                    <span className="font-bold text-amber-600">Warning:</span> 12% increase in fee defaults predicted for next month based on current trends.
                  </p>
                  <Button variant="outline" size="sm" className="w-full text-[10px] h-7 font-bold">View Mitigation Plan</Button>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border space-y-3">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">System Health</p>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full border-4 border-green-500/20 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">99.9% Uptime</p>
                    <p className="text-[10px] text-muted-foreground">All nodes functional</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <GanttChartSquare className="h-4 w-4 text-primary" /> Service SLA Distribution
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span>Within SLA</span>
                    <span>92%</span>
                  </div>
                  <Progress value={92} className="h-1.5" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span>Critical / Near Breach</span>
                    <span>8%</span>
                  </div>
                  <Progress value={8} className="h-1.5 bg-destructive/10" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 3. Policy & Designer Controls */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-sm flex items-center gap-2 font-headline uppercase tracking-wider">
                <Workflow className="h-4 w-4 text-primary" /> Designer Tools
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-between h-12 hover:bg-primary/5 transition-colors group" asChild>
                <Link href="/dashboard/policy-designer">
                  <div className="flex items-center">
                    <Scale className="mr-3 h-4 w-4 text-primary" />
                    <span className="text-xs font-bold">Policy Engine</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-between h-12 hover:bg-primary/5 transition-colors group" asChild>
                <Link href="/dashboard/workflow-designer">
                  <div className="flex items-center">
                    <Workflow className="mr-3 h-4 w-4 text-primary" />
                    <span className="text-xs font-bold">No-Code Workflows</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-between h-12 hover:bg-primary/5 transition-colors group" asChild>
                <Link href="/dashboard/users">
                  <div className="flex items-center">
                    <ShieldAlert className="mr-3 h-4 w-4 text-primary" />
                    <span className="text-xs font-bold">Dynamic RBAC Matrix</span>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-primary/90 text-white overflow-hidden relative">
            <div className="absolute -right-10 -bottom-10 opacity-20">
               <Network className="h-40 w-40" />
            </div>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BrainCircuit className="h-5 w-5" /> Knowledge Graph
              </CardTitle>
              <CardDescription className="text-white/70 text-xs">
                Impact analysis of policy changes across 12,400 entities.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-white text-primary hover:bg-white/90 font-bold uppercase text-[10px] tracking-widest">
                Visualize Graph
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

const ChevronRightIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.1584 3.1356C5.96314 3.33086 5.96314 3.64744 6.1584 3.8427L9.81571 7.5L6.1584 11.1573C5.96314 11.3526 5.96314 11.6691 6.1584 11.8644C6.35366 12.0597 6.67024 12.0597 6.8655 11.8644L10.8764 7.85355C11.0716 7.65829 11.0716 7.34171 10.8764 7.14645L6.8655 3.1356C6.67024 2.94034 6.35366 2.94034 6.1584 3.1356Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
);
