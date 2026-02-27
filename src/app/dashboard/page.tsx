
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
  Clock, 
  FileText, 
  TrendingUp, 
  Settings, 
  Download, 
  FileCheck, 
  BookOpen, 
  Calendar, 
  GraduationCap, 
  ArrowRight, 
  Upload, 
  IdCard,
  QrCode,
  ShieldCheck,
  Printer,
  Search,
  MessageSquare,
  HelpCircle
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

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
              {user.role === 'Student' ? `Hello, ${user.name.split(' ')[0]}!` : `Welcome, ${user.name}`}
            </h1>
            <p className="text-muted-foreground font-medium">
              {user.role === 'Student' 
                ? `${user.course} • ${user.semester}` 
                : 'System status for UniNexus AI is optimal.'}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}><FileText className="mr-2 h-4 w-4" /> Export Report</Button>
            {user.role === 'Student' && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" className="shadow-lg shadow-primary/20">
                    <IdCard className="mr-2 h-4 w-4" /> Virtual ID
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
  const [isPaid, setIsPaid] = React.useState(false);
  
  const studentData = studentSpecificData[user.id] || {
    hostel: { room: 'TBD', building: 'TBD', type: 'TBD' },
    transport: { route: 'TBD', bus: 'TBD', stop: 'TBD' },
    courses: []
  };

  const timetable = [
    { time: '09:00 - 10:00', mon: 'CS301', tue: 'CS302', wed: 'CS303', thu: 'CS301', fri: 'Lab CS' },
    { time: '10:00 - 11:00', mon: 'CS302', tue: 'CS301', wed: 'CS301', thu: 'CS302', fri: 'Lab CS' },
    { time: '11:15 - 12:15', mon: 'MA101', tue: 'CS303', wed: 'MA101', thu: 'MA101', fri: 'Seminar' },
    { time: '01:30 - 02:30', mon: 'Sports', tue: 'Seminar', wed: 'Sports', thu: 'CS303', fri: 'Mentorship' },
  ];

  const handlePayHostel = () => {
    toast({
      title: "Processing Payment",
      description: "Redirecting to secure gateway...",
    });
    setTimeout(() => {
      setIsPaid(true);
      toast({
        title: "Payment Successful",
        description: "Your hostel fee for Sep 2024 has been paid.",
      });
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Attendance" 
          value={`${user.attendance || 0}%`} 
          description="Requirement: 75%" 
          icon={Calendar} 
          className={user.attendance && user.attendance < 75 ? "bg-red-50" : "bg-green-50/50"}
        />
        <StatCard 
          label="CGPA" 
          value={user.cgpa || "0.0"} 
          description="Last updated: Sem 4" 
          icon={GraduationCap} 
          trend={{ value: 0.2, positive: true }}
        />
        <StatCard 
          label="Hostel" 
          value={studentData.hostel.room} 
          description={studentData.hostel.building} 
          icon={HomeIcon} 
        />
        <StatCard 
          label="Transport" 
          value={studentData.transport.bus} 
          description={studentData.transport.route} 
          icon={Bus} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-xl">Academic Progress</CardTitle>
                <CardDescription>Performance overview for {user.semester}</CardDescription>
              </div>
              <BookOpen className="h-5 w-5 text-primary opacity-50" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {studentData.courses.map((course: any, i: number) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm font-bold">{course.name}</p>
                      <p className="text-xs text-muted-foreground">{course.code}</p>
                    </div>
                    <Badge variant="outline" className="font-mono">{course.grade}</Badge>
                  </div>
                  <Progress value={course.grade.startsWith('A') ? 90 : 75} className="h-1.5" />
                </div>
              ))}
              {studentData.courses.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-4 italic">No course data available for this semester.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-primary/5">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {/* Upload Docs Action */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="h-24 flex flex-col gap-2 bg-white hover:bg-primary/5 transition-all group">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Upload className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider">Upload Docs</span>
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Document Upload Portal</DialogTitle>
                    <DialogDescription>Submit your required documents for verification.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="border-2 border-dashed border-muted-foreground/20 rounded-xl p-8 text-center space-y-3">
                      <Upload className="h-8 w-8 text-primary mx-auto opacity-50" />
                      <div>
                        <p className="text-sm font-bold">Click to upload or drag and drop</p>
                        <p className="text-[10px] text-muted-foreground">PDF, JPG or PNG (max. 10MB)</p>
                      </div>
                      <Input type="file" className="hidden" id="doc-upload" />
                      <Button variant="outline" size="sm" onClick={() => document.getElementById('doc-upload')?.click()}>Select File</Button>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Recent Uploads</p>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border">
                        <div className="flex items-center gap-2">
                          <FileCheck className="h-4 w-4 text-green-500" />
                          <span className="text-xs font-medium">Marksheet_Semester_4.pdf</span>
                        </div>
                        <Badge variant="secondary" className="text-[8px]">Verified</Badge>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Timetable Action */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="h-24 flex flex-col gap-2 bg-white hover:bg-primary/5 transition-all group">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Clock className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider">Timetable</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <DialogHeader>
                    <DialogTitle>Semester Timetable</DialogTitle>
                    <DialogDescription>Your scheduled classes for the current week.</DialogDescription>
                  </DialogHeader>
                  <div className="border rounded-xl overflow-hidden mt-4">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead className="w-32 font-bold">Time</TableHead>
                          <TableHead className="font-bold">Mon</TableHead>
                          <TableHead className="font-bold">Tue</TableHead>
                          <TableHead className="font-bold">Wed</TableHead>
                          <TableHead className="font-bold">Thu</TableHead>
                          <TableHead className="font-bold">Fri</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {timetable.map((row, idx) => (
                          <TableRow key={idx}>
                            <TableCell className="font-mono text-xs font-bold text-muted-foreground">{row.time}</TableCell>
                            <TableCell className="text-xs font-medium">{row.mon}</TableCell>
                            <TableCell className="text-xs font-medium">{row.tue}</TableCell>
                            <TableCell className="text-xs font-medium">{row.wed}</TableCell>
                            <TableCell className="text-xs font-medium">{row.thu}</TableCell>
                            <TableCell className="text-xs font-medium">{row.fri}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <DialogFooter className="flex justify-between sm:justify-between items-center bg-primary/5 p-4 rounded-xl mt-4">
                    <p className="text-[10px] text-muted-foreground font-medium">Next Class: Operating Systems in 45 mins (Room 402)</p>
                    <Button variant="ghost" size="sm" onClick={() => window.print()}><Printer className="mr-2 h-3 w-3" /> Print PDF</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Hall Ticket Action */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="h-24 flex flex-col gap-2 bg-white hover:bg-primary/5 transition-all group">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider">Hall Ticket</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="p-0 border-none bg-transparent overflow-hidden max-w-md">
                   <DialogHeader className="sr-only">
                    <DialogTitle>Exam Hall Ticket</DialogTitle>
                    <DialogDescription>Official admit card for your upcoming examinations.</DialogDescription>
                  </DialogHeader>
                  <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
                    <div className="bg-destructive p-6 text-white flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-6 w-6" />
                        <span className="font-black tracking-tight uppercase">Exam Admit Card</span>
                      </div>
                      <Badge variant="outline" className="border-white/30 text-white">SEM 5</Badge>
                    </div>
                    <div className="p-8 space-y-6">
                      <div className="flex gap-4 border-b pb-6">
                        <Avatar className="h-20 w-20 rounded-xl border-2 border-muted">
                           <AvatarImage src={`https://picsum.photos/seed/${user.id}/100/100`} />
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-lg font-black">{user.name}</p>
                          <p className="text-xs font-bold text-muted-foreground">{user.course}</p>
                          <p className="text-xs font-mono mt-1">{user.id}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Upcoming Exams</p>
                        <div className="space-y-1">
                           {[
                             { subject: 'Data Structures', date: 'Sept 20, 10:00 AM' },
                             { subject: 'Operating Systems', date: 'Sept 22, 10:00 AM' },
                             { subject: 'Database Systems', date: 'Sept 25, 02:00 PM' }
                           ].map((exam, i) => (
                             <div key={i} className="flex justify-between p-2 rounded-lg bg-muted/30 text-xs">
                               <span className="font-bold">{exam.subject}</span>
                               <span className="text-muted-foreground font-medium">{exam.date}</span>
                             </div>
                           ))}
                        </div>
                      </div>
                      <div className="flex justify-center p-4 bg-slate-50 border-2 border-dashed rounded-2xl">
                        <QrCode className="h-20 w-20 opacity-50" />
                      </div>
                      <Button className="w-full bg-destructive hover:bg-destructive/90" onClick={() => toast({ title: "Downloading...", description: "Your Hall Ticket is being generated." })}>
                        <Download className="mr-2 h-4 w-4" /> Download as PDF
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              {/* Helpdesk Action */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="h-24 flex flex-col gap-2 bg-white hover:bg-primary/5 transition-all group">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Users className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider">Helpdesk</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Student Support Center</DialogTitle>
                    <DialogDescription>Get help with your academic or campus queries.</DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                    <div className="space-y-4">
                      <p className="text-xs font-black uppercase text-muted-foreground tracking-widest">Common Topics</p>
                      <div className="space-y-2">
                        {['Fee Payment Issues', 'Hostel Maintenance', 'Course Registration', 'Transport Route Changes'].map((topic, i) => (
                          <Button key={i} variant="ghost" className="w-full justify-start text-xs h-9 border bg-background hover:bg-primary/5">
                            <HelpCircle className="mr-2 h-3 w-3 text-primary" /> {topic}
                          </Button>
                        ))}
                      </div>
                      <div className="p-4 rounded-xl bg-primary/5 space-y-2">
                         <p className="text-xs font-bold flex items-center gap-2"><MessageSquare className="h-3 w-3 text-primary" /> Live Chat Available</p>
                         <p className="text-[10px] text-muted-foreground">Mon-Fri: 9AM - 6PM</p>
                         <Button size="sm" className="w-full text-[10px]" variant="outline" onClick={() => toast({ title: "Connecting", description: "Waiting for an available agent..." })}>Start Chat</Button>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <p className="text-xs font-black uppercase text-muted-foreground tracking-widest">Drop a Message</p>
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <Label className="text-[10px] font-bold">Subject</Label>
                          <Input placeholder="What do you need help with?" className="h-8 text-xs" />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-[10px] font-bold">Description</Label>
                          <textarea className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs h-24" placeholder="Describe your issue in detail..." />
                        </div>
                        <Button className="w-full text-xs" onClick={() => toast({ title: "Ticket Created", description: "Reference: #UN-9283-X" })}>Submit Ticket</Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm border-l-4 border-l-amber-400">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-500" /> Pending Task
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">Your Hostel Fee for Sep 2024 is still pending. Pay before Sep 15 to avoid fines.</p>
              {!isPaid && (
                <Button size="sm" className="w-full text-xs" onClick={handlePayHostel}>
                  Pay $5,000 Now <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              )}
              {isPaid && (
                <div className="flex items-center gap-2 text-green-600 text-xs font-bold bg-green-50 p-2 rounded-md">
                  <CheckCircle2 className="h-4 w-4" /> Payment Confirmed
                </div>
              )}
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
        <StatCard label="Occupancy Rate" value="91.6%" icon={TrendingUp} />
        <StatCard label="Pending Fees" value="12" description="Overdue payments" icon={CreditCard} />
      </div>
      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle>Room Occupancy Tracking</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Wing</TableHead>
                <TableHead>Total Rooms</TableHead>
                <TableHead>Occupied</TableHead>
                <TableHead>Vacant</TableHead>
                <TableHead>Staff Assigned</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Boys Hostel - Wing A</TableCell>
                <TableCell>150</TableCell>
                <TableCell>148</TableCell>
                <TableCell>2</TableCell>
                <TableCell>John Miller</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Boys Hostel - Wing B</TableCell>
                <TableCell>150</TableCell>
                <TableCell>135</TableCell>
                <TableCell>15</TableCell>
                <TableCell>David Clerk</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Girls Hostel - Wing A</TableCell>
                <TableCell>200</TableCell>
                <TableCell>175</TableCell>
                <TableCell>25</TableCell>
                <TableCell>Emma Watson</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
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
        <StatCard label="Fee Collection" value="88%" icon={TrendingUp} />
      </div>
      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle>Live Route Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Route Name</TableHead>
                <TableHead>Bus Number</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Assigned Students</TableHead>
                <TableHead>Occupancy</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Route 1 - City Center</TableCell>
                <TableCell>BUS-001</TableCell>
                <TableCell>Robert Smith</TableCell>
                <TableCell>48</TableCell>
                <TableCell>96%</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Route 2 - Suburbs North</TableCell>
                <TableCell>BUS-004</TableCell>
                <TableCell>James Dean</TableCell>
                <TableCell>35</TableCell>
                <TableCell>70%</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function AdminDashboard() {
  const { toast } = useToast();
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="System Users" value="3,240" icon={Users} trend={{ value: 5, positive: true }} />
        <StatCard label="Admissions" value="1,890" description="Approved this session" icon={FileCheck} />
        <StatCard label="Hostel Capacity" value="92%" description="455/500 Occupied" icon={HomeIcon} />
        <StatCard label="Total Revenue" value="$1.24M" description="Fees collected" icon={CreditCard} trend={{ value: 12, positive: true }} />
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
                <div><p className="text-xl font-bold text-amber-600">$5k</p><p className="text-[10px] text-muted-foreground uppercase">Due Fees</p></div>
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

        <div className="space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Control Center</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-16 flex flex-col gap-1 p-2" onClick={() => toast({ title: "User Management", description: "Navigating to user records..." })}>
                <Users className="h-4 w-4" />
                <span className="text-[10px]">Add User</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col gap-1 p-2" onClick={() => toast({ title: "Global Settings", description: "Opening system config..." })}>
                <Settings className="h-4 w-4" />
                <span className="text-[10px]">System Config</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col gap-1 p-2" onClick={() => toast({ title: "Financials", description: "Generating audit trail..." })}>
                <TrendingUp className="h-4 w-4" />
                <span className="text-[10px]">Audit Logs</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col gap-1 p-2" onClick={() => toast({ title: "Backup", description: "Initiating cloud backup..." })}>
                <Download className="h-4 w-4" />
                <span className="text-[10px]">Cloud Sync</span>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">System Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3 text-xs border-b pb-3">
                <AlertCircle className="h-4 w-4 text-destructive shrink-0" />
                <div>
                  <p className="font-bold">Payment Gateway Lag</p>
                  <p className="text-muted-foreground">Stripe response time is higher than usual.</p>
                </div>
              </div>
              <div className="flex gap-3 text-xs">
                <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                <div>
                  <p className="font-bold">Hostel Backup Done</p>
                  <p className="text-muted-foreground">Allocation tables successfully backed up.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
