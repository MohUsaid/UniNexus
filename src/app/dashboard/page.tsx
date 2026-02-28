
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
  Clock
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
      {/* Dynamic Stat Cards */}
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

      {/* Quick Actions Grid */}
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
        <StatCard label="Total Applications" value="2,450" description="+12% from last month" icon={Users} trend={{ value: 12, positive: true }} />
        <StatCard label="Verified" value="1,890" description="77% of total" icon={CheckCircle2} />
        <StatCard label="Pending Docs" value="430" description="Needs review" icon={Clock} />
        <StatCard label="Rejected" value="130" description="Incomplete info" icon={AlertCircle} />
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Admission Queue</CardTitle>
            <CardDescription>Recent applications awaiting verification</CardDescription>
          </div>
          <Button variant="outline">View All Applications</Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application ID</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {['Alice Johnson', 'Bob Smith', 'Charlie Brown'].map((name, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-mono text-xs">APP-24-00{i+1}</TableCell>
                    <TableCell className="font-medium">{name}</TableCell>
                    <TableCell>B.Tech Computer Science</TableCell>
                    <TableCell><Badge variant="secondary">Pending Review</Badge></TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="outline" size="sm" onClick={() => toast({ title: "Viewing Application", description: `Opening record for ${name}...` })}>View</Button>
                      <Button size="sm" onClick={() => toast({ title: "Application Approved", description: `${name}'s admission has been approved.` })}>Approve</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function HostelDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Rooms" value="500" icon={HomeIcon} />
        <StatCard label="Available" value="42" description="Ready for allocation" icon={Clock} />
        <StatCard label="Occupancy Rate" value="91.6%" icon={Zap} />
        <StatCard label="Pending Fees" value="12" description="Overdue payments" icon={CreditCard} />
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
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="System Users" value="3,240" icon={Users} trend={{ value: 5, positive: true }} />
        <StatCard label="Admissions" value="1,890" description="Approved this session" icon={FileCheck} />
        <StatCard label="Hostel Capacity" value="92%" description="455/500 Occupied" icon={HomeIcon} />
        <StatCard label="Total Revenue" value="₹1.24Cr" description="Fees collected" icon={CreditCard} trend={{ value: 12, positive: true }} />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle>Module Snapshots</CardTitle>
            <CardDescription>Real-time status of integrated ERP modules</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-xl border bg-primary/5">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <FileCheck className="h-5 w-5 text-primary" />
                  <span className="font-bold">Admissions Module</span>
                </div>
                <Badge variant="outline" className="bg-white">Active</Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div><p className="text-xl font-bold">2.4k</p><p className="text-[10px] text-muted-foreground uppercase">Applied</p></div>
                <div><p className="text-xl font-bold text-green-600">1.8k</p><p className="text-[10px] text-muted-foreground uppercase">Verified</p></div>
                <div><p className="text-xl font-bold text-amber-600">430</p><p className="text-[10px] text-muted-foreground uppercase">Pending</p></div>
              </div>
            </div>

            <div className="p-4 rounded-xl border bg-secondary/5">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <HomeIcon className="h-5 w-5 text-secondary" />
                  <span className="font-bold">Hostel Module</span>
                </div>
                <Badge variant="outline" className="bg-white">Active</Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div><p className="text-xl font-bold">500</p><p className="text-[10px] text-muted-foreground uppercase">Rooms</p></div>
                <div><p className="text-xl font-bold text-secondary">455</p><p className="text-[10px] text-muted-foreground uppercase">Occupied</p></div>
                <div><p className="text-xl font-bold text-amber-600">₹5L</p><p className="text-[10px] text-muted-foreground uppercase">Due Fees</p></div>
              </div>
            </div>

            <div className="p-4 rounded-xl border bg-amber-50">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Bus className="h-5 w-5 text-amber-600" />
                  <span className="font-bold text-amber-900">Transport Module</span>
                </div>
                <Badge variant="outline" className="bg-white">Active</Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div><p className="text-xl font-bold">15</p><p className="text-[10px] text-muted-foreground uppercase">Routes</p></div>
                <div><p className="text-xl font-bold text-amber-600">1.2k</p><p className="text-[10px] text-muted-foreground uppercase">Capacity</p></div>
                <div><p className="text-xl font-bold text-green-600">88%</p><p className="text-[10px] text-muted-foreground uppercase">Collection</p></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
