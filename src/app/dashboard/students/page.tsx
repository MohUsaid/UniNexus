
"use client"

import * as React from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, UserPlus, MoreVertical, Loader2, RefreshCcw, Edit, Trash2, FileUp, AlertCircle, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function StudentRecordsPage() {
  const { toast } = useToast();
  const [students, setStudents] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedDept, setSelectedDept] = React.useState('all');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isAddOpen, setIsAddOpen] = React.useState(false);
  const [isBulkOpen, setIsBulkOpen] = React.useState(false);
  const [editingStudent, setEditingStudent] = React.useState<any>(null);
  const [bulkData, setBulkData] = React.useState('');

  const [formData, setFormData] = React.useState({
    id: '',
    name: '',
    department: '',
    contact: '',
    hasHostel: false,
    hasTransport: false
  });

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/data/students?t=' + Date.now());
      const data = await response.json();
      setStudents(Array.isArray(data) ? data : []);
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to fetch student records." });
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchStudents();
  }, []);

  const handleSaveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const studentData = {
      id: formData.id,
      name: formData.name,
      department: formData.department,
      contact: formData.contact,
      status: "Active",
      email: `${formData.id.toLowerCase()}@uninexus.edu`,
      services: {
        hostel: formData.hasHostel,
        transport: formData.hasTransport,
        fees: true
      }
    };

    const userData = {
      id: formData.id,
      username: formData.id.toLowerCase(),
      name: formData.name,
      role: 'Student'
    };

    try {
      await Promise.all([
        fetch('/api/data/students', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(studentData)
        }),
        fetch('/api/data/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData)
        })
      ]);

      toast({ title: editingStudent ? "Record Updated" : "Student Registered", description: `${formData.name} processed successfully.` });
      setIsAddOpen(false);
      setEditingStudent(null);
      setFormData({ id: '', name: '', department: '', contact: '', hasHostel: false, hasTransport: false });
      fetchStudents();
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Could not persist student record." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBulkEnroll = async () => {
    if (!bulkData.trim()) return;
    setIsSubmitting(true);
    const lines = bulkData.trim().split('\n');
    let successCount = 0;
    try {
      for (const line of lines) {
        const [id, name, dept, contact, hostel, transport] = line.split(',').map(s => s.trim());
        if (!id || !name) continue;
        const studentData = {
          id, name, department: dept, contact, status: "Active",
          email: `${id.toLowerCase()}@uninexus.edu`,
          services: { hostel: hostel === 'true', transport: transport === 'true', fees: true }
        };
        const userData = { id, username: id.toLowerCase(), name, role: 'Student' };
        await Promise.all([
          fetch('/api/data/students', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(studentData) }),
          fetch('/api/data/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(userData) })
        ]);
        successCount++;
      }
      toast({ title: "Bulk Enrollment Complete", description: `Successfully processed ${successCount} institutional nodes.` });
      setIsBulkOpen(false);
      setBulkData('');
      fetchStudents();
    } catch (e) {
      toast({ variant: "destructive", title: "Bulk Error", description: "Operation partially failed." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    try {
      const response = await fetch(`/api/data/students?id=${id}`, { method: 'DELETE' });
      if (response.ok) {
        toast({ title: "Record Deleted", description: "Student removed from database." });
        fetchStudents();
      }
    } catch (e) {
      toast({ variant: "destructive", title: "API Error", description: "Failed to delete student." });
    }
  };

  const handleEdit = (student: any) => {
    setEditingStudent(student);
    setFormData({
      id: student.id,
      name: student.name,
      department: student.department,
      contact: student.contact || '',
      hasHostel: student.services?.hostel || false,
      hasTransport: student.services?.transport || false
    });
    setIsAddOpen(true);
  };

  const departments = Array.from(new Set(students.map(s => s.department))).sort();

  const filteredStudents = students.filter(s => {
    const matchesSearch = (s.name?.toLowerCase() || "").includes(searchQuery.toLowerCase()) || (s.id?.toLowerCase() || "").includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'all' || s.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tight font-headline text-primary uppercase">Student Registry</h1>
            <p className="text-muted-foreground font-medium">Centralized repository for all enrolled student nodes.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="icon" onClick={fetchStudents} disabled={loading} className="h-11 w-11 rounded-xl">
              <RefreshCcw className={loading ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
            </Button>
            
            <Dialog open={isBulkOpen} onOpenChange={setIsBulkOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="font-black text-[10px] uppercase tracking-widest border-primary/20 h-11 px-6 rounded-xl">
                  <FileUp className="mr-2 h-4 w-4" /> Bulk Enrollment
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] rounded-[2rem] border-none shadow-2xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight">Bulk Registry Node</DialogTitle>
                  <DialogDescription className="font-medium text-xs">
                    Paste student data CSV: <code className="bg-slate-100 px-1 rounded">ID, Name, Dept, Contact, Hostel(bool), Transport(bool)</code>
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <Textarea 
                    placeholder="STU-201, John Doe, B.Tech CS, +91-987, true, false" 
                    className="min-h-[250px] font-mono text-xs rounded-2xl bg-slate-50 border-slate-100" 
                    value={bulkData}
                    onChange={(e) => setBulkData(e.target.value)}
                  />
                  <div className="flex items-center gap-2 p-4 bg-amber-50 border border-amber-100 rounded-2xl text-[10px] font-bold text-amber-800 uppercase tracking-tight">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    System Node Verification: Ensure each line matches institutional format for persistent sync.
                  </div>
                </div>
                <DialogFooter>
                  <Button className="w-full h-12 font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-primary/20" onClick={handleBulkEnroll} disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                    Process Bulk Registry
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog open={isAddOpen} onOpenChange={(open) => { setIsAddOpen(open); if (!open) { setEditingStudent(null); setFormData({ id: '', name: '', department: '', contact: '', hasHostel: false, hasTransport: false }); } }}>
              <DialogTrigger asChild>
                <Button className="h-11 px-8 rounded-xl shadow-2xl shadow-primary/30 font-black text-[10px] uppercase tracking-widest">
                  <UserPlus className="mr-2 h-4 w-4" /> Register Node
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-none shadow-2xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black uppercase tracking-tight">{editingStudent ? "Edit Node" : "New Student Node"}</DialogTitle>
                  <DialogDescription className="font-medium text-xs">Maintain registry integrity across all campus nodes.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSaveStudent} className="space-y-6 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest ml-1">Student ID</Label>
                      <Input value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})} placeholder="e.g. STU-100" className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold" required readOnly={!!editingStudent} />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest ml-1">Full Identity</Label>
                      <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Full name" className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest ml-1">Academic Department</Label>
                    <Input value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} placeholder="e.g. B.Tech CS" className="h-12 rounded-xl bg-slate-50 border-slate-100 font-bold" required />
                  </div>
                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-widest ml-1">Enable Service Nodes</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3 p-4 border-2 rounded-2xl bg-slate-50 group hover:border-primary/20 transition-all">
                        <Checkbox id="hostel" checked={formData.hasHostel} onCheckedChange={(c) => setFormData({...formData, hasHostel: !!c})} />
                        <Label htmlFor="hostel" className="font-black text-xs uppercase cursor-pointer">Hostel Access</Label>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border-2 rounded-2xl bg-slate-50 group hover:border-primary/20 transition-all">
                        <Checkbox id="transport" checked={formData.hasTransport} onCheckedChange={(c) => setFormData({...formData, hasTransport: !!c})} />
                        <Label htmlFor="transport" className="font-black text-xs uppercase cursor-pointer">Fleet Access</Label>
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full h-14 rounded-2xl font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/20" disabled={isSubmitting}>
                      {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Syncing Node...</> : editingStudent ? "Reconcile Record" : "Deploy Student Node"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-6 rounded-[2rem] border shadow-sm">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search identity or ID..." 
              className="pl-12 h-12 rounded-2xl bg-slate-50 border-slate-100 focus:bg-white transition-all font-medium" 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="h-12 flex items-center gap-2 bg-slate-50 px-4 rounded-2xl border-2 border-slate-100 shrink-0">
              <Filter className="h-4 w-4 text-primary" />
              <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Department:</span>
            </div>
            <Select value={selectedDept} onValueChange={setSelectedDept}>
              <SelectTrigger className="h-12 w-[220px] rounded-2xl border-2 border-slate-100 bg-white font-bold text-xs uppercase">
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Academic Nodes</SelectItem>
                {departments.map(dept => <SelectItem key={dept} value={dept}>{dept}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <Badge variant="outline" className="h-12 px-6 rounded-2xl bg-primary/5 text-primary border-primary/10 font-black text-[10px] uppercase tracking-widest ml-auto hidden md:flex">
            {filteredStudents.length} Verified Nodes
          </Badge>
        </div>

        <Card className="border-none shadow-2xl bg-white rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/80">
                <TableRow>
                  <TableHead className="pl-8 py-6 text-[10px] font-black uppercase tracking-[0.2em]">Institutional Identity</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-[0.2em]">Academic Node</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-[0.2em]">Active Subscriptions</TableHead>
                  <TableHead className="text-right pr-8 text-[10px] font-black uppercase tracking-[0.2em]">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={4} className="h-64 text-center text-muted-foreground uppercase text-[10px] font-black tracking-widest animate-pulse italic">Syncing with institutional database node...</TableCell></TableRow>
                ) : filteredStudents.length > 0 ? filteredStudents.map((student) => (
                  <TableRow key={student.id} className="group hover:bg-slate-50/50 transition-colors">
                    <TableCell className="pl-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <Avatar className="h-12 w-12 border-2 border-white shadow-xl">
                            <AvatarImage src={`https://picsum.photos/seed/${student.id}/100/100`} />
                            <AvatarFallback className="font-black text-primary bg-primary/5">{student.name ? student.name[0] : 'S'}</AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white shadow-sm" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-black text-sm text-slate-800 uppercase tracking-tight">{student.name}</span>
                          <span className="text-[10px] text-primary font-mono font-black uppercase">ID: {student.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-black text-xs text-slate-700 uppercase">{student.department}</span>
                        <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Enrolled Node</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {student.services?.hostel && <Badge className="bg-blue-100 text-blue-700 border-none text-[8px] font-black px-3 py-1 uppercase tracking-widest">HOSTEL</Badge>}
                        {student.services?.transport && <Badge className="bg-amber-100 text-amber-700 border-none text-[8px] font-black px-3 py-1 uppercase tracking-widest">FLEET</Badge>}
                        {!student.services?.hostel && !student.services?.transport && <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest opacity-40">Day Scholar Node</span>}
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-primary/5 text-primary">
                            <MoreVertical className="h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 p-2 rounded-2xl border-none shadow-2xl">
                          <DropdownMenuItem onClick={() => handleEdit(student)} className="font-black text-[10px] uppercase tracking-widest py-3 cursor-pointer">
                            <Edit className="mr-3 h-4 w-4 text-primary" /> Edit Parameters
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive font-black text-[10px] uppercase tracking-widest py-3 cursor-pointer" onClick={() => handleDelete(student.id)}>
                            <Trash2 className="mr-3 h-4 w-4" /> Purge Node
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow><TableCell colSpan={4} className="h-64 text-center p-20">
                    <div className="flex flex-col items-center gap-4">
                      <AlertCircle className="h-12 w-12 text-slate-200" />
                      <p className="text-muted-foreground font-black uppercase text-[10px] tracking-[0.3em] italic">No institutional nodes match the current filter query.</p>
                    </div>
                  </TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
